from pathlib import Path
import sys
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    ROOT / "index.html",
    ROOT / "templates" / "electrician" / "index.html",
    ROOT / "generator" / "index.html",
]
REQUIRED_ROOT_FILES = ("README.md", "LICENSE", "CONTRIBUTING.md")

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
            if not href.startswith(("http://", "https://", "#", "mailto:", "tel:", "data:")):
                self.assets.append(href)

def main():
    errors = []
    for page in PAGES:
        if not page.exists():
            errors.append(f"Missing page: {page.relative_to(ROOT)}")
            continue
        parser = AssetParser()
        parser.feed(page.read_text(encoding="utf-8"))
        for asset in parser.assets:
            target = (page.parent / asset).resolve()
            if not target.is_file():
                errors.append(f"{page.relative_to(ROOT)} references missing asset: {asset}")

    for relative in REQUIRED_ROOT_FILES:
        if not (ROOT / relative).is_file():
            errors.append(f"Missing required project file: {relative}")

    for relative in ("templates/electrician/README.md", "generator/README.md", "docs/customization.md", "docs/deployment.md"):
        if not (ROOT / relative).is_file():
            errors.append(f"Missing documentation: {relative}")

    if errors:
        print("FAIL: project checks found issues:")
        for error in errors:
            print(f" - {error}")
        return 1

    print(f"PASS: {len(PAGES)} pages, local assets and documentation are present.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
