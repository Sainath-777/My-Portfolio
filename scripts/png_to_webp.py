from pathlib import Path
from PIL import Image

# ---------- SETTINGS ----------
INPUT_DIR = Path("projects")        # folder containing your PNG files
OUTPUT_DIR = Path("projects_webp")  # where the WebP files will be saved
QUALITY = 82                      # 75–85 is a good balance for photos
LOSSLESS = False                  # True = pixel-perfect (bigger files, good for logos/icons)
MAX_WIDTH = 1920                  # resize wider images down to this width; None = keep size
# ------------------------------


def convert_png_to_webp(src: Path, dst: Path) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)

    with Image.open(src) as img:
        # Normalize color modes so WebP can store them (keeps transparency)
        if img.mode not in ("RGB", "RGBA"):
            has_alpha = img.mode in ("LA", "PA") or "transparency" in img.info
            img = img.convert("RGBA" if has_alpha else "RGB")

        # Resize large images. This is usually the biggest size saving.
        if MAX_WIDTH and img.width > MAX_WIDTH:
            new_height = round(img.height * (MAX_WIDTH / img.width))
            img = img.resize((MAX_WIDTH, new_height), Image.LANCZOS)

        img.save(dst, format="WEBP", quality=QUALITY, lossless=LOSSLESS, method=6)


def main():
    pngs = list(INPUT_DIR.rglob("*.png"))
    if not pngs:
        print(f"No PNG files found in '{INPUT_DIR}'")
        return

    total_before = total_after = 0

    for src in pngs:
        rel = src.relative_to(INPUT_DIR).with_suffix(".webp")
        dst = OUTPUT_DIR / rel

        convert_png_to_webp(src, dst)

        before = src.stat().st_size
        after = dst.stat().st_size
        total_before += before
        total_after += after

        saved = (1 - after / before) * 100 if before else 0
        print(f"{src.name}: {before/1024:.0f} KB -> {after/1024:.0f} KB ({saved:.0f}% smaller)")

    print("-" * 60)
    print(f"Total: {total_before/1e6:.1f} MB -> {total_after/1e6:.1f} MB")


if __name__ == "__main__":
    main()