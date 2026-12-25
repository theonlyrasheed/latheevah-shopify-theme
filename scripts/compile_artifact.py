#!/usr/bin/env python3
"""
Compiles preview/index.html + modular Shopify assets/ (CSS, JS, WebP engravings & studio photos)
into a self-contained static HTML bundle in docs/index.html (and optional --out path).
"""

import argparse
import base64
import io
import json
from pathlib import Path
import re
import shutil

try:
    from PIL import Image
except ImportError:
    Image = None

THEME_ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = THEME_ROOT / "assets"
PREVIEW_DIR = THEME_ROOT / "preview"
PREVIEW_HTML = PREVIEW_DIR / "index.html"
DOCS_DIR = THEME_ROOT / "docs"

CSS_FILES = [
    "lth-tokens.css",
    "lth-base.css",
    "lth-chrome.css",
    "lth-home.css",
    "lth-commerce.css",
    "lth-editorial.css",
    "lth-atelier.css",
    "lth-overlays.css",
]

JS_FILES = [
    ("assets", "gsap.min.js"),
    ("assets", "ScrollTrigger.min.js"),
    ("assets", "lth-nav.js"),
    ("assets", "lth-motion.js"),
    ("assets", "lth-pdp.js"),
    ("assets", "lth-overlays.js"),
    ("preview", "preview-app.js"),
]

# Optimize resolutions for crisp, fast-loading self-contained bundle
ASSET_SPECS = {
    "lth-atelier-workroom.webp": (760, "RGB", 66),
    "lth-atelier-wide.webp": (1200, "RGB", 62),
    "lth-salon-engraving-gold.webp": (900, "RGBA", 68),
    "lth-hero-campaign.webp": (1080, "RGB", 74),
    "lth-editorial-confidence.webp": (760, "RGB", 74),
    "lth-interior-salon.jpg": (760, "RGB", 74),
    "tobunlateefat.jpeg": (760, "RGB", 78),
    "lth-prod-abaya-manaal.webp": (520, "RGB", 74),
    "lth-prod-abaya-fatimah.webp": (520, "RGB", 74),
    "lth-prod-hijab-zaytoon.webp": (520, "RGB", 74),
    "lth-prod-trouser-crimson.webp": (520, "RGB", 74),
    "lth-prod-trouser-navy.webp": (520, "RGB", 74),
    "lth-prod-trouser-palazzo.webp": (520, "RGB", 74),
    "lth-prod-blazer-ponte.webp": (520, "RGB", 74),
    "lth-prod-pins-cloud.webp": (520, "RGB", 74),
    "lth-prod-clips-sovereign.webp": (520, "RGB", 74),
    "lth-prod-pins-lumiere.webp": (520, "RGB", 74),
}


def encode_webp_data_uri(path, max_w, mode, quality):
    if Image is None:
        raw = Path(path).read_bytes()
        mime = "image/jpeg" if str(path).lower().endswith((".jpg", ".jpeg")) else "image/webp"
        return f"data:{mime};base64,{base64.b64encode(raw).decode('ascii')}"
    im = Image.open(path).convert(mode)
    if im.width > max_w:
        h = int(round(im.height * (max_w / im.width)))
        im = im.resize((max_w, h), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=quality)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/webp;base64,{b64}"


def build(extra_out=None):
    inline_assets = {}
    for fname, (max_w, mode, q) in ASSET_SPECS.items():
        fpath = ASSETS_DIR / fname
        assert fpath.exists(), f"Missing asset: {fpath}"
        inline_assets[fname] = encode_webp_data_uri(fpath, max_w, mode, q)

    css_bundle = "\n".join(
        (ASSETS_DIR / c).read_text(encoding="utf-8")
        for c in CSS_FILES
    )
    js_bundle = "\n;\n".join(
        (THEME_ROOT / folder / name).read_text(encoding="utf-8")
        for folder, name in JS_FILES
    )
    html = PREVIEW_HTML.read_text(encoding="utf-8")

    html = re.sub(r'<script[^>]+cdnjs\.cloudflare\.com[^>]*></script>\s*', '', html)
    html = re.sub(r'<script src="\.\./assets/[^"]+" defer></script>\s*', '', html)
    html = re.sub(r'<script src="\./preview-app\.js" defer></script>\s*', '', html)

    html = re.sub(r'<link rel="stylesheet" href="\.\./assets/lth-[^"]+" />\s*', '', html)
    style_block = f"<style>\n{css_bundle}\n</style>\n</head>"
    html = html.replace("</head>", style_block, 1)

    pixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
    for fname in inline_assets:
        html = html.replace(f'../assets/{fname}', pixel)

    for svg_name in ("lth-logo-white.svg", "lth-logo-black.svg"):
        svg_b64 = base64.b64encode((ASSETS_DIR / svg_name).read_bytes()).decode("ascii")
        html = html.replace(f"../assets/{svg_name}", f"data:image/svg+xml;base64,{svg_b64}")

    html = re.sub(
        r"<script>\s*window\.LTH_ASSET_BASE = '\.\./assets/';\s*</script>",
        "",
        html,
    )
    assets_json = json.dumps(inline_assets)
    sync_hydrate = (
        "document.querySelectorAll('img[data-asset]').forEach(function(i){"
        "var u=window.__LTH_INLINE_ASSETS__[i.dataset.asset];if(u)i.src=u;});"
        "document.querySelectorAll('video[data-poster-asset]').forEach(function(v){"
        "var u=window.__LTH_INLINE_ASSETS__[v.dataset.posterAsset];if(u)v.poster=u;});"
    )
    script_block = f"<script>\nwindow.__LTH_INLINE_ASSETS__ = {assets_json};\n{sync_hydrate}\n{js_bundle}\n</script>\n</body>"
    html = html.replace("</body>", script_block, 1)

    if extra_out is not None:
        extra_path = Path(extra_out).resolve()
        extra_path.parent.mkdir(parents=True, exist_ok=True)
        extra_path.write_text(html, encoding="utf-8")

    docs_assets = DOCS_DIR / "assets"
    docs_assets.mkdir(parents=True, exist_ok=True)
    docs_html = html
    for mp4 in ("lth-hero-demo.mp4", "lth-atelier-demo.mp4"):
        src_mp4 = ASSETS_DIR / mp4
        if src_mp4.exists():
            shutil.copyfile(src_mp4, docs_assets / mp4)
            docs_html = docs_html.replace(f"../assets/{mp4}", f"assets/{mp4}")
    docs_out = DOCS_DIR / "index.html"
    docs_out.write_text(docs_html, encoding="utf-8")

    size_mb = docs_out.stat().st_size / (1024 * 1024)
    print(f"Compiled self-contained preview -> {docs_out} ({size_mb:.2f} MB)")


def main():
    parser = argparse.ArgumentParser(description="Compile self-contained preview bundle.")
    parser.add_argument("--out", type=Path, default=None, help="Optional extra HTML output path.")
    args = parser.parse_args()
    build(extra_out=args.out)


if __name__ == "__main__":
    main()
