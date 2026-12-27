#!/usr/bin/env python3
"""
Builds public/og.png (1200x630): warm engineering-paper social card with the
Penrose tiling tint, the TTY pixel M as the initial of the wordmark, portrait
plate, headline, proof stats and contact links.

Regenerate:

    python3 scripts/build-brand.py
    python3 scripts/build-og.py
"""

from __future__ import annotations

import io
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

PAPER = (244, 242, 234)
PANEL = (231, 228, 216)
INK = (26, 26, 22)
MUTE = (86, 90, 81)
RULE = (213, 210, 197)
ACCENT = (169, 52, 16)
SAFETY = (214, 75, 31)
FIELD = (43, 84, 54)

W, H = 1200, 630

ARCHIVO = Path(
    "/home/malek/dev/projects/pcb-business-card/pcb2.0/fonts/Archivo[wdth,wght].ttf"
)
SERIF = Path("/usr/share/fonts/noto/NotoSerif-Regular.ttf")
SERIF_ITALIC = Path("/usr/share/fonts/noto/NotoSerif-Italic.ttf")
MONO = Path("/usr/share/fonts/noto/NotoSansMono-Regular.ttf")
MONO_BOLD = Path("/usr/share/fonts/noto/NotoSansMono-Bold.ttf")


def display(size, weight=700, width=112):
    if ARCHIVO.exists():
        font = ImageFont.truetype(str(ARCHIVO), size)
        try:
            font.set_variation_by_axes([weight, width])
            return font
        except Exception:
            pass
    fallback = Path("/usr/share/fonts/noto/NotoSansMono-Bold.ttf")
    return ImageFont.truetype(str(fallback), size)


TTY_ROWS = [
    "##....##",
    "###..###",
    "########",
    "########",
    "##.##.##",
    "##....##",
    "##....##",
    "##....##",
    "##....##",
    "##....##",
]

FONT_BRAND = display(23, 680, 108)
FONT_HEAD = display(64, 700, 110)
FONT_STAT = display(29, 700, 110)
FONT_SERIF = ImageFont.truetype(str(SERIF), 21)
FONT_MONO = ImageFont.truetype(str(MONO), 13)
FONT_MONO_SM = ImageFont.truetype(str(MONO), 12)
FONT_MONO_B = ImageFont.truetype(str(MONO_BOLD), 13)


def pixel_m(height, color):
    """TTY pixel M, square blocks, rendered at cap height."""
    ss = 8
    scale = height * ss / 128
    canvas = Image.new("RGBA", (round(102 * scale), round(height * ss)), (0, 0, 0, 0))
    cdraw = ImageDraw.Draw(canvas)
    for r, row in enumerate(TTY_ROWS):
        for c, ch in enumerate(row):
            if ch != "#":
                continue
            x = c * 13 * scale
            y = r * 13 * scale
            cdraw.rectangle([x, y, x + 11 * scale - 1, y + 11 * scale - 1], fill=color + (255,))
    return canvas.resize((round(102 * height / 128), height), Image.LANCZOS)


def paper_base():
    img = Image.new("RGBA", (W, H), PAPER + (255,))
    svg = PUBLIC / "penrose-bg.svg"
    if svg.exists():
        try:
            out = subprocess.run(
                ["rsvg-convert", "-w", str(W), "-h", str(round(W * 0.75)), str(svg)],
                capture_output=True,
                check=True,
            ).stdout
            tile = Image.open(io.BytesIO(out)).convert("RGBA")
            top = (tile.height - H) // 2
            tile = tile.crop((0, top, W, top + H))
            img = Image.alpha_composite(img, tile)
        except Exception:
            pass
    return img.convert("RGB")


img = paper_base()
draw = ImageDraw.Draw(img)

# Wordmark: pixel M as the initial letter of Malek Hammoud
BRAND_X = 64
BRAND_BASELINE = 69
CAP_H = 17
mark = pixel_m(CAP_H, INK)
img.paste(mark, (BRAND_X, BRAND_BASELINE - CAP_H), mark)
text_x = BRAND_X + mark.width + 2
draw.text((text_x, BRAND_BASELINE), "alek Hammoud", font=FONT_BRAND, fill=INK, anchor="ls")
brand_w = text_x + draw.textlength("alek Hammoud", font=FONT_BRAND) - BRAND_X
draw.text((BRAND_X + brand_w + 16, 55), "/ Product Systems Engineer", font=FONT_MONO, fill=MUTE)

loc = "Hamilton, ON"
draw.text(
    (W - 64 - draw.textlength(loc, font=FONT_MONO), 55),
    loc,
    font=FONT_MONO,
    fill=MUTE,
)

# Eyebrow
draw.text((64, 100), "$", font=FONT_MONO_B, fill=ACCENT)
draw.text((82, 100), "whoami", font=FONT_MONO, fill=MUTE)

# Headline
draw.text((62, 122), "I build software", font=FONT_HEAD, fill=INK)
draw.text((62, 190), "that has to work.", font=FONT_HEAD, fill=INK)

# Accent rule
draw.rectangle([64, 276, 160, 279], fill=SAFETY)

# Body copy
for i, line in enumerate(
    [
        "An operating system that enforces focus. A rover that finds",
        "weeds and sprays only those. A travel-safety product that helps",
        "2,000 people a month decide where it’s safe to go.",
    ]
):
    draw.text((64, 298 + i * 32), line, font=FONT_SERIF, fill=INK)

# Proof stats
stats = [
    ("1,300+", "Flow Arch downloads"),
    ("2,000+", "IsMyTripSafe monthly users"),
    ("1st", "Hack the North 2026"),
    ("Bronze", "Canada-Wide Science Fair"),
]
col_x = [64, 266, 468, 632]
for x, (value, label) in zip(col_x, stats):
    draw.text((x, 420), value, font=FONT_STAT, fill=INK)
    draw.text((x, 456), label, font=FONT_MONO_SM, fill=MUTE)

# Portrait plate
portrait = Image.open(PUBLIC / "images" / "portrait.webp").convert("RGB")
pw, ph = 238, 298
portrait = ImageOps.fit(portrait, (pw, ph), Image.LANCZOS, centering=(0.5, 0.5))
px, py = 900, 96
# offset print shadow
shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
sdraw = ImageDraw.Draw(shadow)
sdraw.rectangle([px + 8, py + 8, px + pw + 8, py + ph + 8], fill=FIELD + (34,))
img = Image.alpha_composite(img.convert("RGBA"), shadow).convert("RGB")
draw = ImageDraw.Draw(img)
# panel mat + border + photo
draw.rectangle([px - 5, py - 5, px + pw + 5, py + ph + 5], fill=PANEL, outline=RULE, width=1)
img.paste(portrait, (px, py))
draw.rectangle([px - 1, py - 1, px + pw, py + ph], outline=RULE, width=1)
draw.text(
    (px - 5, py + ph + 14),
    "Malek Hammoud",
    font=FONT_MONO_SM,
    fill=MUTE,
)
draw.text(
    (px - 5, py + ph + 28),
    "Product Systems Engineer",
    font=FONT_MONO_SM,
    fill=MUTE,
)

# Footer rule + line
draw.line([(64, 520), (W - 64, 520)], fill=RULE, width=1)
draw.text(
    (64, 540),
    "Open to select client projects and a Summer 2027 internship.",
    font=FONT_MONO,
    fill=MUTE,
)
url = "malekhammoud.com"
url_w = draw.textlength(url, font=FONT_MONO_B)
draw.text((W - 64 - url_w, 540), url, font=FONT_MONO_B, fill=INK)

img.save(PUBLIC / "og.png", optimize=True)
print("wrote public/og.png")
