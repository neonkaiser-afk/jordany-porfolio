#!/usr/bin/env python3
"""
Draws the abstract circuit artwork used in the hero section.

Deterministic (fixed seed), so re-running produces the identical file.
Run from the project root:

    python3 scripts/generate-hero.py

Output: src/assets/hero-tech.jpg
"""

import math
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

SIZE = 1280
SEED = 20260810

BG_TOP = (24, 20, 46)
BG_BOTTOM = (14, 14, 30)
BLUE = (86, 158, 255)
PURPLE = (168, 92, 246)

OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "hero-tech.jpg"


def lerp(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def background():
    img = Image.new("RGB", (SIZE, SIZE))
    draw = ImageDraw.Draw(img)
    for y in range(SIZE):
        draw.line([(0, y), (SIZE, y)], fill=lerp(BG_TOP, BG_BOTTOM, y / SIZE))
    return img


def add(base, layer):
    return ImageChops.add(base, layer)


def add_glow(img, cx, cy, radius, color, strength):
    """Soft radial light, composited additively."""
    layer = Image.new("RGB", (SIZE, SIZE), (0, 0, 0))
    ImageDraw.Draw(layer).ellipse(
        [cx - radius, cy - radius, cx + radius, cy + radius],
        fill=tuple(round(c * strength) for c in color),
    )
    layer = layer.filter(ImageFilter.GaussianBlur(radius * 0.55))
    return add(img, layer)


def draw_traces(img, rng):
    """Manhattan-routed circuit traces with pads at the corners."""
    layer = Image.new("RGB", (SIZE, SIZE), (0, 0, 0))
    draw = ImageDraw.Draw(layer)
    grid = SIZE // 32

    for _ in range(46):
        x = rng.randrange(1, 31) * grid
        y = rng.randrange(1, 31) * grid
        color = BLUE if rng.random() < 0.6 else PURPLE
        dim = tuple(round(c * rng.uniform(0.35, 0.9)) for c in color)
        width = rng.choice([2, 2, 3])

        points = [(x, y)]
        for _ in range(rng.randint(2, 5)):
            step = rng.randint(2, 6) * grid
            if len(points) % 2:
                x = max(grid, min(SIZE - grid, x + rng.choice([-step, step])))
            else:
                y = max(grid, min(SIZE - grid, y + rng.choice([-step, step])))
            points.append((x, y))

        draw.line(points, fill=dim, width=width, joint="curve")
        for px, py in (points[0], points[-1]):
            r = rng.choice([4, 5, 7])
            draw.ellipse([px - r, py - r, px + r, py + r], fill=dim)

    layer = layer.filter(ImageFilter.GaussianBlur(0.6))
    return add(img, layer)


def draw_rings(img, rng):
    layer = Image.new("RGB", (SIZE, SIZE), (0, 0, 0))
    draw = ImageDraw.Draw(layer)
    cx, cy = SIZE * 0.52, SIZE * 0.46

    for i in range(5):
        r = 150 + i * 92
        color = BLUE if i % 2 == 0 else PURPLE
        dim = tuple(round(c * 0.28) for c in color)
        start = rng.uniform(0, 360)
        draw.arc(
            [cx - r, cy - r, cx + r, cy + r],
            start=start,
            end=start + rng.uniform(120, 260),
            fill=dim,
            width=2,
        )

    for i in range(18):
        angle = math.radians(i * 20 + 7)
        r = 340 + (i % 4) * 40
        px, py = cx + math.cos(angle) * r, cy + math.sin(angle) * r
        s = 3 + (i % 3)
        draw.ellipse([px - s, py - s, px + s, py + s], fill=(60, 90, 160))

    layer = layer.filter(ImageFilter.GaussianBlur(0.8))
    return add(img, layer)


def main():
    rng = random.Random(SEED)

    img = background()
    img = add_glow(img, SIZE * 0.30, SIZE * 0.22, 480, PURPLE, 0.30)
    img = add_glow(img, SIZE * 0.78, SIZE * 0.66, 420, BLUE, 0.26)
    img = draw_rings(img, rng)
    img = draw_traces(img, rng)
    img = add_glow(img, SIZE * 0.52, SIZE * 0.46, 260, BLUE, 0.16)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "JPEG", quality=88, optimize=True, progressive=True)
    print(f"wrote {OUT} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
