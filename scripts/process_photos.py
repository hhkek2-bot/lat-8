import os
import cv2
import numpy as np
from PIL import Image

OUT_4K_DIR = "/Volumes/AI-Work/Media/heavy-forklift-rental-4k"
OUT_WEB_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public", "images")
os.makedirs(OUT_4K_DIR, exist_ok=True)
os.makedirs(OUT_WEB_DIR, exist_ok=True)


def crop_to_aspect(img: np.ndarray, target_w: int, target_h: int, focus_x: float = 0.5, focus_y: float = 0.5, zoom: float = 1.0) -> np.ndarray:
    """Crop image to target aspect ratio around a focus point and optional zoom > 1.0."""
    h, w = img.shape[:2]
    if zoom > 1.0:
        zw = int(w / zoom)
        zh = int(h / zoom)
        cx = int(w * focus_x)
        cy = int(h * focus_y)
        x1 = max(0, min(w - zw, cx - zw // 2))
        y1 = max(0, min(h - zh, cy - zh // 2))
        img = img[y1 : y1 + zh, x1 : x1 + zw]
        h, w = img.shape[:2]

    target_ratio = target_w / target_h
    cur_ratio = w / h

    if cur_ratio > target_ratio:
        new_w = int(round(h * target_ratio))
        x1 = max(0, min(w - new_w, int(round((w - new_w) * focus_x))))
        return img[:, x1 : x1 + new_w]
    else:
        new_h = int(round(w / target_ratio))
        y1 = max(0, min(h - new_h, int(round((h - new_h) * focus_y))))
        return img[y1 : y1 + new_h, :]


def apply_industrial_repair_and_grade(bgr: np.ndarray) -> np.ndarray:
    """
    Unified industrial photo repair + consistent corporate colour grade:
    1. Gentle edge-preserving denoise (cleans JPEG compression haze).
    2. Mild LAB L-channel CLAHE for shadow recovery under covered sheds & crisp metal detail.
    3. Highlight compression to preserve overcast sky detail.
    4. Subtle industrial colour balance: crisp neutral steel/concrete, strong amber/yellow & red machinery,
       slightly restrained foliage greens so machines remain the focal point.
    5. Crisp unsharp-mask micro-contrast after 4K upscale.
    """
    # 1. Gentle denoise
    clean = cv2.fastNlMeansDenoisingColored(bgr, None, h=3.2, hColor=3.2, templateWindowSize=7, searchWindowSize=21)

    # 2. LAB luminance recovery (CLAHE)
    lab = cv2.cvtColor(clean, cv2.COLOR_BGR2LAB)
    l_chan, a_chan, b_chan = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=1.35, tileGridSize=(8, 8))
    l_clahe = clahe.apply(l_chan)
    # Blend 55% original L + 45% CLAHE L to keep natural lighting without HDR look
    l_merged = cv2.addWeighted(l_chan, 0.55, l_clahe, 0.45, 0)

    # Slight highlight rolloff above 225 so overcast clouds hold texture
    l_float = l_merged.astype(np.float32)
    mask_hi = l_float > 218.0
    l_float[mask_hi] = 218.0 + (l_float[mask_hi] - 218.0) * 0.65
    l_merged = np.clip(l_float, 0, 255).astype(np.uint8)

    graded = cv2.cvtColor(cv2.merge([l_merged, a_chan, b_chan]), cv2.COLOR_LAB2BGR)

    # 3. Unified HSV selective colour harmony (boost industrial yellow/amber & red slightly, calm harsh green)
    hsv = cv2.cvtColor(graded, cv2.COLOR_BGR2HSV).astype(np.float32)
    hue = hsv[:, :, 0]
    sat = hsv[:, :, 1]
    val = hsv[:, :, 2]

    # Yellow / amber / red machinery (H in [0..32] or [165..180])
    machinery_mask = ((hue <= 32) | (hue >= 165)) & (sat > 45)
    sat[machinery_mask] = np.clip(sat[machinery_mask] * 1.12, 0, 255)

    # Green foliage (H in [36..88]) - slightly restrain saturation for clean corporate tone
    foliage_mask = (hue >= 36) & (hue <= 88) & (sat > 35)
    sat[foliage_mask] = np.clip(sat[foliage_mask] * 0.84, 0, 255)

    hsv[:, :, 1] = sat
    hsv[:, :, 2] = np.clip(val * 1.01, 0, 255)
    graded = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)

    # 4. Subtle S-curve contrast in float RGB
    f = graded.astype(np.float32) / 255.0
    # Smooth S-curve: blend linear and mild contrast curve
    s_curve = f - 0.035 * np.sin(2.0 * np.pi * f)
    f = np.clip(0.35 * f + 0.65 * s_curve, 0.0, 1.0)
    return (f * 255.0).astype(np.uint8)


def upscale_and_sharpen_4k(bgr: np.ndarray, out_w: int, out_h: int) -> np.ndarray:
    up = cv2.resize(bgr, (out_w, out_h), interpolation=cv2.INTER_LANCZOS4)
    blur = cv2.GaussianBlur(up, (0, 0), sigmaX=1.15)
    sharpened = cv2.addWeighted(up, 1.28, blur, -0.28, 0)
    return sharpened


def process_asset(src_path: str, slug: str, master_size: tuple[int, int], web_size: tuple[int, int], focus_x: float = 0.5, focus_y: float = 0.5, zoom: float = 1.0):
    img = cv2.imread(src_path)
    if img is None:
        raise FileNotFoundError(f"Missing image: {src_path}")

    cropped = crop_to_aspect(img, master_size[0], master_size[1], focus_x=focus_x, focus_y=focus_y, zoom=zoom)
    graded = apply_industrial_repair_and_grade(cropped)
    master_4k = upscale_and_sharpen_4k(graded, master_size[0], master_size[1])

    # Save 4K master on /Volumes/AI-Work
    master_path = os.path.join(OUT_4K_DIR, f"{slug}-4k.jpg")
    rgb_4k = cv2.cvtColor(master_4k, cv2.COLOR_BGR2RGB)
    Image.fromarray(rgb_4k).save(master_path, "JPEG", quality=94, optimize=True)

    # Save fast high-resolution WebP in public/images/
    web_img = cv2.resize(master_4k, web_size, interpolation=cv2.INTER_AREA)
    rgb_web = cv2.cvtColor(web_img, cv2.COLOR_BGR2RGB)
    web_path = os.path.join(OUT_WEB_DIR, f"{slug}.webp")
    Image.fromarray(rgb_web).save(web_path, "WEBP", quality=87, method=6)

    print(f"Processed {slug}: 4K={master_size[0]}x{master_size[1]} ({os.path.getsize(master_path)//1024}KB), Web={web_size[0]}x{web_size[1]} ({os.path.getsize(web_path)//1024}KB)")


if __name__ == "__main__":
    jobs = [
        # Genuine factory photos
        ("raw-factory-photos/factory-11.jpg", "hero-fleet", (3840, 2160), (2400, 1350), 0.52, 0.55, 1.0),
        ("raw-factory-photos/factory-13.jpg", "service-forklift", (3840, 2560), (1920, 1280), 0.42, 0.55, 1.15),
        ("raw-factory-photos/factory-06.jpg", "service-transport", (3840, 2560), (1920, 1280), 0.50, 0.52, 1.0),
        ("raw-factory-photos/factory-08.jpg", "transport-lowbed", (3840, 2560), (1920, 1280), 0.50, 0.52, 1.0),
        ("raw-factory-photos/factory-10.jpg", "transport-cranes", (3840, 2560), (1920, 1280), 0.50, 0.52, 1.0),
        ("raw-factory-photos/factory-03.jpg", "fleet-8t", (3840, 2880), (1600, 1200), 0.46, 0.54, 1.06),
        ("raw-factory-photos/factory-07.jpg", "fleet-10t", (3840, 2880), (1600, 1200), 0.46, 0.55, 1.08),
        ("raw-factory-photos/factory-14.jpg", "about-heritage", (3840, 2880), (1600, 1200), 0.50, 0.50, 1.0),
        ("raw-factory-photos/factory-05.jpg", "workshop-bay", (3840, 2560), (1920, 1280), 0.45, 0.52, 1.0),
    ]

    # Optional generated slots (included automatically once saved)
    gen_jobs = [
        ("raw-generated-photos/gen-storage-exterior.png", "service-storage", (3840, 2560), (1920, 1280), 0.50, 0.52, 1.0),
        ("raw-generated-photos/gen-warehouse-interior.png", "warehouse-interior", (3840, 2560), (1920, 1280), 0.50, 0.52, 1.0),
        ("raw-generated-photos/gen-fleet-6t.png", "fleet-6t", (3840, 2880), (1600, 1200), 0.50, 0.52, 1.0),
        ("raw-generated-photos/gen-fleet-15t.png", "fleet-15t", (3840, 2880), (1600, 1200), 0.50, 0.52, 1.0),
    ]

    for args in jobs + gen_jobs:
        if os.path.exists(args[0]):
            process_asset(*args)
        else:
            print("Pending:", args[0])
