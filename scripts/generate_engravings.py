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

import math
import os
import sys
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

UPLOAD_DIR = "/home/antigravity/upload/91241306-25f2-4080-b490-00c299804f8f"
OUT_DIR = "/home/antigravity/latheevah-shopify-theme/assets"

# Latheevah Brand Palette (RGB)
PALACE_ALABASTER = (250, 248, 243)  # #FAF8F3
OBSIDIAN_DARK = (22, 22, 26)        # #16161A
PRIMARY_INK = (26, 25, 23)          # #1A1917
WARM_CHARCOAL = (52, 49, 44)        # #34312C
GOLD_INK = (142, 112, 53)           # #8E7035 (high-contrast gold on #FAF8F3)
CHAMPAGNE_GOLD = (198, 166, 100)    # #C6A664 (luminous gold on #16161A)


def lerp_color(c1, c2, t):
    t = max(0.0, min(1.0, t))
    return (
        int(round(c1[0] + (c2[0] - c1[0]) * t)),
        int(round(c1[1] + (c2[1] - c1[1]) * t)),
        int(round(c1[2] + (c2[2] - c1[2]) * t)),
    )


def recolor_hero_engraving(src_path, out_light, out_gold):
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

            # Detect how "accent-tinted" (reddish/burgundy) vs neutral grey the original stroke is
            redness = max(0.0, (r - (g + b) * 0.5) / 65.0)
            # Also blend smoothly toward center architectural bay
            center_weight = math.exp(-(((x / w) - 0.5) / 0.24) ** 2)
            accent_t = min(1.0, max(redness, center_weight * 0.85))

            # Preserve subtle tonal depth from original luminance
            lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
            # Note: white halo pixels near alpha fade should not turn dark
            # Compute effective ink darkness where opaque
            darkness = max(0.15, min(1.0, 1.18 - lum * 0.85))
            eff_a = int(round(a * darkness))

            base_ink = lerp_color(WARM_CHARCOAL, GOLD_INK, accent_t)
            dst_l[x, y] = (base_ink[0], base_ink[1], base_ink[2], eff_a)

            dark_gold = lerp_color((150, 144, 134), CHAMPAGNE_GOLD, max(0.35, accent_t))
            dst_g[x, y] = (dark_gold[0], dark_gold[1], dark_gold[2], eff_a)

    light_im.save(out_light, "WEBP", quality=92, method=6)
    gold_im.save(out_gold, "WEBP", quality=92, method=6)
    print(f"Saved {os.path.basename(out_light)} & {os.path.basename(out_gold)}")


def recolor_footer_engraving(src_path, matte_path, out_light, out_dark, out_matte_light, out_matte_dark):
    im = Image.open(src_path).convert("RGBA")
    w, h = im.size
    src = im.load()

    light_im = Image.new("RGBA", (w, h))
    dark_im = Image.new("RGBA", (w, h))
    dst_l = light_im.load()
    dst_d = dark_im.load()

    for y in range(h):
        # Vertical gradient: slightly richer ink at base, warm antique gold toward tower crown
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

    # Process occlusion mattes for exact #FAF8F3 and #16161A background matching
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
            # Use luminance * alpha as matte opacity so silhouette edges stay clean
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
    line-engraving matching hero-engraving.webp's woodcut aesthetic.
    """
    base = Image.open(photo_path).convert("RGB")
    # Crop slightly to wide architectural salon aspect ratio (~16:8.6) focusing on paneling, chandelier & salon seating
    bw, bh = base.size
    desired_h = int(bw * 0.54)
    if bh > desired_h:
        top = int((bh - desired_h) * 0.32)
        base = base.crop((0, top, bw, top + desired_h))

    target_height = int(round(target_width * (base.height / base.width)))
    # Work at 2x supersampling for crisp anti-aliased horizontal engraving lines
    sw, sh = target_width * 2, target_height * 2
    gray = ImageOps.grayscale(base).resize((sw, sh), Image.Resampling.LANCZOS)
    gray = ImageOps.autocontrast(gray, cutoff=1)

    # Strong architectural edge emphasis (moldings, chandelier rings, marble veins, bust sculpture)
    sharp = gray.filter(ImageFilter.UnsharpMask(radius=3.2, percent=260, threshold=2))
    edges = gray.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(radius=0.9))
    sharp_px = sharp.load()
    edge_px = edges.load()

    light_hi = Image.new("RGBA", (sw, sh))
    gold_hi = Image.new("RGBA", (sw, sh))
    dl = light_hi.load()
    dg = gold_hi.load()

    # Horizontal engraving pitch in supersampled space (period = 5.0 px -> 2.5 px at 1x)
    period = 5.0
    two_pi_over_p = (2.0 * math.pi) / period

    for y in range(sh):
        ny = y / max(1, sh - 1)
        # Soft vertical fade at top 11% and bottom 12% like hero-engraving.webp
        v_fade = 1.0
        if ny < 0.11:
            v_fade = ny / 0.11
        elif ny > 0.88:
            v_fade = (1.0 - ny) / 0.12
        v_fade = max(0.0, min(1.0, v_fade)) ** 1.15

        # Cosine wave across scanlines: 1.0 at center of each engraved groove, 0.0 between grooves
        wave = 0.5 * (1.0 + math.cos(y * two_pi_over_p))

        for x in range(sw):
            nx = x / max(1, sw - 1)
            lum = sharp_px[x, y] / 255.0
            ed = min(1.0, (edge_px[x, y] / 255.0) * 1.55)

            # Ink density combines tonal darkness + architectural edge lines
            darkness = (1.0 - lum) * 0.82 + ed * 0.52
            darkness = max(0.0, min(1.0, darkness))

            # Variable line thickness: darker tones produce wider horizontal strokes; highlights vanish cleanly
            # wave > (1.0 - darkness) creates variable-duty-cycle horizontal engraving lines!
            threshold = 1.0 - (darkness * 0.94)
            margin = wave - threshold

            if margin <= 0.0 or v_fade <= 0.005:
                dl[x, y] = (0, 0, 0, 0)
                dg[x, y] = (0, 0, 0, 0)
                continue

            # Smooth anti-aliased edge on each horizontal stroke
            stroke_alpha = min(1.0, margin / 0.22) * min(1.0, 0.35 + darkness * 0.85) * v_fade
            a = int(round(max(0.0, min(1.0, stroke_alpha)) * 255))

            # Center focal highlight in Warm Champagne Gold, outer molding wings in Charcoal Ink
            center_gold = math.exp(-((nx - 0.5) / 0.28) ** 2)
            c_l = lerp_color(WARM_CHARCOAL, GOLD_INK, center_gold * 0.88)
            c_g = lerp_color((158, 148, 132), CHAMPAGNE_GOLD, 0.4 + 0.6 * center_gold)

            dl[x, y] = (c_l[0], c_l[1], c_l[2], a)
            dg[x, y] = (c_g[0], c_g[1], c_g[2], a)

    # Downsample 2x -> 1x with LANCZOS for silky intaglio print fidelity
    light_out = light_hi.resize((target_width, target_height), Image.Resampling.LANCZOS)
    gold_out = gold_hi.resize((target_width, target_height), Image.Resampling.LANCZOS)

    light_out.save(out_light, "WEBP", quality=92, method=6)
    gold_out.save(out_gold, "WEBP", quality=92, method=6)
    print(f"Generated custom salon intaglio engravings: {os.path.basename(out_light)} & {os.path.basename(out_gold)}")


if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    src_dir = sys.argv[1] if len(sys.argv) > 1 else UPLOAD_DIR

    recolor_hero_engraving(
        os.path.join(src_dir, "hero-engraving.webp"),
        os.path.join(OUT_DIR, "lth-hero-engraving.webp"),
        os.path.join(OUT_DIR, "lth-hero-engraving-gold.webp"),
    )
    recolor_footer_engraving(
        os.path.join(src_dir, "footer-engraving.webp"),
        os.path.join(src_dir, "footer-engraving-matte.webp"),
        os.path.join(OUT_DIR, "lth-footer-engraving.webp"),
        os.path.join(OUT_DIR, "lth-footer-engraving-dark.webp"),
        os.path.join(OUT_DIR, "lth-footer-engraving-matte.webp"),
        os.path.join(OUT_DIR, "lth-footer-engraving-matte-dark.webp"),
    )
    generate_intaglio_from_photo(
        os.path.join(src_dir, "interior-salon.jpg"),
        os.path.join(OUT_DIR, "lth-salon-engraving.webp"),
        os.path.join(OUT_DIR, "lth-salon-engraving-gold.webp"),
    )
