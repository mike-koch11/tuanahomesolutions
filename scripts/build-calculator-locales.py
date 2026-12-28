"""Rebuild static calculator locales and shared copy after editing the English app.

Run from any directory with Python 3; no dependencies are required.
Planning copy is maintained in calculator-content.json. App logic remains in
the root remodeling-cost-calculator.html and is shared by all three outputs.
"""
import html
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://www.tuanahomesolutions.com"
CONTENT = json.loads(Path(__file__).with_name("calculator-content.json").read_text())


def path(lang):
    return ("" if lang == "en" else "/" + lang) + "/remodeling-cost-calculator"


def guide(lang, c):
    prefix = "" if lang == "en" else "/" + lang
    destinations = [prefix + "/" + s for s in ["kitchen-remodeling", "bathroom-remodeling", "room-additions", "dfw-remodeling-guide"]]
    destinations.append(prefix + "/remodeling#contact")
    sections = "".join(f'<h3>{html.escape(c[a])}</h3><p>{html.escape(c[b])}</p>' for a, b in [("howTitle", "how"), ("scopeTitle", "scope"), ("quoteTitle", "quote")])
    links = "".join(f'<a href="{u}">{html.escape(t)}</a>' for u, t in zip(destinations, c["links"]))
    return f'<h2>{html.escape(c["guideTitle"])}</h2>{sections}<nav aria-label="{html.escape(c["guideTitle"])}">{links}</nav>'


def graph(lang, c):
    url = BASE + path(lang)
    return {"@context": "https://schema.org", "@graph": [
        {"@type": "Organization", "@id": BASE + "/#organization", "name": "Tuana Home Solutions", "url": BASE + "/", "email": "mike@tuanahomesolutions.com"},
        {"@type": "WebPage", "@id": url + "#webpage", "url": url, "name": c["title"], "description": c["description"], "inLanguage": lang, "publisher": {"@id": BASE + "/#organization"}, "mainEntity": {"@id": url + "#calculator"}},
        {"@type": "WebApplication", "@id": url + "#calculator", "name": c["title"].split(" | ")[0], "url": url, "description": c["description"], "inLanguage": lang, "applicationCategory": "LifestyleApplication", "operatingSystem": "Web", "browserRequirements": "Requires JavaScript", "isAccessibleForFree": True, "creator": {"@id": BASE + "/#organization"}}
    ]}


def replace_block(source, name, content):
    pattern = rf'<!-- {name}:start -->.*?<!-- {name}:end -->'
    replacement = f'<!-- {name}:start -->{content}<!-- {name}:end -->'
    source, count = re.subn(pattern, lambda _: replacement, source, flags=re.S)
    if count != 1:
        raise ValueError(f"Expected exactly one {name} block, found {count}")
    return source


source = (ROOT / "remodeling-cost-calculator.html").read_text()
runtime = {}
for lang, c in CONTENT.items():
    runtime[lang] = {"title": c["title"], "description": c["description"], "guide": guide(lang, c), "graph": graph(lang, c)}
    page = re.sub(r'<html lang=["\']?\w+["\']?>', f'<html lang="{lang}">', source, count=1)
    page = re.sub(r'<title>.*?</title>', f'<title>{html.escape(c["title"])}</title>', page, count=1)
    page = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{html.escape(c["description"], quote=True)}">', page, count=1)
    page = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{BASE + path(lang)}">', page, count=1)
    head = "\n".join(f'<link rel="alternate" hreflang="{code}" href="{BASE + path("en" if code == "x-default" else code)}">' for code in ["en", "tr", "es", "x-default"])
    head += f'\n<meta property="og:title" content="{html.escape(c["title"], quote=True)}"><meta property="og:description" content="{html.escape(c["description"], quote=True)}"><meta property="og:url" content="{BASE + path(lang)}"><meta property="og:type" content="website">'
    head += '<script id="calculator-schema" type="application/ld+json">' + json.dumps(graph(lang, c), ensure_ascii=False, separators=(",", ":")) + '</script>'
    page = replace_block(page, "calculator-seo", head)
    prefix = "" if lang == "en" else "/" + lang
    page = replace_block(page, "calculator-back", f'<a id="back" href="{prefix}/remodeling">← {html.escape(c["back"])}</a>')
    links = []
    for code, label, index in [("en", "English", 1), ("tr", "Türkçe", 0), ("es", "Español", 2)]:
        current = ' aria-current="page"' if code == lang else ""
        handler = f'if(!event.ctrlKey&amp;&amp;!event.metaKey&amp;&amp;!event.shiftKey&amp;&amp;!event.altKey){{event.preventDefault();language({index})}}'
        links.append(f'<a lang="{code}" hreflang="{code}" href="{path(code)}" aria-label="{label}"{current} onclick="{handler}"><span>{label}</span><i>{code.upper()}</i></a>')
    page = replace_block(page, "calculator-languages", "".join(links))
    hero = f'<div id="hero"><small style="color:#ebce99;letter-spacing:2px">DALLAS – FORT WORTH / USD</small><h1>{html.escape(c["heading"])}</h1><p>{html.escape(c["intro"])}</p></div>'
    page = replace_block(page, "calculator-hero", hero)
    page = replace_block(page, "calculator-guide", f'<article id="planning-guide" aria-labelledby="planning-title">{guide(lang, c).replace("<h2>", "<h2 id=\"planning-title\">", 1)}</article><noscript><p class="calculator-nojs">{html.escape(c["nojs"])}</p></noscript>')
    destination = ROOT / path(lang).lstrip("/")
    destination.with_suffix(".html").write_text(page)

js = "// Generated by scripts/build-calculator-locales.py.\nconst calculatorPages=" + json.dumps(runtime, ensure_ascii=False, separators=(",", ":")) + ";\n"
js += """
function updateCalculatorContent(lang) {
  const page = calculatorPages[lang], base = 'https://www.tuanahomesolutions.com';
  const path = (lang === 'en' ? '' : '/' + lang) + '/remodeling-cost-calculator';
  document.title = page.title;
  document.querySelector('meta[name="description"]').content = page.description;
  document.querySelector('link[rel="canonical"]').href = base + path;
  for (const key of ['title', 'description', 'url']) {
    document.querySelector('meta[property="og:' + key + '"]').content = key === 'url' ? base + path : page[key];
  }
  document.getElementById('calculator-schema').textContent = JSON.stringify(page.graph);
  document.getElementById('planning-guide').innerHTML = page.guide.replace('<h2>', '<h2 id="planning-title">');
  if (/^https?:$/.test(location.protocol)) {
    const url = new URL(location.href);
    url.pathname = path;
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
}
function clearCalculatorPhotoRequest() {
  const url = new URL(location.href);
  for (const key of ['lang', 'room', 'inspiration']) url.searchParams.delete(key);
  history.replaceState(null, '', url);
}
"""
(ROOT / "calculator-content.js").write_text(js)
