"""Draws the 1200x630 link-preview images (PNG/JPG: LinkedIn doesn't read WebP).
Run: python3 scripts/make-og.py   (needs Pillow; uses macOS system fonts)"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SERIF = "/System/Library/Fonts/Supplemental/Iowan Old Style.ttc"
MONO = "/System/Library/Fonts/Menlo.ttc"
W, H = 1200, 630
PAPER, INK, MUTED, ACCENT, RULE = "#faf8f4", "#17191e", "#555a64", "#0b6b5d", "#e2ddd3"


def card(kicker, title, lines, out):
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 16, H], fill=ACCENT)
    d.text((90, 120), kicker, font=ImageFont.truetype(MONO, 28), fill=MUTED)
    d.text((86, 175), title, font=ImageFont.truetype(SERIF, 112, index=1), fill=INK)
    y = 350
    for line in lines:
        d.text((90, y), line, font=ImageFont.truetype(SERIF, 42), fill=INK)
        y += 60
    d.line([90, 530, W - 90, 530], fill=RULE, width=2)
    d.text((90, 552), "adonisja.github.io", font=ImageFont.truetype(MONO, 26), fill=ACCENT)
    im.save(out)
    print(out.relative_to(ROOT), out.stat().st_size)


card(
    "BACKEND & AI ENGINEER",
    "Akkeem Tyrell",
    ["Builder of AsheFlow, a multi-tenant", "dispatch platform for delivery crews."],
    ROOT / "public/og.png",
)
card(
    "CASE STUDY",
    "AsheFlow",
    ["Multi-tenant dispatch platform with", "10,000+ tests gating every deploy."],
    ROOT / "public/asheflow/og.png",
)
