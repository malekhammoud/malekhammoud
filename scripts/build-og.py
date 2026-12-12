#!/usr/bin/env python3
"""
Builds public/og.png (1200x630): the hero portrait on the right, the name and
the site's line on the left, over the engineering-pad paper. Fonts are Noto
Sans / Noto Serif / Noto Sans Mono, stand-ins for Archivo, Newsreader and
Martian Mono (the site's licensed faces, not installed here).

The palette matches tailwind.config.js. Regenerate with:
    python3 scripts/build-og.py
"""

from PIL import Image, ImageDraw, ImageFont, ImageOps

INK = (26, 26, 22)
SURFACE = (244, 242, 234)
ACCENT = (169, 52, 16)
SAFETY = (214, 75, 31)
MUTE = (86, 90, 81)
RULE = (213, 210, 197)

W, H = 1200, 630
PHOTO_W = 540

FONT_NAME = ImageFont.truetype("/usr/share/fonts/noto/NotoSans-Bold.ttf", 94)
FONT_LINE = ImageFont.truetype("/usr/share/fonts/noto/NotoSans-Regular.ttf", 28)
FONT_MONO = ImageFont.truetype("/usr/share/fonts/noto/NotoSansMono-Regular.ttf", 18)


def tracked_size(font, text, tracking):
    return sum(font.getlength(ch) + tracking for ch in text) - tracking


def draw_tracked(draw, font, xy, text, tracking, fill):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += font.getlength(ch) + tracking


img = Image.new("RGB", (W, H), SURFACE).convert("RGBA")

# The pad's grid, only on the paper side.
grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(grid)
for x in range(0, W, 24):
    gd.line([(x, 0), (x, H)], fill=(43, 84, 54, 10), width=1)
for y in range(0, H, 24):
    gd.line([(0, y), (W, y)], fill=(43, 84, 54, 10), width=1)
for x in range(0, W, 120):
    gd.line([(x, 0), (x, H)], fill=(43, 84, 54, 22), width=1)
for y in range(0, H, 120):
    gd.line([(0, y), (W, y)], fill=(43, 84, 54, 22), width=1)
img = Image.alpha_composite(img, grid)

# The current portrait, cropped to the card's right edge.
photo = Image.open("public/images/photos/Malek_Hammoud.webp").convert("RGB")
photo = ImageOps.fit(
    photo,
    (PHOTO_W, H),
    method=Image.LANCZOS,
    centering=(0.5, 0.4),
)
img.paste(photo, (W - PHOTO_W, 0))

draw = ImageDraw.Draw(img)

# The name, stacked like the hero.
draw_tracked(draw, FONT_NAME, (64, 98), "MALEK", 2, INK)
draw_tracked(draw, FONT_NAME, (64, 188), "HAMMOUD", 2, INK)

# The hero's orange rule.
draw.rectangle((64, 324, 160, 329), fill=SAFETY)

# The line that carries the whole site.
draw.text((64, 366), "I build software", font=FONT_LINE, fill=INK)
draw.text((64, 404), "that has to work.", font=FONT_LINE, fill=INK)

# Footer line.
draw.text(
    (64, 552),
    "malekhammoud.com",
    font=FONT_MONO,
    fill=ACCENT,
)
draw.text(
    (W - PHOTO_W - 64 - draw.textlength("HAMILTON, ON", font=FONT_MONO), 552),
    "HAMILTON, ON",
    font=FONT_MONO,
    fill=MUTE,
)

# A thin edge where paper meets photograph.
draw.rectangle((W - PHOTO_W - 1, 0, W - PHOTO_W, H), fill=RULE)

img.convert("RGB").save("public/og.png", optimize=True)
print("wrote public/og.png")
