"""Verify the published folder using only Python's standard library."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

site = Path(__file__).resolve().parents[1] / "dist"
origin = "https://marketingwizards.in"
languages = {"en", "ml", "hi"}
pages = {}
links = []
errors = []
documents = list(site.rglob("*.html"))


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.alternates = set()
        self.canonical = None

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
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
    target = (site / path.lstrip("/") if path.startswith("/") else source.parent / path) if path else source
    target = target.resolve()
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
