#!/usr/bin/env python3
"""Builds the website brand assets: TTY pixel-M logo + Penrose tiling fields.

Outputs:
  public/brand-mark.svg              clean TTY M on transparent (154 square)
  public/brand-mark.png              512px transparent TTY M
  src/app/icon.png                   48px favicon
  src/app/apple-icon.png             192px touch icon
  public/penrose-bg.svg              large faint Penrose tint for the page background
  public/penrose-field-light.svg     pale Penrose tiling for dark-green bands

Run from the repo root:

    python3 scripts/build-brand.py
    python3 scripts/build-og.py
"""

from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path

from penrose import SILVER, field_svg

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
APP = ROOT / "src" / "app"
LIB = ROOT / "src" / "lib"

ROWS = [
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

PITCH = 13
BLOCK = 11
GAP = PITCH - BLOCK
COLS = len(ROWS[0])
ROWS_COUNT = len(ROWS)
W = 154
H = 154
M_W = COLS * PITCH
M_H = ROWS_COUNT * PITCH
X0 = (W - M_W) / 2
Y0 = (H - M_H) / 2


def tty_blocks(fill=SILVER):
    out = []
    for r, row in enumerate(ROWS):
        for c, ch in enumerate(row):
            if ch != "#":
                continue
            x = X0 + c * PITCH + GAP / 2
            y = Y0 + r * PITCH + GAP / 2
            out.append(
                f'<rect x="{x:.2f}" y="{y:.2f}" width="{BLOCK}" height="{BLOCK}" fill="{fill}"/>'
            )
    return "".join(out)


def mark_svg_plain(fill=SILVER):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
        f'viewBox="0 0 {W} {H}">{tty_blocks(fill)}</svg>'
    )


def mark_svg_icon(size, rx, fill=SILVER):
    bg = (
        f'<rect width="{W}" height="{H}" rx="{rx}" fill="#0A0A0A"/>'
        if rx
        else f'<rect width="{W}" height="{H}" fill="#0A0A0A"/>'
    )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" '
        f'viewBox="0 0 {W} {H}">{bg}{tty_blocks(fill)}</svg>'
    )


def render(svg, px, out_path):
    with tempfile.NamedTemporaryFile("w", suffix=".svg", delete=False) as handle:
        handle.write(svg)
        tmp = Path(handle.name)
    try:
        subprocess.run(
            ["rsvg-convert", "-w", str(px), "-h", str(px), str(tmp), "-o", str(out_path)],
            check=True,
        )
    finally:
        tmp.unlink(missing_ok=True)


def main():
    PUBLIC.mkdir(parents=True, exist_ok=True)

    plain = mark_svg_plain()
    (PUBLIC / "brand-mark.svg").write_text(plain, encoding="utf-8")
    print("wrote public/brand-mark.svg")

    render(plain, 512, PUBLIC / "brand-mark.png")
    print("wrote public/brand-mark.png")

    render(mark_svg_icon(48, 26), 48, APP / "icon.png")
    print("wrote src/app/icon.png")

    render(mark_svg_icon(192, 0), 192, APP / "apple-icon.png")
    print("wrote src/app/apple-icon.png")

    backdrop = field_svg(
        width=1600,
        height=1200,
        background=None,
        ink='#2B5436',
        fill='#2B5436',
        fill_opacity=0.045,
        stroke=1.15,
        line_opacity=0.13,
        fill_prob=0.05,
        center_cluster=False,
        seed=11,
    )
    (PUBLIC / 'penrose-bg.svg').write_text(backdrop, encoding='utf-8')
    print('wrote public/penrose-bg.svg')

    # Same tiling geometry as penrose-bg.svg (same size, seed, fill probability)
    # so the dark bands show the exact same fixed pattern, just printed in reverse.
    dark_field = field_svg(
        width=1600,
        height=1200,
        background=None,
        ink='#F4F2EA',
        fill='#F4F2EA',
        fill_opacity=0.04,
        stroke=1.15,
        line_opacity=0.11,
        fill_prob=0.05,
        center_cluster=False,
        seed=11,
    )
    (PUBLIC / 'penrose-field-light.svg').write_text(dark_field, encoding='utf-8')
    print('wrote public/penrose-field-light.svg')


if __name__ == "__main__":
    main()
