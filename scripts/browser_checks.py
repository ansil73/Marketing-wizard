"""Run after build.mjs. Requires Playwright for Python and a Chromium browser."""
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from time import monotonic
from urllib.parse import parse_qs, urlparse

from playwright.sync_api import sync_playwright

SITE = Path(__file__).resolve().parents[1] / "dist"
DIGITS = "1२൩٤５"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_travel(page):
    # Measure the rendered centre. A change in width alone can mask a stuck logo.
    logo = page.locator(".seal img")
    wide = page.viewport_size["width"] >= 721
    width = logo.bounding_box()["width"]
    xs, ys = [], []
    deadline = monotonic() + 5.8
    while monotonic() < deadline:
        box = logo.bounding_box()
        xs.append(box["x"] + box["width"] / 2)
        ys.append(box["y"] + box["height"] / 2)
        if max(ys) - min(ys) > width * .08 and (not wide or max(xs) - min(xs) > width * .1):
            return
        page.wait_for_timeout(150)
    raise AssertionError(f"Insufficient logo travel at {width}px: {max(xs)-min(xs)}, {max(ys)-min(ys)}")


def check_motion(page, origin):
    page.goto(origin + "/en/")
    stage = page.locator(".seal-stage")
    page.wait_for_selector(".seal-stage.awake")
    # Sample the logo itself after the one-off entrance with no pointer input.
    page.wait_for_timeout(1350)
    check_travel(page)
    if page.viewport_size["width"] >= 721:
        deck = page.locator(".studio-deck").bounding_box()
        page.mouse.move(deck["x"] + deck["width"] * .2, deck["y"] + 120)
        page.wait_for_function("parseFloat(document.querySelector('.seal-stage').style.getPropertyValue('--turn')) < -3")
    art = page.locator(".deck-art").bounding_box()
    page.mouse.move(art["x"] + art["width"] * .8, art["y"] + art["height"] * .3)
    page.wait_for_function("parseFloat(document.querySelector('.seal-stage').style.getPropertyValue('--turn')) > 3")
    page.evaluate("scrollTo({top:document.body.scrollHeight,behavior:'instant'})")
    page.wait_for_selector(".seal-stage.awake", state="detached")
    assert page.locator(".seal").evaluate("el => getComputedStyle(el).animationPlayState.split(', ').every(s => s === 'paused')")
    page.evaluate("scrollTo({top:0,behavior:'instant'})")
    page.wait_for_selector(".seal-stage.awake")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_selector(".seal-stage.awake", state="detached")
    assert page.locator(".seal").evaluate("el => getComputedStyle(el).animationName") == "none"
    assert stage.evaluate("el => parseFloat(el.style.getPropertyValue('--turn'))") == 0
    page.emulate_media(reduced_motion="no-preference")
    page.wait_for_selector(".seal-stage.awake")
    if page.viewport_size["width"] == 1440:
        page.reload()
        page.wait_for_selector(".seal-stage.awake")
        check_travel(page)
        page.locator('[data-slide-choice="1"]').click()
        page.wait_for_timeout(850)
        check_travel(page)


def check_input(page, field, text):
    assert field.get_attribute("aria-describedby") != "words-hint"
    assert page.locator(".words-hint").count() == 0
    field.fill(DIGITS)
    assert field.input_value() == ""
    # Use a whole word boundary, including the vowel sign in Devanagari.
    field.fill(text + "!")
    field.evaluate("(el, i) => el.setSelectionRange(i, i)", len(text))
    field.press_sequentially("123")
    assert field.input_value() == text + "!"
    assert field.evaluate("el => el.selectionStart") == len(text)
    page.keyboard.insert_text(" & " + DIGITS)
    assert field.input_value() == text + " & !"
    # Let the keyboard finish composing before removing digits.
    field.evaluate("""(el, text) => {
      el.value = text;
      el.dispatchEvent(new InputEvent('input', {isComposing:true, bubbles:true}));
    }""", text + DIGITS)
    assert field.input_value() == text + DIGITS
    field.evaluate("el => el.dispatchEvent(new CompositionEvent('compositionend', {bubbles:true}))")
    assert field.input_value() == text


def check_steps(page):
    box = page.locator(".process-box")
    buttons = box.locator("[data-step]")
    rows = box.locator(".process-row")

    def check_active(index):
        active = box.locator('.process-row[aria-current="step"]')
        selected = box.locator('button[aria-current="step"]')
        assert active.count() == selected.count() == 1
        assert selected.get_attribute("aria-controls") == active.get_attribute("id") == f"step-{index}"
        assert box.locator("output").inner_text() == f"0{index+1} / 04"
        assert box.locator("progress").get_attribute("value") == str(index+1)
        assert active.locator("h3").evaluate("el => getComputedStyle(el).color") != (
            rows.nth((index+1) % 4).locator("h3").evaluate("el => getComputedStyle(el).color")
        )

    assert rows.count() == buttons.count() == 4
    check_active(0)
    box.evaluate("el => el.scrollIntoView({block:'center',behavior:'instant'})")
    for index in (0, 1, 2, 3, 0):
        buttons.nth(index).click()
        check_active(index)
    buttons.nth(1).press("Enter")
    check_active(1)
    for index in (3, 2, 1, 0):
        rows.nth(index).evaluate("el => el.scrollIntoView({block:'center',behavior:'instant'})")
        page.wait_for_selector(f'#step-{index}[aria-current="step"]')
        check_active(index)


def check_forms(page, root, text):
    page.goto(root)
    business = page.locator(".plan-form input[name=business]")
    business.fill(DIGITS)
    page.locator("[data-next]").click()
    assert business.is_visible() and not page.locator(".mw-chooser").is_visible()
    check_input(page, business, text)
    page.locator("[data-next]").click()
    page.locator("[data-back]").click()
    assert business.input_value() == text
    page.locator("[data-next]").click()
    page.locator(".plan-form [type=submit]").click()
    choices = page.locator(".mw-chooser[open] .mw-choice")
    assert choices.count() == 2
    for a in choices.all():
        url = urlparse(a.get_attribute("href"))
        assert url.hostname == "wa.me" and text in parse_qs(url.query)["text"][0]
    page.keyboard.press("Escape")
    page.locator(".mw-chat").click()
    assert all(text not in parse_qs(urlparse(a.get_attribute("href")).query)["text"][0]
               for a in choices.all())
    page.keyboard.press("Escape")

    page.goto(root + "contact/?service=booking")
    form = page.locator("#mw-enquiry")
    assert form.locator("[name=service]").input_value() == "booking"
    form.locator("[name=name]").fill("Example")
    form.locator("[name=business]").fill("Studio 24")
    form.locator("[name=phone]").fill("+91 00000 00000")
    recipient = form.locator("[name=recipient]").select_option(index=1)[0]
    details = form.locator("[name=details]")
    details.fill(" " + DIGITS)
    form.locator("[type=submit]").click()
    assert details.get_attribute("aria-invalid") == "true"
    assert not page.locator(".mw-result").is_visible()
    check_input(page, details, text)
    details.fill(text + DIGITS + "\nWebsite!")
    form.locator("[type=submit]").click()
    draft = page.locator(".mw-result textarea").input_value()
    assert text + "\nWebsite!" in draft and "Studio 24" in draft and "+91 00000 00000" in draft
    url = urlparse(page.locator(".mw-open").get_attribute("href"))
    assert url.hostname == "wa.me" and url.path == "/" + recipient
    assert parse_qs(url.query)["text"][0] == draft
    details.fill("Edit")
    assert not page.locator(".mw-result").is_visible()


def check_routes(page, root):
    for path in ("", "work/", "services/", "pricing/", "quality/", "faq/", "about/",
                 "contact/", "privacy/", "terms/", "missing/"):
        response = page.goto(root + path)
        assert response.ok, response.url
        page.evaluate("document.fonts.ready")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), response.url
        assert page.locator("main h1").count() == 1, response.url
        if path == "":
            check_steps(page)
        if path == "services/":
            page.locator("[role=tab][aria-selected=true]").press("ArrowRight")
            assert page.locator("[role=tabpanel]:visible").count() == 1
            page.locator(".spin-card[aria-current=true]").press("ArrowRight")
            assert page.locator(".spin-card").nth(1).get_attribute("aria-current") == "true"
        if path == "pricing/":
            page.locator("[data-category=websites]").click()
            page.locator("[data-compare]").click()
            assert page.locator(".compare .plan:visible").count() == 2
            assert page.locator(".plan-link").first.evaluate(r"""el => {
              const style=getComputedStyle(el);
              const luminance = rgb => rgb.match(/\d+/g).map(n => n/255)
                .map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
                .reduce((sum,v,i) => sum+v*[.2126,.7152,.0722][i],0);
              const a=luminance(style.color), b=luminance(style.backgroundColor);
              return (Math.max(a,b)+.05)/(Math.min(a,b)+.05) >= 4.5;
            }""")
        if path == "work/":
            page.locator("button[data-device=mobile]").click()
            page.locator("[data-filter=interior]").click()
            assert page.locator(".project-card:visible .handset").is_visible()
            page.locator(".sc-open:visible").click()
            page.locator("dialog[open] [data-sc-choice]").last.click()
            page.keyboard.press("Escape")
        if path == "faq/":
            page.locator("main details summary").first.press("Enter")
            assert page.locator("main details[open]").count()


def run(origin):
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("MW_CHROMIUM"))

        def create(width, **options):
            p = browser.new_page(viewport={"width": width, "height": 900}, **options)
            p.set_default_timeout(6000)
            p.on("pageerror", lambda error: errors.append((p.url, str(error))))
            p.on("console", lambda msg: errors.append((p.url, msg.text)) if msg.type == "error" else None)
            p.on("response", lambda res: errors.append((res.status, res.url)) if res.status >= 400 else None)
            return p

        for width in (1440, 980, 390):
            page = create(width, has_touch=width < 1440)
            if width == 980:
                page.add_init_script("Object.defineProperty(navigator, 'hardwareConcurrency', {get:()=>2})")
            check_motion(page, origin)
            print("Logo motion, pointer, offscreen pause and reduced motion OK", width, flush=True)
            page.close()
        for width, theme in ((360, "light"), (1366, "dark")):
            page = create(width, color_scheme=theme, reduced_motion="reduce", has_touch=width == 360)
            for lang, text in (("en", "Catering"), ("ml", "ഭക്ഷണം"), ("hi", "दुकान")):
                root = origin + "/" + lang + "/"
                check_routes(page, root)
                check_forms(page, root, text)
                print("Routes, controls and enquiries OK", lang, width, theme, flush=True)
            page.close()
        browser.close()
    if errors:
        raise AssertionError(errors[:10])


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(SITE))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            run("http://127.0.0.1:" + str(server.server_port))
        finally:
            server.shutdown()
