"""Notify IndexNow about published public URLs; this does not guarantee indexing.

Preview all URLs: python scripts/submit-indexnow.py --all
Submit after deployment: python scripts/submit-indexnow.py --all --submit
For later edits, use --url https://www.tuanahomesolutions.com/page (repeatable).
"""
import argparse
import json
from pathlib import Path
import re
from urllib.error import HTTPError
from urllib.parse import urlparse
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
HOST = "www.tuanahomesolutions.com"
ENDPOINT = "https://api.indexnow.org/indexnow"


def prepare(all_pages=False, urls=None):
    keys = [p for p in ROOT.glob("*.txt") if re.fullmatch(r"[a-f0-9]{32}\.txt", p.name)]
    if len(keys) != 1 or keys[0].read_text().strip() != keys[0].stem:
        raise ValueError("Expected one matching IndexNow key file at the site root.")
    entries = [e.text for e in ET.parse(ROOT / "sitemap.xml").iter() if e.tag.endswith("}loc")]
    selected = list(dict.fromkeys(entries if all_pages else urls or []))
    if not selected or len(selected) > 10000:
        raise ValueError("Select between 1 and 10,000 public URLs.")
    for url in selected:
        parsed = urlparse(url)
        if parsed.scheme != "https" or parsed.netloc != HOST or parsed.query or parsed.fragment or url not in entries:
            raise ValueError(f"Not a canonical public sitemap URL: {url}")
    key = keys[0].stem
    return {"host": HOST, "key": key, "keyLocation": f"https://{HOST}/{keys[0].name}", "urlList": selected}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    selection = parser.add_mutually_exclusive_group(required=True)
    selection.add_argument("--all", action="store_true")
    selection.add_argument("--url", action="append")
    parser.add_argument("--submit", action="store_true", help="Send the notification after checking the deployed key file.")
    args = parser.parse_args()
    payload = prepare(args.all, args.url)
    print(json.dumps({"host": HOST, "urlCount": len(payload["urlList"]), "urls": payload["urlList"]}, indent=2))
    if not args.submit:
        print("Preview only. No notification sent.")
        raise SystemExit()
    with urlopen(payload["keyLocation"], timeout=30) as response:
        if response.status != 200 or response.read().decode().strip() != payload["key"]:
            raise SystemExit("The deployed key file does not match. No notification sent.")
    request = Request(ENDPOINT, data=json.dumps(payload).encode(), headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        with urlopen(request, timeout=60) as response:
            status, body = response.status, response.read().decode()
    except HTTPError as error:
        raise SystemExit(f"IndexNow rejected the notification: HTTP {error.code} {error.read().decode()}")
    print(json.dumps({"httpStatus": status, "urlCount": len(payload["urlList"]), "response": body}))
    if status == 200:
        print("Notification received. Crawling and indexing are separate decisions.")
    elif status == 202:
        print("Notification received; key validation is pending. Indexing is not confirmed.")
    else:
        raise SystemExit(f"Unexpected IndexNow response: HTTP {status}")
