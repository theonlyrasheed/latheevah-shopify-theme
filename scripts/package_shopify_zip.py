#!/usr/bin/env python3
"""
Packages the pure Shopify Online Store 2.0 folders into a drag-and-drop
Shopify Admin theme archive: dist/latheevah-shopify-os2-theme.zip
"""
import os
import zipfile

ROOT = "/home/antigravity/latheevah-shopify-theme"
SHOPIFY_DIRS = ["assets", "config", "layout", "locales", "sections", "snippets", "templates"]
OUT_ZIP = os.path.join(ROOT, "dist", "latheevah-shopify-os2-theme.zip")


def build_zip():
    os.makedirs(os.path.dirname(OUT_ZIP), exist_ok=True)
    count = 0
    with zipfile.ZipFile(OUT_ZIP, "w", zipfile.ZIP_DEFLATED) as zf:
        for d in SHOPIFY_DIRS:
            dir_path = os.path.join(ROOT, d)
            for dirpath, _, filenames in os.walk(dir_path):
                for fn in sorted(filenames):
                    full = os.path.join(dirpath, fn)
                    rel = os.path.relpath(full, ROOT)
                    zf.write(full, rel)
                    count += 1
    size_mb = os.path.getsize(OUT_ZIP) / (1024 * 1024)
    print(f"Packaged {count} Shopify OS 2.0 files -> {OUT_ZIP} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    build_zip()
