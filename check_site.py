"""Fail if Shop links, headers, or Spanish strings drift."""

from html.parser import HTMLParser
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
SHOP = "https://jcmontesherrera.myshopify.com/"
PAGES = [
    "index.html",
    "writings.html",
    "photographs.html",
    "science.html",
    "cv.html",
    "palettes.html",
    "404.html",
]
NAV = [
    "index.html",
    "writings.html",
    "photographs.html",
    SHOP,
    "science.html",
    "cv.html",
]
CV_PUBLICATIONS = [
    "Cimoli, E., Montes-Herrera, J. C., Cummings, V., Marriott, P., Haynes, R. S., and Lucieer, V. (2026). Advancing monitoring of nearshore Antarctic sea ice and benthic ecosystems with HIcyBot. ",
    "Montes-Herrera, J. C. et al. (2024). Quantifying pigment content in crustose coralline algae using hyperspectral imaging. ",
    "Montes-Herrera, J. C. et al. (2023). Remote sensing of Antarctic polychaete reefs. ",
    "Montes-Herrera, J. C. et al. (2021). Underwater hyperspectral imaging (UHI): A review. ",
]


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip = 0
        self.texts = []
        self.hrefs = []
        self.in_nav = False
        self.nav_hrefs = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in {"script", "style"}:
            self.skip += 1
        if tag == "nav":
            self.in_nav = True
        if tag == "a" and "href" in attrs:
            self.hrefs.append(attrs["href"])
            if self.in_nav:
                self.nav_hrefs.append(attrs["href"])

    def handle_endtag(self, tag):
        if tag in {"script", "style"} and self.skip:
            self.skip -= 1
        if tag == "nav":
            self.in_nav = False

    def handle_data(self, data):
        if not self.skip and data.strip():
            self.texts.append(data)


def load_spanish():
    source = (ROOT / "assets" / "lang.js").read_text(encoding="utf-8")
    block = re.search(r"const es = \{(.*?)\n  \};", source, re.S)
    if not block:
        raise SystemExit("could not read Spanish strings from assets/lang.js")
    return dict(re.findall(r'"((?:\\.|[^"\\])*)":\s*"((?:\\.|[^"\\])*)"', block.group(1)))


def translate(text, spanish):
    if text in spanish:
        return spanish[text]
    trimmed = text.strip()
    if trimmed in spanish:
        return text.replace(trimmed, spanish[trimmed])
    return text


def header_of(path):
    text = path.read_text(encoding="utf-8")
    match = re.search(r'<header class="site-header">.*?</header>', text, re.S)
    if not match:
        return None
    return re.sub(r'\s+aria-current="page"', "", match.group(0))


def parse(path):
    page = Page()
    page.feed(path.read_text(encoding="utf-8"))
    return page


def main():
    errors = []
    spanish = load_spanish()
    headers = []

    if (ROOT / "shop.html").exists():
        errors.append("shop.html is still in the repo")

    for name in PAGES:
        path = ROOT / name
        if not path.exists():
            errors.append(f"missing {name}")
            continue
        header = header_of(path)
        if header is None:
            errors.append(f"{name} has no site header")
        else:
            headers.append(header)

        page = parse(path)
        if page.nav_hrefs != NAV:
            errors.append(f"{name} nav is {page.nav_hrefs}, expected {NAV}")
        for href in page.hrefs:
            if href == "shop.html" or href.endswith("/shop.html"):
                errors.append(f"{name} still links to shop.html")

        if name == "science.html":
            nature = "NatureScan RGB and multispectral drone collection. "
            if nature not in page.texts:
                errors.append("science.html is missing the NatureScan protocol")
            elif translate(nature, spanish) == nature:
                errors.append("NatureScan protocol has no Spanish string")

    if headers and any(header != headers[0] for header in headers[1:]):
        errors.append("headers are not the same across pages")

    cv = parse(ROOT / "cv.html")
    for text in CV_PUBLICATIONS:
        if text not in cv.texts:
            errors.append(f"cv.html is missing publication text: {text[:48]}...")
        elif translate(text, spanish) == text:
            errors.append(f"cv.html publication has no Spanish string: {text[:48]}...")

    if errors:
        print("\n".join(errors))
        return 1
    print("ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
