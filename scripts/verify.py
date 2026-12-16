"""Verify the published folder using only Python's standard library."""
from html.parser import HTMLParser
from os import getenv
from pathlib import Path
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

site = Path(__file__).resolve().parents[1] / "dist"
origin = "https://marketingwizards.in"
base_path = getenv("SITE_BASE_PATH", "").rstrip("/")
languages = {"en", "ml", "hi"}
pages = {}
links = []
errors = []

# Pages uploads the whole folder. Check untracked build output too, since
# .gitignore cannot stop a file created during the build from being published.
public_types = {".html", ".css", ".js", ".xml", ".webp", ".png", ".ico", ".woff2", ".ttf"}
public_text = {"CNAME", "robots.txt", "assets/FONT-LICENSE.txt",
               "assets/body-license.txt", "assets/display-license.txt"}
if site.is_symlink() or not site.is_dir():
    raise SystemExit("Expected dist to be a local directory")
for entry in site.rglob("*"):
    relative = entry.relative_to(site)
    if entry.is_symlink() or any(part.startswith(".") for part in relative.parts):
        raise SystemExit(f"Unexpected hidden path or symlink in dist: {relative}")
    if entry.is_dir():
        continue
    if not entry.is_file() or entry.stat().st_nlink != 1:
        raise SystemExit(f"Expected a regular, unlinked file in dist: {relative}")
    if entry.suffix.lower() not in public_types and relative.as_posix() not in public_text:
        raise SystemExit(f"Review the new public file type before publishing: {relative}")

documents = list(site.rglob("*.html"))


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.alternates = set()
        self.canonical = None
        self.has_policy = False

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "meta" and data.get("http-equiv", "").lower() == "content-security-policy":
            directives = [part.split() for part in data.get("content", "").split(";")]
            required = (["default-src", "'self'"], ["object-src", "'none'"],
                        ["base-uri", "'none'"], ["form-action", "'none'"])
            scripts = next((d[1:] for d in directives if d[:1] == ["script-src"]), [])
            self.has_policy = all(rule in directives for rule in required) and "'self'" in scripts and all(
                item == "'self'" or item.startswith("'sha256-") for item in scripts
            )
        if tag == "script":
            if not self.has_policy:
                errors.append(f"{self.path}: missing or weaker policy before a script")
            src = urlsplit(data.get("src", ""))
            if src.scheme or src.netloc:
                errors.append(f"{self.path}: expected a local script")
        if "id" in data:
            if data["id"] in self.ids:
                errors.append(f"{self.path}: duplicate id {data['id']}")
            self.ids.add(data["id"])
        if tag == "link" and data.get("rel") == "canonical":
            self.canonical = data["href"]
        if "hreflang" in data:
            self.alternates.add(data["hreflang"])
        for attr in ("src", "href"):
            if data.get(attr):
                links.append((self.path, data[attr]))


for path in documents:
    page = Page(path)
    page.feed(path.read_text())
    if not page.has_policy:
        errors.append(f"{path}: missing or weaker content security policy")
    pages[path] = page
    relative = path.relative_to(site)
    if len(relative.parts) > 1 and path.name == "index.html":
        expected = origin + "/" + relative.parent.as_posix() + "/"
        if page.canonical != expected or page.alternates != languages:
            errors.append(f"{relative}: canonical or language alternatives differ")

for source, link in links:
    url = urlsplit(link)
    if url.netloc and url.netloc != urlsplit(origin).netloc:
        continue
    if url.scheme and url.scheme not in ("http", "https"):
        continue
    path = unquote(url.path)
    # A project site's global 404 link includes the Pages mount path.
    if base_path and not url.netloc and path.startswith(base_path + "/"):
        path = path[len(base_path):]
    target = (site / path.lstrip("/") if path.startswith("/") else source.parent / path) if path else source
    target = target.resolve()
    if not target.is_relative_to(site):
        errors.append(f"{source.relative_to(site)}: link leaves the published directory")
        continue
    if target.is_dir():
        target = target / "index.html"
    if not target.is_file():
        errors.append(f"{source.relative_to(site)}: missing {link}")
    elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
        errors.append(f"{source.relative_to(site)}: unresolved anchor {link}")

sitemap = ET.parse(site / "sitemap.xml")
locations = {n.text for n in sitemap.findall(".//{*}loc")}
expected = {p.canonical for path, p in pages.items() if p.canonical and path.name == "index.html" and path.parent.name != "missing"}
if locations != expected or (site / "CNAME").read_text().strip() != urlsplit(origin).netloc:
    errors.append("Sitemap or CNAME differs from the published routes and origin")
if errors:
    raise SystemExit("\n".join(errors))
print(f"{len(pages)} HTML documents, {len(locations)} indexed routes and {len(links)} link/asset references checked.")
