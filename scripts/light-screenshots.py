"""Derive light-theme screenshots from the dark captures in src/shared/assets/screenshots.

Inverts lightness in CIELAB and keeps hue and chroma, so dark grounds turn light, white text turns dark and the
brand blue and status colors keep their identity. Writes <name>-light.webp next to each source.
Usage: python scripts/light-screenshots.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

SHOTS = Path(__file__).resolve().parent.parent / "src" / "shared" / "assets" / "screenshots"
WHITE = np.array([0.95047, 1.0, 1.08883])
M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])


def to_lab(rgb):
    c = rgb / 255.0
    lin = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    xyz = lin @ M.T / WHITE
    f = np.where(xyz > 216 / 24389, np.cbrt(xyz), (24389 / 27 * xyz + 16) / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def to_rgb(lab):
    fy = (lab[..., 0] + 16) / 116
    f = np.stack([fy + lab[..., 1] / 500, fy, fy - lab[..., 2] / 200], -1)
    xyz = np.where(f ** 3 > 216 / 24389, f ** 3, (116 * f - 16) / (24389 / 27)) * WHITE
    lin = np.clip(xyz @ np.linalg.inv(M).T, 0, 1)
    c = np.where(lin <= 0.0031308, 12.92 * lin, 1.055 * lin ** (1 / 2.4) - 0.055)
    return (np.clip(c, 0, 1) * 255 + 0.5).astype(np.uint8)


for source in sorted(SHOTS.glob("*.webp")):
    if source.stem.endswith("-light"):
        continue
    lab = to_lab(np.asarray(Image.open(source).convert("RGB"), dtype=np.float64))
    # Lift the inverted ground toward white: L 8 (page) lands near 97, L 15 (cards) near 91.
    lab[..., 0] = np.clip(100 - lab[..., 0] * 0.85 + 3.5, 0, 100)
    # The dark UI is tinted navy; inverted, that tint turns lavender. Neutralize low-chroma surfaces and keep the
    # chroma of real colors (brand blue, status badges, icons).
    chroma = np.hypot(lab[..., 1], lab[..., 2])
    t = np.clip((chroma - 12) / 18, 0, 1)
    keep = 0.15 + 0.85 * t * t * (3 - 2 * t)
    lab[..., 1] *= keep
    lab[..., 2] *= keep
    target = source.with_name(f"{source.stem}-light.webp")
    Image.fromarray(to_rgb(lab)).save(target, quality=88)
    print(target.name)
