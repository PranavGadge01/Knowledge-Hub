"""Extract review artifacts from a PDF without producing publishable notes."""

import argparse
import json
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw


def inspect(source: Path, target: Path) -> None:
    target.mkdir(parents=True, exist_ok=True)
    pages = []
    thumbs = []
    seen_images = set()
    with pymupdf.open(source) as doc:
        for page in doc:
            number = page.number + 1
            pixmap = page.get_pixmap(matrix=pymupdf.Matrix(1.25, 1.25), alpha=False)
            pixmap.save(target / f"page-{number:02}.png")
            thumb = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
            thumb.thumbnail((342, 420))
            thumbs.append((number, thumb))
            raw = page.get_text()
            (target / f"page-{number:02}.txt").write_text(raw, encoding="utf-8")
            blocks = page.get_text("dict", flags=pymupdf.TEXTFLAGS_DICT & ~pymupdf.TEXT_PRESERVE_IMAGES)
            (target / f"page-{number:02}.json").write_text(json.dumps(blocks, ensure_ascii=False), encoding="utf-8")
            images = [image[0] for image in page.get_images()]
            for xref in set(images) - seen_images:
                embedded = doc.extract_image(xref)
                (target / f"image-{xref}.{embedded['ext']}").write_bytes(embedded['image'])
                seen_images.add(xref)
            pages.append({"page": number, "textLength": len(raw), "links": page.get_links(),
                          "images": images, "vectorPaths": len(page.get_drawings())})
    for start in range(0, len(thumbs), 6):
        sheet = Image.new("RGB", (1044, 900), "#e0e5eb")
        draw = ImageDraw.Draw(sheet)
        for index, (number, thumb) in enumerate(thumbs[start:start + 6]):
            x, y = (index % 3) * 348, (index // 3) * 450
            draw.text((x + 8, y + 5), f"PDF PAGE {number}", fill="#182435")
            sheet.paste(thumb, (x + (348 - thumb.width) // 2, y + 22))
        sheet.save(target / f"sheet-{start + 1:02}.jpg", quality=90)
    (target / "inventory.json").write_text(json.dumps(pages, indent=2, default=str), encoding="utf-8")
    print(f"Inspected extraction inputs for {len(pages)} pages, {len(seen_images)} embedded image objects")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("target", type=Path)
    args = parser.parse_args()
    inspect(args.source, args.target)
