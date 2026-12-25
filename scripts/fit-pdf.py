"""Re-prints a rendered resume.html on one page, tightening spacing only as much
as needed. Text size never changes. Exits with an error if it still won't fit.
Called by sync-content.mjs:  fit-pdf.py <folder with resume.html and resume.pdf>"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

folder = Path(sys.argv[1])
pdf = folder / "resume.pdf"
pages = lambda: len(PdfReader(str(pdf)).pages)

if pages() > 1:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for line, gap, top in [(1.24, 5, 6), (1.21, 4, 5), (1.18, 3, 4)]:
            page = browser.new_page()
            page.goto((folder / "resume.html").as_uri())
            page.add_style_tag(content=f"body{{line-height:{line}}} .item{{margin-bottom:{gap}px}} h2{{margin-top:{top}px}}")
            page.pdf(path=str(pdf), format="Letter", prefer_css_page_size=True)
            if pages() == 1:
                print(f"fitted to one page (line height {line})")
                break
        browser.close()
if pages() != 1:
    sys.exit("The public resume does not fit on one page. Shorten the text.")
