"""Generate a brand-consistent OpenGraph image (1200x630) with Pillow."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "public" / "og-image.jpg"

WIDTH, HEIGHT = 1200, 630
FONT_BOLD = "C:/Windows/Fonts/seguisb.ttf"
FONT_REGULAR = "C:/Windows/Fonts/segoeui.ttf"


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default(size)


def main() -> None:
    top = (10, 15, 27)
    bottom = (7, 10, 18)
    strip = Image.new("RGB", (1, HEIGHT))
    strip.putdata(
        [
            tuple(
                round(top[channel] + (bottom[channel] - top[channel]) * y / HEIGHT)
                for channel in range(3)
            )
            for y in range(HEIGHT)
        ]
    )
    image = strip.resize((WIDTH, HEIGHT))

    glow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(glow)
    draw.ellipse((-180, -260, 680, 420), fill=(91, 140, 255, 78))
    draw.ellipse((720, 180, 1420, 800), fill=(147, 102, 255, 70))
    draw.ellipse((380, 430, 860, 900), fill=(85, 214, 255, 34))
    glow = glow.filter(ImageFilter.GaussianBlur(95))
    image = Image.alpha_composite(image.convert("RGBA"), glow)

    overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    lines = ImageDraw.Draw(overlay)
    for x in range(0, WIDTH, 60):
        lines.line((x, 0, x, HEIGHT), fill=(140, 180, 255, 9))
    for y in range(0, HEIGHT, 60):
        lines.line((0, y, WIDTH, y), fill=(140, 180, 255, 9))
    image = Image.alpha_composite(image, overlay)

    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, WIDTH, 7), fill=(85, 214, 255, 255))

    title_font = load_font(FONT_BOLD, 88)
    subtitle_font = load_font(FONT_REGULAR, 32)
    eyebrow_font = load_font(FONT_BOLD, 18)
    chip_font = load_font(FONT_BOLD, 18)

    draw.text((88, 118), "MUHAMMAD FAHAD", font=title_font, fill=(244, 247, 255, 255))
    draw.text(
        (92, 226),
        "AI/ML Engineer  ·  Full-Stack AI Developer",
        font=subtitle_font,
        fill=(155, 168, 191, 255),
    )

    eyebrow = "MICROSOFT AZURE AI FUNDAMENTALS  ·  HUAWEI HCIA-AI"
    draw.text((92, 300), eyebrow, font=eyebrow_font, fill=(85, 214, 255, 255))

    chips = ["AI AGENTS", "RAG", "FASTAPI", "REACT", "PYTHON"]
    x = 92
    for chip in chips:
        width = draw.textlength(chip, font=chip_font) + 38
        draw.rounded_rectangle(
            (x, 372, x + width, 416),
            radius=22,
            fill=(19, 27, 42, 235),
            outline=(91, 140, 255, 110),
            width=1,
        )
        draw.text((x + 19, 384), chip, font=chip_font, fill=(244, 247, 255, 255))
        x += width + 12

    draw.text(
        (92, 520),
        "Portfolio · Case studies · Open-source repositories",
        font=subtitle_font,
        fill=(155, 168, 191, 255),
    )

    image.convert("RGB").save(OUTPUT, quality=90, optimize=True)
    print(f"Saved {OUTPUT.relative_to(ROOT)} ({WIDTH}x{HEIGHT})")


if __name__ == "__main__":
    main()
