"""Points the published page at the smaller WebP copies made by optimize-images.py.

Runs in GitHub Actions after optimize-images.py, on the publishing folder (dist/) only.
The files in the repository are never changed. Every picture keeps its original as a
backup: browsers that cannot use a copy still show the original.

- index.html: pictures that load later (loading="lazy") get a srcset, so each screen
  downloads a copy close to the size it actually shows.
- index.html: the list of copies is added for script.js (pictures added by code).
- styles.css: background pictures get a WebP copy, with the original kept first as a backup.

Usage: python3 scripts/responsive-images.py dist
"""
import json
import os
import re
import sys

# How wide pictures show in each part of the page (measured on phone, tablet, laptop).
# "auto" lets newer browsers measure it themselves; the rest is the backup guess.
SIZES_BY_SECTION = [
    ("gallery-grid", "auto, (max-width: 700px) 46vw, 280px"),
    ("paint-party-card", "auto, (max-width: 600px) 46vw, (max-width: 1000px) 48vw, 360px"),
    ("painting-collection-card", "auto, (max-width: 600px) 92vw, 440px"),
    ("host-profile-photo", "auto, (max-width: 900px) 92vw, 440px"),
    ("contact-card", "auto, (max-width: 900px) 92vw, 560px"),
]
DEFAULT_SIZES = "auto, (max-width: 700px) 100vw, 50vw"

IMAGE_URL = re.compile(r'^/?(?:\./)?images/([^?#"\']+)(\?[^#"\']*)?$')


def split_image_url(url):
    match = IMAGE_URL.match(url or "")
    return (match.group(1), match.group(2) or "") if match else (None, "")


def srcset_for(name, query, widths):
    base = os.path.splitext(name)[0]
    return ", ".join(f"/images/{base}.w{w}.webp{query} {w}w" for w in widths)


def sizes_for(html, position):
    before = html[max(0, position - 2500):position]
    best, best_at = DEFAULT_SIZES, -1
    for section, sizes in SIZES_BY_SECTION:
        at = before.rfind(section)
        if at > best_at:
            best, best_at = sizes, at
    return best


def rewrite_html(path, variants):
    html = open(path, encoding="utf-8").read()
    eager = set()
    changed = 0

    def replace(match):
        nonlocal changed
        tag = match.group(0)
        src = re.search(r'\ssrc="([^"]*)"', tag)
        name, query = split_image_url(src.group(1) if src else "")
        if not name:
            return tag
        if 'loading="lazy"' not in tag:
            eager.add(name)  # pictures needed right away are left exactly as they are
            return tag
        if name not in variants or "srcset=" in tag:
            return tag
        changed += 1
        extra = f' srcset="{srcset_for(name, query, variants[name])}" sizes="{sizes_for(html, match.start())}"'
        return tag[:-1].rstrip("/").rstrip() + extra + ">"

    html = re.sub(r"<img\b[^>]*>", replace, html)

    marker = re.search(r'<script[^>]*\ssrc="/?script\.js', html)
    if marker:
        data = json.dumps(variants, separators=(",", ":"), sort_keys=True)
        html = html[:marker.start()] + f"<script>window.IMG_VARIANTS={data};</script>\n  " + html[marker.start():]
    else:
        print("Note: script.js tag not found; pictures added by code keep their originals")

    open(path, "w", encoding="utf-8").write(html)
    print(f"{path}: added smaller copies to {changed} pictures")
    return eager


def rewrite_css(path, variants, skip):
    css = open(path, encoding="utf-8").read()
    changed = 0
    url_pattern = re.compile(r'url\(\s*(["\']?)([^"\')]+)\1\s*\)')
    declaration = re.compile(r'(background(?:-image)?\s*:\s*)([^;{}]*url\([^;{}]*?)(;|(?=\}))')

    def swap_url(match):
        name, query = split_image_url(match.group(2))
        if not name or name not in variants or name in skip:
            return match.group(0)
        largest = max(variants[name])
        kind = "image/png" if name.lower().endswith(".png") else "image/jpeg"
        base = os.path.splitext(name)[0]
        return (f'image-set(url("images/{base}.w{largest}.webp{query}") type("image/webp"), '
                f'url("images/{name}{query}") type("{kind}"))')

    def replace(match):
        nonlocal changed
        prop, value = match.group(1), match.group(2)
        new_value = url_pattern.sub(swap_url, value)
        if new_value == value:
            return match.group(0)
        changed += 1
        # Original first as the backup; browsers that understand image-set use the second line.
        return f"{prop}{value}; {prop}{new_value};"

    css = declaration.sub(replace, css)
    open(path, "w", encoding="utf-8").write(css)
    print(f"{path}: added WebP copies to {changed} background pictures")


def main(dist):
    variants_path = os.path.join(dist, "images", "variants.json")
    if not os.path.exists(variants_path):
        print("No variants.json; nothing to do")
        return
    variants = json.load(open(variants_path))
    # Only point at copies that really exist (a missing file would show a broken picture).
    variants = {
        name: widths for name, widths in variants.items()
        if all(os.path.exists(os.path.join(dist, "images", f"{os.path.splitext(name)[0]}.w{w}.webp")) for w in widths)
    }
    eager = rewrite_html(os.path.join(dist, "index.html"), variants)
    # The top banner picture also loads early through a hidden <img>; keep both on the same file.
    rewrite_css(os.path.join(dist, "styles.css"), variants, skip=eager)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "dist")
