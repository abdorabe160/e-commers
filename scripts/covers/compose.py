"""Compose a 5:2 project cover: a desktop browser window plus a phone, on a soft
background tinted from the site's own colours.

python3 scripts/covers/compose.py <shots_dir> <out_dir> name=domain[=right] ...
Expects <shots_dir>/<name>-desktop.png and (optionally) <name>-mobile.png,
writes <out_dir>/<name>.webp at 2000x800.
"""
import colorsys
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

S = 2  # draw at 2x, downsample for smooth edges
W, H = 2000 * S, 800 * S
FONT = "/usr/share/fonts/truetype/inter-zorin-os/Inter-Medium.ttf"


def rounded_mask(size, r):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), r, fill=255)
    return m


def shadow(canvas, box, r, blur, offset, alpha):
    x0, y0, x1, y1 = box
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(layer).rounded_rectangle((x0, y0 + offset, x1, y1 + offset), r, fill=(20, 22, 35, alpha))
    canvas.alpha_composite(layer.filter(ImageFilter.GaussianBlur(blur)))


def tint(img):
    """Muted light background derived from the screenshot's average hue."""
    small = img.convert("RGB").resize((64, 40))
    px = list(small.getdata())
    # weight saturated pixels more so the brand colour wins over white/black
    tot = [0.0, 0.0, 0.0]
    wsum = 0.0
    for r, g, b in px:
        h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
        w = 0.15 + s * (1 - abs(2 * l - 1))
        tot[0] += r * w
        tot[1] += g * w
        tot[2] += b * w
        wsum += w
    r, g, b = (c / wsum / 255 for c in tot)
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    top = colorsys.hls_to_rgb(h, 0.90, min(s, 0.32))
    bot = colorsys.hls_to_rgb(h, 0.80, min(s, 0.30))
    return tuple(int(c * 255) for c in top), tuple(int(c * 255) for c in bot)


def background(c0, c1):
    grad = Image.new("RGB", (1, 256))
    for y in range(256):
        t = y / 255
        grad.putpixel((0, y), tuple(int(c0[i] + (c1[i] - c0[i]) * t) for i in range(3)))
    bg = grad.resize((W, H)).convert("RGBA")
    # soft light bloom behind the devices
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse((W * 0.18, -H * 0.4, W * 0.82, H * 0.9), fill=(255, 255, 255, 90))
    bg.alpha_composite(glow.filter(ImageFilter.GaussianBlur(160 * S)))
    return bg


def browser(canvas, shot, x, y, w, domain):
    bar = 46 * S
    r = 16 * S
    sh = shot.convert("RGB")
    sh = sh.resize((w, round(sh.height * w / sh.width)), Image.LANCZOS)
    h = bar + sh.height
    shadow(canvas, (x, y, x + w, y + h), r, 34 * S, 22 * S, 70)
    shadow(canvas, (x, y, x + w, y + h), r, 6 * S, 3 * S, 40)
    win = Image.new("RGBA", (w, h), (255, 255, 255, 255))
    d = ImageDraw.Draw(win)
    d.rectangle((0, 0, w, bar), fill=(246, 246, 244, 255))
    d.line((0, bar - 1, w, bar - 1), fill=(226, 226, 222, 255), width=S)
    for i, col in enumerate([(255, 95, 87), (254, 188, 46), (40, 200, 64)]):
        cx = 26 * S + i * 22 * S
        d.ellipse((cx - 6 * S, bar / 2 - 6 * S, cx + 6 * S, bar / 2 + 6 * S), fill=col)
    pw = min(460 * S, w // 2)
    px0 = (w - pw) // 2
    d.rounded_rectangle((px0, 10 * S, px0 + pw, bar - 10 * S), 8 * S, fill=(255, 255, 255, 255), outline=(228, 228, 224, 255), width=S)
    font = ImageFont.truetype(FONT, 15 * S)
    tw = d.textlength(domain, font=font)
    lock_w = 14 * S
    tx = px0 + (pw - tw - lock_w) / 2 + lock_w
    # small padlock
    lx, ly = tx - lock_w, bar / 2
    d.rounded_rectangle((lx, ly - 2 * S, lx + 9 * S, ly + 6 * S), 2 * S, fill=(120, 124, 136))
    d.arc((lx + 1.5 * S, ly - 7 * S, lx + 7.5 * S, ly + 1 * S), 180, 360, fill=(120, 124, 136), width=int(1.6 * S))
    d.text((tx, bar / 2), domain, font=font, fill=(84, 88, 102), anchor="lm")
    win.paste(sh, (0, bar))
    canvas.paste(win, (x, y), rounded_mask((w, h), r))


def phone(canvas, shot, x, y, sw):
    sh = shot.convert("RGB")
    sh = sh.resize((sw, round(sh.height * sw / sh.width)), Image.LANCZOS)
    bez = 12 * S
    fw, fh = sw + 2 * bez, sh.height + 2 * bez
    r_out, r_in = 46 * S, 36 * S
    shadow(canvas, (x, y, x + fw, y + fh), r_out, 30 * S, 24 * S, 95)
    frame = Image.new("RGBA", (fw, fh), (0, 0, 0, 0))
    ImageDraw.Draw(frame).rounded_rectangle((0, 0, fw - 1, fh - 1), r_out, fill=(24, 25, 30, 255))
    ImageDraw.Draw(frame).rounded_rectangle((S, S, fw - 1 - S, fh - 1 - S), r_out - S, outline=(70, 72, 80, 255), width=S)
    frame.paste(sh, (bez, bez), rounded_mask(sh.size, r_in))
    # dynamic island
    d = ImageDraw.Draw(frame)
    iw, ih = 86 * S, 24 * S
    d.rounded_rectangle(((fw - iw) / 2, bez + 9 * S, (fw + iw) / 2, bez + 9 * S + ih), ih / 2, fill=(10, 10, 12, 255))
    canvas.alpha_composite(frame, (x, y))
    return fh


def compose(shots, out, name, domain, side="left"):
    """side: where the phone sits. Arabic (RTL) sites put the headline on the
    right, so the phone goes left; English (LTR) sites get it on the right."""
    desk = Image.open(os.path.join(shots, f"{name}-desktop.png"))
    mob_path = os.path.join(shots, f"{name}-mobile.png")
    mob = Image.open(mob_path) if os.path.exists(mob_path) else None
    canvas = background(*tint(desk))
    top = 60 * S
    if mob is not None:
        bw, pw, overlap = 1300 * S, 300 * S, 110 * S
        pfw = pw + 24 * S
        group = bw + pfw - overlap
        x0 = (W - group) // 2
        if side == "left":
            bx, px = x0 + pfw - overlap, x0
        else:
            bx, px = x0, x0 + bw - overlap
        browser(canvas, desk, bx, top, bw, domain)
        phone(canvas, mob, px, top + 22 * S, pw)
    else:
        bw = 1400 * S
        browser(canvas, desk, (W - bw) // 2, top, bw, domain)
    canvas.convert("RGB").resize((W // S, H // S), Image.LANCZOS).save(
        os.path.join(out, f"{name}.webp"), "WEBP", quality=88, method=6
    )


if __name__ == "__main__":
    shots_dir, out_dir, *pairs = sys.argv[1:]
    os.makedirs(out_dir, exist_ok=True)
    for p in pairs:
        n, dom, *rest = p.split("=")
        compose(shots_dir, out_dir, n, dom, *rest)
        print("cover", n)
