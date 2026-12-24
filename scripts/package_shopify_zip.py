#!/usr/bin/env python3
"""
Packages the pure Shopify Online Store 2.0 folders into a drag-and-drop
Shopify Admin theme archive: dist/latheevah-shopify-os2-theme.zip
"""
import os
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parent.parent
SHOPIFY_DIRS = ["assets", "config", "layout", "locales", "sections", "snippets", "templates"]
OUT_ZIP = ROOT / "dist" / "latheevah-shopify-os2-theme.zip"
SKIP_FILENAMES = {".DS_Store"}


def build_zip():
    OUT_ZIP.parent.mkdir(parents=True, exist_ok=True)
    count = 0
    with zipfile.ZipFile(OUT_ZIP, "w", zipfile.ZIP_DEFLATED) as zf:
        for d in SHOPIFY_DIRS:
            dir_path = ROOT / d
            if not dir_path.is_dir():
                continue
            for dirpath, _, filenames in os.walk(dir_path):
                for fn in sorted(filenames):
                    if fn in SKIP_FILENAMES or fn.endswith(".DS_Store"):
                        continue
                    full = Path(dirpath) / fn
                    rel = full.relative_to(ROOT).as_posix()
                    zf.write(full, rel)
                    count += 1
    size_mb = OUT_ZIP.stat().st_size / (1024 * 1024)
    print(f"Packaged {count} Shopify OS 2.0 files -> {OUT_ZIP} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    build_zip()
