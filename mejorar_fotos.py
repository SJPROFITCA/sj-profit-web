#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
mejorar_fotos.py — Revelado fotográfico profesional tipo Lightroom (sin IA generativa)
para las fotografías de campo de SJ PROFIT, C.A.

- Lee siempre desde: public/images_originales_backup/
- Guarda optimizado en: public/images/ (conservando exactamente los mismos nombres)
- Excluye logotipos, favicons, tarjetas gráficas (OG) y fotos de estudio #FFFFFF.
- Preserva al 100% proporciones, encuadres, rótulos, placas y personas.
"""

from pathlib import Path
import sys
import numpy as np
import cv2
from PIL import Image, ImageOps


BASE_DIR = Path(__file__).resolve().parent
BACKUP_DIR = BASE_DIR / "public" / "images_originales_backup"
OUTPUT_DIR = BASE_DIR / "public" / "images"

# Extensiones fotográficas válidas
VALID_EXTS = {".jpg", ".jpeg", ".png", ".webp"}

# Archivos excluidos del revelado fotográfico (logos, iconos, gráficos y foto estudio #FFFFFF)
EXCLUDED_NAMES = {
    "logo-sjprofit.png",
    "logo-pdvsa.png",
    "isotipo-sjprofit.png",
    "favicon.png",
    "og-sjprofit.jpg",
    "contacto-casco-sjprofit.jpg",
}

MAX_WIDTH = 1920
JPEG_QUALITY = 88


def estimate_noise_level(gray: np.ndarray) -> float:
    """Estima nivel de grano/ruido usando la mediana de la magnitud del operador Laplaciano."""
    lap = cv2.Laplacian(gray, cv2.CV_32F, ksize=3)
    return float(np.median(np.abs(lap)))


def gentle_denoise(bgr: np.ndarray) -> np.ndarray:
    """Reducción de ruido muy leve solo si la foto presenta grano apreciable."""
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    noise = estimate_noise_level(gray)
    if noise < 3.2:
        return bgr
    # Mezcla sutil con filtro bilateral preservando bordes finos y rótulos
    blend = float(np.clip((noise - 3.2) / 10.0, 0.12, 0.32))
    filtered = cv2.bilateralFilter(bgr, d=5, sigmaColor=14, sigmaSpace=14)
    return cv2.addWeighted(bgr, 1.0 - blend, filtered, blend, 0)


def natural_white_balance(bgr: np.ndarray, strength: float = 0.22) -> np.ndarray:
    """Balance de blancos suave (Gray-World amortiguado) que evita alterar colores reales."""
    img_f = bgr.astype(np.float32)
    # Excluir negros puros y zonas quemadas para calcular la media tonal real
    lum = 0.114 * img_f[:, :, 0] + 0.587 * img_f[:, :, 1] + 0.299 * img_f[:, :, 2]
    mask = (lum > 18.0) & (lum < 238.0)
    if np.count_nonzero(mask) < 500:
        return bgr

    means = np.array([
        np.mean(img_f[:, :, 0][mask]),
        np.mean(img_f[:, :, 1][mask]),
        np.mean(img_f[:, :, 2][mask]),
    ], dtype=np.float32)

    avg = float(np.mean(means))
    gains = avg / np.maximum(means, 1.0)
    # Limitar corrección para mantener fidelidad cromática (amarillo industrial, tierra y cielo)
    gains = np.clip(gains, 0.93, 1.07)
    gains = 1.0 + (gains - 1.0) * strength

    balanced = np.clip(img_f * gains[None, None, :], 0, 255).astype(np.uint8)
    return balanced


def enhance_tone_and_clarity(bgr: np.ndarray) -> np.ndarray:
    """
    Revelado en espacio LAB (solo luminancia L):
    - Recuperación sutil de sombras (detalles en maquinaria, neumáticos y uniformes)
    - Control suave de altas luces (cielos brillantes y vehículos blancos)
    - Micro-contraste CLAHE moderado (clipLimit bajo sin aspecto artificial)
    - Curva S suave de contraste
    - Enfoque profesional Unsharp Mask con umbral en canal L (sin halos de color)
    """
    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB)
    l_ch, a_ch, b_ch = cv2.split(lab)

    l_f = l_ch.astype(np.float32) / 255.0
    mean_l = float(np.mean(l_f))

    # 1. Recuperación adaptativa de sombras y control de altas luces
    shadow_strength = 0.13 if mean_l < 0.52 else 0.09
    highlight_strength = 0.08 if mean_l > 0.48 else 0.05

    w_shadows = np.power(1.0 - l_f, 2.5)
    w_highlights = np.power(l_f, 3.2)
    l_tone = l_f + (shadow_strength * w_shadows) - (highlight_strength * w_highlights)
    l_tone = np.clip(l_tone, 0.0, 1.0)

    # 2. Micro-contraste (Claridad) con CLAHE moderado mezclado al 30%
    l_u8 = np.round(l_tone * 255.0).astype(np.uint8)
    clahe = cv2.createCLAHE(clipLimit=1.35, tileGridSize=(8, 8))
    l_clahe = clahe.apply(l_u8).astype(np.float32) / 255.0
    l_mix = 0.70 * l_tone + 0.30 * l_clahe

    # 3. Curva S muy suave para profundidad natural sin empastar negros
    s_strength = 0.13
    l_curve = l_mix + s_strength * np.sin(2.0 * np.pi * l_mix) * (-0.16)
    l_curve = np.clip(l_curve, 0.0, 1.0)

    # 4. Nitidez profesional (Unsharp Mask en luminancia con umbral anti-ruido)
    blurred = cv2.GaussianBlur(l_curve, (0, 0), sigmaX=1.05, sigmaY=1.05)
    detail = l_curve - blurred
    threshold = 3.5 / 255.0
    mask_sharp = np.abs(detail) > threshold
    l_sharp = l_curve.copy()
    l_sharp[mask_sharp] = l_curve[mask_sharp] + 0.42 * detail[mask_sharp]
    l_final = np.clip(np.round(l_sharp * 255.0), 0, 255).astype(np.uint8)

    merged = cv2.merge([l_final, a_ch, b_ch])
    return cv2.cvtColor(merged, cv2.COLOR_LAB2BGR)


def natural_vibrance(bgr: np.ndarray, boost: float = 0.08) -> np.ndarray:
    """
    Aumento moderado de intensidad/saturación (+5% a +8%) estilo Vibrance:
    realza tonos apagados protegiendo amarillos/rojos ya saturados.
    """
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV).astype(np.float32)
    s = hsv[:, :, 1] / 255.0
    # Menor incremento en colores ya muy saturados para evitar look artificial
    s_new = s * (1.0 + boost * (1.0 - 0.55 * s))
    hsv[:, :, 1] = np.clip(s_new * 255.0, 0, 255)
    return cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)


def process_photo(src_path: Path, dst_path: Path) -> tuple[tuple[int, int], int, int]:
    """Aplica el pipeline completo de revelado y guarda optimizado para web."""
    orig_bytes = src_path.stat().st_size

    with Image.open(src_path) as pil_img:
        pil_img = ImageOps.exif_transpose(pil_img)
        if pil_img.mode not in ("RGB", "RGBA"):
            pil_img = pil_img.convert("RGB")

        # Redimensionar solo si excede MAX_WIDTH (sin recortar jamás)
        w, h = pil_img.size
        if w > MAX_WIDTH:
            new_h = int(round(h * (MAX_WIDTH / float(w))))
            pil_img = pil_img.resize((MAX_WIDTH, new_h), Image.Resampling.LANCZOS)
            w, h = pil_img.size

        rgb = np.array(pil_img.convert("RGB"))

    bgr = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
    bgr = gentle_denoise(bgr)
    bgr = natural_white_balance(bgr, strength=0.22)
    bgr = enhance_tone_and_clarity(bgr)
    bgr = natural_vibrance(bgr, boost=0.08)

    rgb_out = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    out_pil = Image.fromarray(rgb_out)

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    ext = dst_path.suffix.lower()
    if ext in (".jpg", ".jpeg"):
        out_pil.save(
            dst_path,
            format="JPEG",
            quality=JPEG_QUALITY,
            optimize=True,
            progressive=True,
            subsampling=1,  # 4:2:2 para máxima nitidez en textos/rótulos amarillos
        )
    elif ext == ".webp":
        out_pil.save(dst_path, format="WEBP", quality=JPEG_QUALITY, method=6)
    else:
        out_pil.save(dst_path, optimize=True)

    new_bytes = dst_path.stat().st_size
    return (w, h), orig_bytes, new_bytes


def main() -> int:
    if not BACKUP_DIR.exists():
        print(f"ERROR: No existe la carpeta de respaldo {BACKUP_DIR}", file=sys.stderr)
        return 1

    files = sorted(p for p in BACKUP_DIR.rglob("*") if p.is_file())
    processed = 0
    skipped = []
    total_before = 0
    total_after = 0

    for src in files:
        rel = src.relative_to(BACKUP_DIR)
        if src.suffix.lower() not in VALID_EXTS or src.name.lower() in EXCLUDED_NAMES:
            skipped.append(str(rel))
            continue

        dst = OUTPUT_DIR / rel
        (w, h), b_before, b_after = process_photo(src, dst)
        processed += 1
        total_before += b_before
        total_after += b_after
        print(
            f"[OK] {str(rel):<38} {w}x{h:<5}  "
            f"{b_before/1024:6.1f} KB -> {b_after/1024:6.1f} KB"
        )

    print("\n--- RESUMEN ---")
    print(f"Fotos reveladas y optimizadas : {processed}")
    print(f"Excluidas (intactas)          : {len(skipped)} ({', '.join(skipped)})")
    print(f"Peso total antes              : {total_before/1024/1024:.2f} MB")
    print(f"Peso total despues            : {total_after/1024/1024:.2f} MB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
