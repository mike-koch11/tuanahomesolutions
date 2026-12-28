"""Generate canonical public URLs and truthful lastmod dates from Git history.

Run after committing page changes: python scripts/build-sitemap.py
Use --check to verify the committed sitemap without writing it.
Noindex pages and noncanonical/foreign-host URLs are never included.
"""
import argparse
from datetime import datetime
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
import subprocess
from urllib.parse import unquote, urljoin, urlparse
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://www.tuanahomesolutions.com"
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = None
        self.noindex = False
        self.dependencies = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta" and a.get("name", "").lower() in {"robots", "googlebot", "bingbot"}:
            self.noindex |= "noindex" in a.get("content", "").lower()
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        if tag == "script" and a.get("src"):
            self.dependencies.append(a["src"])
        if tag == "link" and a.get("rel") == "stylesheet" and a.get("href"):
            self.dependencies.append(a["href"])


@lru_cache(None)
def modified(path):
    stamp = subprocess.check_output(
        ["git", "log", "-1", "--format=%cI", "--", path], cwd=ROOT, text=True
    ).strip()
    if not stamp:
        raise ValueError(f"Commit this file before generating lastmod: {path}")
    return datetime.fromisoformat(stamp)


def generate():
    public = {}
    for path in sorted(ROOT.rglob("*.html")):
        if any(x in path.parts for x in ("node_modules", ".git")):
            continue
        page = Page()
        page.feed(path.read_text())
        if page.noindex:
            continue
        relative = path.relative_to(ROOT).as_posix()
        expected = BASE + ("/" if relative == "index.html" else "/" + relative[:-5])
        if page.canonical != expected:
            raise ValueError(f"Missing or unexpected canonical on {relative}: {page.canonical}")
        dates = [modified(relative)]
        for dependency in page.dependencies:
            url = urlparse(urljoin(expected, dependency))
            if url.netloc == urlparse(BASE).netloc:
                local = unquote(url.path.lstrip("/"))
                if not (ROOT / local).is_file():
                    raise ValueError(f"Missing local resource on {relative}: {local}")
                dates.append(modified(local))
        public[expected] = max(dates).isoformat()
    # Keep the established ordering, then append newly added public pages.
    existing = ET.parse(ROOT / "sitemap.xml").getroot()
    order = list(dict.fromkeys(x.text for x in existing.findall(f"{{{NS}}}url/{{{NS}}}loc")))
    order = [url for url in order if url in public] + sorted(set(public) - set(order))
    ET.register_namespace("", NS)
    document = ET.Element(f"{{{NS}}}urlset")
    for url in order:
        item = ET.SubElement(document, f"{{{NS}}}url")
        ET.SubElement(item, f"{{{NS}}}loc").text = url
        ET.SubElement(item, f"{{{NS}}}lastmod").text = public[url]
    ET.indent(document, space="  ")
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(document, encoding="unicode") + "\n", len(order)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    output, count = generate()
    destination = ROOT / "sitemap.xml"
    if args.check:
        if destination.read_text() != output:
            raise SystemExit("Sitemap is out of date. Run python scripts/build-sitemap.py after committing content changes.")
    else:
        destination.write_text(output)
    print(f"Verified {count} canonical public URLs with Git-based lastmod dates.")
