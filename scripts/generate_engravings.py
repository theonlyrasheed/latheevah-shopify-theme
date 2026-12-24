#!/usr/bin/env python3
"""
Latheevah Architectural Engraving Processor & Intaglio Generator
----------------------------------------------------------------
1. Recolors attached RGBA line-engravings (hero-engraving.webp, footer-engraving.webp)
   from reference burgundy/grey into Latheevah's exact Champagne Gold (#C6A664 / #8E7035)
   and Primary Ink (#1A1917 / #2C2A26) while preserving 100% of sub-pixel alpha detail.
2. Generates both Light (#FAF8F3) and Obsidian Dark (#16161A) occlusion mattes for the
   3-layer monumental wordmark + cable-stayed bridge depth composition.
3. Converts interior-salon.jpg (or any studio photograph) into a horizontal intaglio
   line-engraving with variable stroke weight, edge crispness, and feathered vertical fade.
"""

import argparse
import math
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets"

# Latheevah Brand Palette (RGB)
PALACE_ALABASTER = (250, 248, 243)  # #FAF8F3
OBSIDIAN_DARK = (22, 22, 26)        # #16161A
PRIMARY_INK = (26, 25, 23)          # #1A1917
WARM_CHARCOAL = (52, 49, 44)        # #34312C
GOLD_INK = (142, 112, 53)           # #8E7035 (high-contrast gold on #FAF8F3)
CHAMPAGNE_GOLD = (198, 166, 100)    # #C6A664 (luminous gold on #16161A)


def _require_pillow():
    try:
        from PIL import Image, ImageFilter, ImageOps
        return Image, ImageFilter, ImageOps
    except ImportError as exc:
        sys.exit(f"Pillow is required to process engravings (pip install pillow): {exc}")


def lerp_color(c1, c2, t):
    t = max(0.0, min(1.0, t))
    return (
        int(round(c1[0] + (c2[0] - c1[0]) * t)),
        int(round(c1[1] + (c2[1] - c1[1]) * t)),
        int(round(c1[2] + (c2[2] - c1[2]) * t)),
    )


def recolor_hero_engraving(src_path, out_light, out_gold):
    Image, _, _ = _require_pillow()
    im = Image.open(src_path).convert("RGBA")
    w, h = im.size
    src = im.load()

    light_im = Image.new("RGBA", (w, h))
    gold_im = Image.new("RGBA", (w, h))
    dst_l = light_im.load()
    dst_g = gold_im.load()

    for y in range(h):
        for x in range(w):
            r, g, b, a = src[x, y]
            if a == 0:
                dst_l[x, y] = (0, 0, 0, 0)
                dst_g[x, y] = (0, 0, 0, 0)
                continue

            redness = max(0.0, (r - (g + b) * 0.5) / 65.0)
            center_weight = math.exp(-(((x / w) - 0.5) / 0.24) ** 2)
            accent_t = min(1.0, max(redness, center_weight * 0.85))

            lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
            darkness = max(0.15, min(1.0, 1.18 - lum * 0.85))
            eff_a = int(round(a * darkness))

            base_ink = lerp_color(WARM_CHARCOAL, GOLD_INK, accent_t)
            dst_l[x, y] = (base_ink[0], base_ink[1], base_ink[2], eff_a)

            dark_gold = lerp_color((150, 144, 134), CHAMPAGNE_GOLD, max(0.35, accent_t))
            dst_g[x, y] = (dark_gold[0], dark_gold[1], dark_gold[2], eff_a)

    light_im.save(out_light, "WEBP", quality=92, method=6)
    gold_im.save(out_gold, "WEBP", quality=92, method=6)
    print(f"Saved {Path(out_light).name} & {Path(out_gold).name}")


def recolor_footer_engraving(src_path, matte_path, out_light, out_dark, out_matte_light, out_matte_dark):
    Image, _, _ = _require_pillow()
    im = Image.open(src_path).convert("RGBA")
    w, h = im.size
    src = im.load()

    light_im = Image.new("RGBA", (w, h))
    dark_im = Image.new("RGBA", (w, h))
    dst_l = light_im.load()
    dst_d = dark_im.load()

    for y in range(h):
        vy = 1.0 - (y / max(1, h - 1))
        for x in range(w):
            r, g, b, a = src[x, y]
            if a == 0:
                dst_l[x, y] = (0, 0, 0, 0)
                dst_d[x, y] = (0, 0, 0, 0)
                continue

            c_light = lerp_color(PRIMARY_INK, GOLD_INK, 0.45 + 0.45 * vy)
            c_dark = lerp_color((168, 142, 88), CHAMPAGNE_GOLD, 0.35 + 0.65 * vy)
            dst_l[x, y] = (c_light[0], c_light[1], c_light[2], a)
            dst_d[x, y] = (c_dark[0], c_dark[1], c_dark[2], a)

    light_im.save(out_light, "WEBP", quality=92, method=6)
    dark_im.save(out_dark, "WEBP", quality=92, method=6)

    matte = Image.open(matte_path).convert("RGBA")
    mw, mh = matte.size
    msrc = matte.load()
    m_light = Image.new("RGBA", (mw, mh))
    m_dark = Image.new("RGBA", (mw, mh))
    ml = m_light.load()
    md = m_dark.load()

    for y in range(mh):
        for x in range(mw):
            r, g, b, a = msrc[x, y]
            lum = (r + g + b) / (3.0 * 255.0)
            ma = int(round(a * lum))
            if ma < 8:
                ml[x, y] = (0, 0, 0, 0)
                md[x, y] = (0, 0, 0, 0)
            else:
                ml[x, y] = (PALACE_ALABASTER[0], PALACE_ALABASTER[1], PALACE_ALABASTER[2], ma)
                md[x, y] = (OBSIDIAN_DARK[0], OBSIDIAN_DARK[1], OBSIDIAN_DARK[2], ma)

    m_light.save(out_matte_light, "WEBP", quality=92, method=6)
    m_dark.save(out_matte_dark, "WEBP", quality=92, method=6)
    print("Saved footer engravings and light/dark occlusion mattes")


def generate_intaglio_from_photo(photo_path, out_light, out_gold, target_width=1280):
    """
    Converts an architectural salon photograph into a fine horizontal intaglio
    line-engraving matching the Latheevah woodcut aesthetic.
    """
    Image, ImageFilter, ImageOps = _require_pillow()
    base = Image.open(photo_path).convert("RGB")
    bw, bh = base.size
    desired_h = int(bw * 0.54)
    if bh > desired_h:
        top = int((bh - desired_h) * 0.32)
        base = base.crop((0, top, bw, top + desired_h))

    target_height = int(round(target_width * (base.height / base.width)))
    sw, sh = target_width * 2, target_height * 2
    gray = ImageOps.grayscale(base).resize((sw, sh), Image.Resampling.LANCZOS)
    gray = ImageOps.autocontrast(gray, cutoff=1)

    sharp = gray.filter(ImageFilter.UnsharpMask(radius=3.2, percent=260, threshold=2))
    edges = gray.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(radius=0.9))
    sharp_px = sharp.load()
    edge_px = edges.load()

    light_hi = Image.new("RGBA", (sw, sh))
    gold_hi = Image.new("RGBA", (sw, sh))
    dl = light_hi.load()
    dg = gold_hi.load()

    period = 5.0
    two_pi_over_p = (2.0 * math.pi) / period

    for y in range(sh):
        ny = y / max(1, sh - 1)
        v_fade = 1.0
        if ny < 0.11:
            v_fade = ny / 0.11
        elif ny > 0.88:
            v_fade = (1.0 - ny) / 0.12
        v_fade = max(0.0, min(1.0, v_fade)) ** 1.15

        wave = 0.5 * (1.0 + math.cos(y * two_pi_over_p))

        for x in range(sw):
            nx = x / max(1, sw - 1)
            lum = sharp_px[x, y] / 255.0
            ed = min(1.0, (edge_px[x, y] / 255.0) * 1.55)

            darkness = (1.0 - lum) * 0.82 + ed * 0.52
            darkness = max(0.0, min(1.0, darkness))

            threshold = 1.0 - (darkness * 0.94)
            margin = wave - threshold

            if margin <= 0.0 or v_fade <= 0.005:
                dl[x, y] = (0, 0, 0, 0)
                dg[x, y] = (0, 0, 0, 0)
                continue

            stroke_alpha = min(1.0, margin / 0.22) * min(1.0, 0.35 + darkness * 0.85) * v_fade
            a = int(round(max(0.0, min(1.0, stroke_alpha)) * 255))

            center_gold = math.exp(-((nx - 0.5) / 0.28) ** 2)
            c_l = lerp_color(WARM_CHARCOAL, GOLD_INK, center_gold * 0.88)
            c_g = lerp_color((158, 148, 132), CHAMPAGNE_GOLD, 0.4 + 0.6 * center_gold)

            dl[x, y] = (c_l[0], c_l[1], c_l[2], a)
            dg[x, y] = (c_g[0], c_g[1], c_g[2], a)

    light_out = light_hi.resize((target_width, target_height), Image.Resampling.LANCZOS)
    gold_out = gold_hi.resize((target_width, target_height), Image.Resampling.LANCZOS)

    if out_light is not None:
        light_out.save(out_light, "WEBP", quality=92, method=6)
    if out_gold is not None:
        gold_out.save(out_gold, "WEBP", quality=92, method=6)
    saved = [Path(p).name for p in (out_light, out_gold) if p is not None]
    print(f"Generated custom salon intaglio engravings: {', '.join(saved)}")


def parse_args(argv=None):
    parser = argparse.ArgumentParser(
        description="Generate Latheevah architectural intaglio engravings into the theme assets folder."
    )
    parser.add_argument(
        "--src-dir",
        type=Path,
        default=None,
        help="Directory containing source artwork (hero-engraving.webp, footer-engraving.webp, footer-engraving-matte.webp, interior-salon.jpg).",
    )
    parser.add_argument(
        "--photo",
        type=Path,
        default=None,
        help="Path to a studio photograph to convert into a horizontal intaglio WebP (defaults to assets/lth-interior-salon.jpg if neither --src-dir nor --photo is passed).",
    )
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=OUT_DIR,
        help=f"Output directory for generated WebP files (default: {OUT_DIR}).",
    )
    return parser.parse_args(argv)


def main(argv=None):
    args = parse_args(argv)
    out_dir = args.out_dir.resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    ran = False

    if args.src_dir is not None:
        src_dir = args.src_dir.resolve()
        hero_src = src_dir / "hero-engraving.webp"
        if hero_src.is_file():
            recolor_hero_engraving(
                hero_src,
                out_dir / "lth-hero-engraving.webp",
                out_dir / "lth-hero-engraving-gold.webp",
            )
            ran = True

        footer_src = src_dir / "footer-engraving.webp"
        footer_matte = src_dir / "footer-engraving-matte.webp"
        if footer_src.is_file() and footer_matte.is_file():
            recolor_footer_engraving(
                footer_src,
                footer_matte,
                out_dir / "lth-footer-engraving.webp",
                out_dir / "lth-footer-engraving-dark.webp",
                out_dir / "lth-footer-engraving-matte.webp",
                out_dir / "lth-footer-engraving-matte-dark.webp",
            )
            ran = True

        salon_src = src_dir / "interior-salon.jpg"
        if salon_src.is_file():
            generate_intaglio_from_photo(
                salon_src,
                out_dir / "lth-salon-engraving.webp",
                out_dir / "lth-salon-engraving-gold.webp",
            )
            ran = True

    photo_path = args.photo
    if photo_path is None and args.src_dir is None:
        default_photo = ROOT / "assets" / "lth-interior-salon.jpg"
        if default_photo.is_file():
            photo_path = default_photo

    if photo_path is not None:
        photo_path = photo_path.resolve()
        if not photo_path.is_file():
            sys.exit(f"Photo not found: {photo_path}")
        generate_intaglio_from_photo(
            photo_path,
            None,
            out_dir / "lth-salon-engraving-gold.webp",
        )
        ran = True

    if not ran:
        sys.exit("No source files found. Pass --photo <path> or --src-dir <dir>.")


if __name__ == "__main__":
    main()
