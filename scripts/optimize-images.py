"""Shrinks website images in the publishing folder (dist/) before they go live.

Runs in GitHub Actions on every publish. The originals in the repository are never
changed, so Miya can keep adding full-size photos. Each image is resized to at most
MAX_WIDTH pixels wide and re-saved with web-friendly compression; if that does not make
it smaller, the original is kept.

Usage: python3 scripts/optimize-images.py dist/images
"""
import io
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


def main(folder):
    saved = 0
    count = 0
    for name in sorted(os.listdir(folder)):
        path = os.path.join(folder, name)
        if os.path.isfile(path) and name.lower().endswith((".jpg", ".jpeg", ".png")):
            try:
                saved += optimize(path)
                count += 1
            except Exception as error:  # a bad file should never stop publishing
                print(f"Skipped {name}: {error}")
    print(f"Optimized {count} images, saved {saved / 1_000_000:.1f} MB")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "dist/images")
