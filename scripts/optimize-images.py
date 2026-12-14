"""Shrinks website images in the publishing folder (dist/) before they go live.

Runs in GitHub Actions on every publish. The originals in the repository are never
changed, so Miya can keep adding full-size photos. Each image is resized to at most
MAX_WIDTH pixels wide and re-saved with web-friendly compression; if that does not make
it smaller, the original is kept.

Usage: python3 scripts/optimize-images.py dist/images
"""
import io
import json
import os
import sys

from PIL import Image, ImageOps

MAX_WIDTH = 1200          # larger than any image is shown on screen, sharp on phones
JPEG_QUALITY = 78         # visually the same for photos, much smaller files


def optimize(path):
    original_size = os.path.getsize(path)
    ext = os.path.splitext(path)[1].lower()
    with Image.open(path) as img:
        img = ImageOps.exif_transpose(img)  # keep phone photos the right way up
        if img.width > MAX_WIDTH:
            img = img.resize((MAX_WIDTH, round(img.height * MAX_WIDTH / img.width)), Image.LANCZOS)
        buffer = io.BytesIO()
        if ext in (".jpg", ".jpeg"):
            img.convert("RGB").save(buffer, "JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
        elif ext == ".png":
            img.save(buffer, "PNG", optimize=True)
        else:
            return 0
    if buffer.tell() < original_size:
        with open(path, "wb") as f:
            f.write(buffer.getvalue())
        return original_size - buffer.tell()
    return 0


VARIANT_WIDTHS = (400, 600, 800, 1200)   # smaller copies so phones and thumbnails download less
WEBP_QUALITY = 74


def variant_name(name, width):
    """photo.jpg -> photo.w600.webp"""
    return f"{os.path.splitext(name)[0]}.w{width}.webp"


def make_variants(folder, name):
    """Makes WebP copies at a few widths (never wider than the original).
    Returns the widths made, or [] if anything failed (then no copies are left behind)."""
    path = os.path.join(folder, name)
    made = []
    try:
        with Image.open(path) as img:
            img = ImageOps.exif_transpose(img)
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGBA" if "transparency" in img.info or img.mode in ("LA", "P") else "RGB")
            native = min(img.width, MAX_WIDTH)
            widths = sorted({w for w in VARIANT_WIDTHS if w < native} | {native})
            for width in widths:
                copy = img if width == img.width else img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
                copy.save(os.path.join(folder, variant_name(name, width)), "WEBP", quality=WEBP_QUALITY, method=6)
                made.append(width)
        return made
    except Exception as error:  # a bad file should never stop publishing
        for width in made:
            try:
                os.remove(os.path.join(folder, variant_name(name, width)))
            except OSError:
                pass
        print(f"No smaller copies for {name}: {error}")
        return []


def main(folder):
    saved = 0
    count = 0
    variants = {}
    for name in sorted(os.listdir(folder)):
        path = os.path.join(folder, name)
        if os.path.isfile(path) and name.lower().endswith((".jpg", ".jpeg", ".png")):
            widths = make_variants(folder, name)  # from the full-size original, before re-saving
            if widths:
                variants[name] = widths
            try:
                saved += optimize(path)
                count += 1
            except Exception as error:  # a bad file should never stop publishing
                print(f"Skipped {name}: {error}")
    # List of which images have smaller copies; used by scripts/responsive-images.py.
    with open(os.path.join(folder, "variants.json"), "w") as f:
        json.dump(variants, f, separators=(",", ":"), sort_keys=True)
    print(f"Optimized {count} images, saved {saved / 1_000_000:.1f} MB, made copies for {len(variants)}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "dist/images")
