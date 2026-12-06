from pathlib import Path
import re
import sys
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "index.html"

class AssetParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.assets = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "script" and attrs.get("src"):
            self.assets.append(attrs["src"])
        if tag == "link" and attrs.get("href"):
            href = attrs["href"]
            if not href.startswith(("http://", "https://", "#", "mailto:", "tel:")):
                self.assets.append(href)

def main():
    if not HTML.exists():
        print("FAIL: index.html is missing")
        return 1
    parser = AssetParser()
    parser.feed(HTML.read_text(encoding="utf-8"))
    missing = [asset for asset in parser.assets if not (ROOT / asset).exists()]
    if missing:
        print("FAIL: missing local assets:")
        for asset in missing:
            print(f" - {asset}")
        return 1
    for required in ("README.md", "LICENSE", "CONTRIBUTING.md"):
        if not (ROOT / required).exists():
            print(f"FAIL: missing project file {required}")
            return 1
    print("PASS: local assets and core project files are present.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
