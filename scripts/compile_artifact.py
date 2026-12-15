#!/usr/bin/env python3
"""
Compiles preview/index.html + modular Shopify assets/ (CSS, JS, WebP engravings & studio photos)
into a 100% self-contained, CSP-safe standalone HTML artifact so it renders instantaneously
in the Antigravity Artifact Preview pane without requiring localhost or external CDNs.
"""

import base64
import io
import json
import os
import re
from PIL import Image

THEME_ROOT = "/home/antigravity/latheevah-shopify-theme"
ASSETS_DIR = os.path.join(THEME_ROOT, "assets")
PREVIEW_HTML = os.path.join(THEME_ROOT, "preview", "index.html")
ARTIFACT_HTML = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/0a8996f5-a4fc-4fdf-bc0d-297a73e41876/latheevah_storefront_preview.html"

# Optimize resolutions for crisp, fast-loading self-contained artifact bundle
ASSET_SPECS = {
    "lth-atelier-workroom.webp": (760, "RGB", 66),
    "lth-atelier-wide.webp": (1200, "RGB", 62),
    "lth-hero-engraving.webp": (960, "RGBA", 72),
    "lth-hero-engraving-gold.webp": (900, "RGBA", 68),
    "lth-salon-engraving.webp": (960, "RGBA", 72),
    "lth-salon-engraving-gold.webp": (900, "RGBA", 68),
    "lth-footer-engraving-dark.webp": (960, "RGBA", 74),
    "lth-hero-campaign.webp": (1080, "RGB", 74),
    "lth-editorial-confidence.webp": (760, "RGB", 74),
    "lth-interior-salon.jpg": (760, "RGB", 74),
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
    im = Image.open(path).convert(mode)
    if im.width > max_w:
        h = int(round(im.height * (max_w / im.width)))
        im = im.resize((max_w, h), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=quality)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/webp;base64,{b64}"


def build():
    inline_assets = {}
    for fname, (max_w, mode, q) in ASSET_SPECS.items():
        fpath = os.path.join(ASSETS_DIR, fname)
        assert os.path.exists(fpath), f"Missing asset: {fpath}"
        inline_assets[fname] = encode_webp_data_uri(fpath, max_w, mode, q)

    css_bundle = "\n".join(
        open(os.path.join(ASSETS_DIR, c), encoding="utf-8").read()
        for c in ["lth-tokens.css", "lth-base.css", "lth-sections.css"]
    )
    js_bundle = "\n;\n".join(
        open(os.path.join(ASSETS_DIR, j), encoding="utf-8").read()
        for j in ["gsap.min.js", "ScrollTrigger.min.js", "lth-storefront.js"]
    )
    html = open(PREVIEW_HTML, encoding="utf-8").read()

    # Keep Google Fonts for GitHub Pages (docs/index.html), strip only CDN GSAP if any
    html = re.sub(r'<script[^>]+cdnjs\.cloudflare\.com[^>]*></script>\s*', '', html)
    html = re.sub(r'<script src="\.\./assets/(?:gsap|ScrollTrigger|lenis)\.min\.js" defer></script>\s*', '', html)

    # Replace external CSS links with inline <style>
    html = re.sub(r'<link rel="stylesheet" href="\.\./assets/lth-[^"]+" />\s*', '', html)
    style_block = f"<style>\n{css_bundle}\n</style>\n</head>"
    html = html.replace("</head>", style_block, 1)

    # Replace direct ../assets/<file> img srcs with 1px transparent GIF (hydrated synchronously from __LTH_INLINE_ASSETS__)
    pixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
    for fname in inline_assets:
        html = html.replace(f'../assets/{fname}', pixel)

    import base64 as _b
    for _n in ('lth-logo-white.svg','lth-logo-black.svg'):
        _d=base64.b64encode(open(os.path.join(ASSETS_DIR,_n),'rb').read()).decode() if 'base64' in globals() else _b.b64encode(open(os.path.join(ASSETS_DIR,_n),'rb').read()).decode()
        html=html.replace('../assets/'+_n,'data:image/svg+xml;base64,'+_d)

    # Replace external script tag with inline asset map + synchronous hydration + bundled JS
    html = re.sub(
        r"<script>\s*window\.LTH_ASSET_BASE = '\.\./assets/';\s*</script>\s*<script src=\"\.\./assets/lth-storefront\.js\" defer></script>",
        "",
        html,
    )
    assets_json = json.dumps(inline_assets)
    sync_hydrate = "document.querySelectorAll('img[data-asset]').forEach(function(i){var u=window.__LTH_INLINE_ASSETS__[i.dataset.asset];if(u)i.src=u;});document.querySelectorAll('video[data-poster-asset]').forEach(function(v){var u=window.__LTH_INLINE_ASSETS__[v.dataset.posterAsset];if(u)v.poster=u;});"
    script_block = f"<script>\nwindow.__LTH_INLINE_ASSETS__ = {assets_json};\n{sync_hydrate}\n{js_bundle}\n</script>\n</body>"
    html = html.replace("</body>", script_block, 1)

    # Standalone artifact uses poster fallback for video tags if MP4 is external; GitHub Pages docs/ serves real MP4s
    with open(ARTIFACT_HTML, "w", encoding="utf-8") as f:
        f.write(html)

    import shutil
    docs = os.path.join(os.path.dirname(ASSETS_DIR), "docs")
    docs_assets = os.path.join(docs, "assets")
    os.makedirs(docs_assets, exist_ok=True)
    docs_html = html
    for mp4 in ("lth-hero-demo.mp4", "lth-atelier-demo.mp4"):
        src_mp4 = os.path.join(ASSETS_DIR, mp4)
        if os.path.exists(src_mp4):
            shutil.copyfile(src_mp4, os.path.join(docs_assets, mp4))
            docs_html = docs_html.replace(f"../assets/{mp4}", f"assets/{mp4}")
    with open(os.path.join(docs, "index.html"), "w", encoding="utf-8") as f:
        f.write(docs_html)

    size_mb = os.path.getsize(ARTIFACT_HTML) / (1024 * 1024)
    print(f"Compiled self-contained artifact -> {ARTIFACT_HTML} ({size_mb:.2f} MB) + docs/ with MP4 assets")


if __name__ == "__main__":
    build()
