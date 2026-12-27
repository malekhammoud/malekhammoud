"""Penrose P3 rhomb tiling generator and SVG builders.

The tiling is built with Robinson triangles (acute T and obtuse K halves) and
substitution. The result is the familiar aperiodic five-fold quasicrystal — a
cut-and-project slice of a five-dimensional lattice, flattened into two.

Colours are intentionally monochrome silver / ink so the mark slots into the
terminal brand without introducing a warm hue.
"""

from __future__ import annotations

import math
from collections import defaultdict
from functools import lru_cache

PHI = (1 + 5**0.5) / 2
INV = 1 / PHI

SILVER = "#D4D4D4"
INK = "#EDEDED"
SURFACE = "#0A0A0A"
PANEL = "#111111"
RULE = "#2A2A2A"


def _lerp(p, q, t):
    return (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)


def _key(point):
    return (round(point[0], 6), round(point[1], 6))


def _subdivide(tri):
    kind, c, a, b = tri
    if kind == "T":
        p = _lerp(c, b, INV)
        return [("K", p, a, c), ("T", a, b, p)]
    e = _lerp(a, c, INV)
    d = _lerp(a, b, INV)
    return [("K", e, d, a), ("K", d, b, c), ("T", d, c, e)]


def _seed(scale):
    """Ten K triangles around the origin (five thick rhombi, five-fold)."""
    out = []
    for k in range(5):
        theta = 2 * math.pi * k / 5
        outer = (PHI * scale * math.cos(theta), PHI * scale * math.sin(theta))
        a1 = (
            scale * math.cos(theta + math.radians(36)),
            scale * math.sin(theta + math.radians(36)),
        )
        a2 = (
            scale * math.cos(theta - math.radians(36)),
            scale * math.sin(theta - math.radians(36)),
        )
        out.append(("K", a1, (0.0, 0.0), outer))
        out.append(("K", a2, (0.0, 0.0), outer))
    return out


@lru_cache(maxsize=32)
def triangles(scale=2.0, levels=3):
    tris = _seed(scale)
    for _ in range(levels):
        tris = [child for tri in tris for child in _subdivide(tri)]
    return tuple(tris)


@lru_cache(maxsize=32)
def rhombi(scale=2.0, levels=3):
    """Pair triangles along their base into (kind, polygon) rhombi.

    kind is 'K' for thick rhombi (WA = 72°, 108°) and 'T' for thin rhombi
    (36°, 144°). The polygon is ordered around its perimeter.
    """
    tris = triangles(scale, levels)
    by_base = defaultdict(list)
    for idx, (kind, c, a, b) in enumerate(tris):
        key = tuple(sorted([_key(a), _key(b)]))
        by_base[(kind, key)].append(idx)

    out = []
    for (kind, _key_ab), idxs in by_base.items():
        if len(idxs) != 2:
            continue
        t1 = tris[idxs[0]]
        t2 = tris[idxs[1]]
        a, b = t1[2], t1[3]
        c1, c2 = t1[1], t2[1]
        poly = (a, c1, b, c2)
        cx = sum(p[0] for p in poly) / 4
        cy = sum(p[1] for p in poly) / 4
        out.append((kind, poly, (cx, cy)))
    return tuple(out)


def tile_hash(center, seed=0):
    x = math.sin(center[0] * 12.9898 + center[1] * 78.233 + seed * 37.719) * 43758.5453
    return x - math.floor(x)


def _poly_in_view(poly, view, pad=0.0):
    xmin, xmax, ymin, ymax = view
    xs = [p[0] for p in poly]
    ys = [p[1] for p in poly]
    return not (
        max(xs) < xmin - pad
        or min(xs) > xmax + pad
        or max(ys) < ymin - pad
        or min(ys) > ymax + pad
    )


def collect_geometry(
    *,
    scale,
    levels,
    view,
    fill_rule=None,
    line_key=None,
):
    """Return filled polygons and deduplicated edge list in tiling coords."""
    fills = []
    edges = {}
    for kind, poly, center in rhombi(scale, levels):
        if not _poly_in_view(poly, view):
            continue
        if fill_rule and fill_rule(kind, poly, center):
            fills.append(poly)
        for p, q in zip(poly, poly[1:] + poly[:1]):
            k = tuple(sorted([_key(p), _key(q)]))
            if line_key:
                k = line_key(k, kind, center)
            edges[k] = (p, q)
    return fills, list(edges.values())


def _projector(view, width, height, margin=0.0):
    xmin, xmax, ymin, ymax = view
    avail_w = width * (1 - 2 * margin)
    avail_h = height * (1 - 2 * margin)
    scale = min(avail_w / (xmax - xmin), avail_h / (ymax - ymin))
    cx = (xmin + xmax) / 2
    cy = (ymin + ymax) / 2

    def project(point):
        return (
            width / 2 + (point[0] - cx) * scale,
            height / 2 - (point[1] - cy) * scale,
        )

    return project


def _points(poly, project):
    return " ".join(f"{x:.2f},{y:.2f}" for x, y in (project(p) for p in poly))


def _path(edges, project):
    chunks = []
    for a, b in edges:
        ax, ay = project(a)
        bx, by = project(b)
        chunks.append(f"M {ax:.2f} {ay:.2f} L {bx:.2f} {by:.2f}")
    return " ".join(chunks)


# ── Brand mark ────────────────────────────────────────────────────────────────

@lru_cache(maxsize=16)
def mark_parts(size=128, view_half=0.96):
    project = _projector((-view_half, view_half, -view_half, view_half), size, size)

    def fill_rule(kind, poly, center):
        return kind == "K" and math.hypot(*center) < 0.52

    fills, edges = collect_geometry(
        scale=2.0,
        levels=3,
        view=(-view_half, view_half, -view_half, view_half),
        fill_rule=fill_rule,
    )
    return {
        "fills": [_points(poly, project) for poly in fills],
        "edges": _path(edges, project),
    }


def mark_svg(
    *,
    size=128,
    fill=SILVER,
    ink=INK,
    disc=SURFACE,
    ring_color=RULE,
    stroke=None,
    with_disc=True,
    clip="circle",
    view_half=0.96,
    line_opacity=0.58,
):
    parts = mark_parts(size, view_half)
    stroke = size * 0.024 if stroke is None else stroke
    radius = size * 0.48
    cx = cy = size / 2

    if clip == "circle":
        clip_tag = f'<clipPath id="mark-clip"><circle cx="{cx:.2f}" cy="{cy:.2f}" r="{radius:.2f}"/></clipPath>'
        background = (
            f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{radius:.2f}" fill="{disc}"/>'
            if with_disc
            else ""
        )
        border = (
            f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{radius:.2f}" fill="none" stroke="{ring_color}" stroke-width="{max(1.0, size * 0.012):.2f}"/>'
            if with_disc
            else ""
        )
    else:
        inset = size * 0.04
        side = size * 0.92
        rx = size * 0.08
        clip_tag = f'<clipPath id="mark-clip"><rect x="{inset:.2f}" y="{inset:.2f}" width="{side:.2f}" height="{side:.2f}" rx="{rx:.2f}"/></clipPath>'
        background = (
            f'<rect x="{inset:.2f}" y="{inset:.2f}" width="{side:.2f}" height="{side:.2f}" rx="{rx:.2f}" fill="{disc}"/>'
            if with_disc
            else ""
        )
        border = (
            f'<rect x="{inset:.2f}" y="{inset:.2f}" width="{side:.2f}" height="{side:.2f}" rx="{rx:.2f}" fill="none" stroke="{ring_color}" stroke-width="{max(1.0, size * 0.012):.2f}"/>'
            if with_disc
            else ""
        )

    fills = "".join(
        f'<polygon points="{pts}" fill="{fill}"/>' for pts in parts["fills"]
    )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" '
        f'viewBox="0 0 {size} {size}">'
        f"{clip_tag}{background}"
        f'<g clip-path="url(#mark-clip)">{fills}'
        f'<path d="{parts["edges"]}" fill="none" stroke="{ink}" '
        f'stroke-opacity="{line_opacity}" '
        f'stroke-width="{stroke:.2f}" stroke-linecap="round"/></g>'
        f"{border}</svg>"
    )


# ── Rectangular Penrose fields (OG, About) ────────────────────────────────────

def _field_geometry(scale, levels, view, *, fill_prob=0.075, center_cluster=True, seed=3):
    tile = scale / (PHI**levels)

    def fill_rule(kind, poly, center):
        if kind != "K":
            return False
        if center_cluster and math.hypot(*center) < tile * 0.92:
            return True
        return tile_hash(center, seed) < fill_prob

    return collect_geometry(
        scale=scale,
        levels=levels,
        view=view,
        fill_rule=fill_rule,
    )


def field_svg(
    *,
    width=1200,
    height=800,
    view=None,
    scale=5.0,
    levels=5,
    background=SURFACE,
    ink=INK,
    fill=SILVER,
    fill_opacity=1.0,
    stroke=1.15,
    line_opacity=0.9,
    fill_prob=0.075,
    center_cluster=True,
    seed=3,
    border=None,
    clip_radius=None,
):
    if view is None:
        aspect = width / height
        half_h = 1.65
        half_w = half_h * aspect
        view = (-half_w, half_w, -half_h, half_h)

    fills, edges = _field_geometry(
        scale,
        levels,
        view,
        fill_prob=fill_prob,
        center_cluster=center_cluster,
        seed=seed,
    )
    project = _projector(view, width, height)
    fills_svg = "".join(
        f'<polygon points="{_points(poly, project)}" fill="{fill}" '
        f'fill-opacity="{fill_opacity}"/>'
        for poly in fills
    )
    edge_svg = _path(edges, project)

    defs = ""
    wrap_open = ""
    wrap_close = ""
    bg = f'<rect width="{width}" height="{height}" fill="{background}"/>' if background else ""

    if clip_radius is not None:
        cx, cy, r = clip_radius
        defs = f'<clipPath id="field-clip"><circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}"/></clipPath>'
        wrap_open = '<g clip-path="url(#field-clip)">'
        wrap_close = "</g>"
    else:
        defs = (
            f'<clipPath id="field-clip"><rect x="0" y="0" width="{width}" height="{height}"/></clipPath>'
        )
        wrap_open = '<g clip-path="url(#field-clip)">'
        wrap_close = "</g>"

    frame = (
        f'<rect x="0.5" y="0.5" width="{width - 1}" height="{height - 1}" fill="none" stroke="{border}" stroke-width="1"/>'
        if border
        else ""
    )

    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
        f'viewBox="0 0 {width} {height}">'
        f"{defs}{bg}{wrap_open}{fills_svg}"
        f'<path d="{edge_svg}" fill="none" stroke="{ink}" stroke-opacity="{line_opacity}" '
        f'stroke-width="{stroke}"/>{wrap_close}{frame}</svg>'
    )
