"""Remove the solid white studio background from the portrait.

Uses Pillow only (no large ML model download needed): it flood-fills near-white
pixels connected to the image border, then feathers the remaining anti-aliased
edge so the subject blends cleanly into the dark portfolio hero.

Usage:
    python scripts/remove_white_bg.py
"""

from __future__ import annotations

from collections import deque
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public" / "fahad-portrait.jpg"
OUTPUT = ROOT / "public" / "profile-transparent.png"


def is_near_white(pixel: tuple[int, int, int], low: int, spread: int) -> bool:
    r, g, b = pixel
    return min(r, g, b) >= low and max(r, g, b) - min(r, g, b) <= spread


def build_alpha(image: Image.Image) -> Image.Image:
    width, height = image.size
    pixels = image.load()

    # Candidate background: bright, low-saturation pixels (JPEG-tolerant).
    candidates = {
        (x, y)
        for y in range(height)
        for x in range(width)
        if is_near_white(pixels[x, y], low=232, spread=20)
    }

    # Keep only white regions connected to the outer border. This protects
    # bright details inside the subject (eyes, shirt highlights, etc.).
    queue: deque[tuple[int, int]] = deque()
    for x in range(width):
        for y in (0, height - 1):
            if (x, y) in candidates:
                queue.append((x, y))
    for y in range(height):
        for x in (0, width - 1):
            if (x, y) in candidates:
                queue.append((x, y))

    background: set[tuple[int, int]] = set()
    while queue:
        point = queue.popleft()
        if point in background:
            continue
        background.add(point)
        x, y = point
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < width and 0 <= ny < height and (nx, ny) in candidates:
                queue.append((nx, ny))

    alpha = Image.new("L", (width, height), 255)
    alpha_pixels = alpha.load()

    for y in range(height):
        for x in range(width):
            if (x, y) in background:
                alpha_pixels[x, y] = 0
                continue

            r, g, b = pixels[x, y]
            lowest = min(r, g, b)
            saturation = max(r, g, b) - lowest

            # Feather anti-aliased halo left by the white backdrop.
            if saturation <= 26 and lowest >= 216:
                opaque = int(255 * min(1.0, max(0.0, (248 - lowest) / 22)))
                alpha_pixels[x, y] = min(alpha_pixels[x, y], opaque)

    # A very small blur removes stair-stepping without washing out detail.
    return alpha.filter(ImageFilter.GaussianBlur(radius=0.55))


def main() -> None:
    source = Image.open(SOURCE).convert("RGB")
    rgba = source.convert("RGBA")
    rgba.putalpha(build_alpha(source))
    rgba.save(OUTPUT, optimize=True)

    alpha = rgba.getchannel("A")
    histogram = alpha.histogram()
    total = source.width * source.height
    print(f"Saved {OUTPUT.relative_to(ROOT)} ({source.width}x{source.height})")
    print(f"  fully transparent: {histogram[0]} px ({histogram[0] / total:.1%})")
    print(f"  fully opaque:      {histogram[255]} px ({histogram[255] / total:.1%})")
    print(f"  corner alpha:      {alpha.getpixel((0, 0))}")
    print(f"  face alpha:        {alpha.getpixel((source.width // 2, source.height // 2))}")
    print(f"  shirt alpha:       {alpha.getpixel((source.width // 2, source.height - 20))}")


if __name__ == "__main__":
    main()
