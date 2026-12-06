#!/usr/bin/env python3
"""Cut the labeled variant groups out of the Inkscape cat sheets.

    python3 tools/extract_cat_parts.py

Reads assets/cat/*_v001.svg (one A4 sheet per body part, each variant
in a <g inkscape:label="...">), renders every variant alone, measures
its bounding box and writes one tight SVG per variant to
assets/cat/parts/<label>.svg. The demo (demo/cat-motion.js) composes
the cat from these parts.
"""
import glob
import os
import xml.etree.ElementTree as ET

SVG = "{http://www.w3.org/2000/svg}"
INK = "{http://www.inkscape.org/namespaces/inkscape}"
SOD = "{http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd}"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHEETS = os.path.join(ROOT, "assets", "cat")
OUT = os.path.join(SHEETS, "parts")
SCALE = 4
PAD = 1.5


def find_groups(sheet):
    root = ET.parse(sheet).getroot()
    return [(g.get(INK + "label"), g) for g in root.iter(SVG + "g")
            if g.get(INK + "label")]


def render_bbox(group):
    """Render one group alone, return (minx, miny, w, h) in sheet units."""
    import io
    import pypdfium2 as pdfium
    from reportlab.graphics import renderPDF
    from reportlab.pdfgen.canvas import Canvas
    from svglib.svglib import svg2rlg
    for e in group.iter():
        for ns in (INK, SOD):
            if e.tag.startswith(ns):
                e.tag = "x-" + e.tag.split("}")[1]
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="210" '
           f'height="297" viewBox="0 0 210 297">'
           f'{ET.tostring(group, encoding="unicode")}</svg>')
    drawing = svg2rlg(io.BytesIO(svg.encode()))
    buf = io.BytesIO()
    # page exactly as big as the drawing, so pixels map 1:1 to units
    renderPDF.drawToFile(
        drawing, buf, fmt="PDF",
        canvasmaker=lambda f: Canvas(f, pagesize=(210, 297)))
    buf.seek(0)
    page = pdfium.PdfDocument(buf)[0]
    img = page.render(scale=SCALE).to_pil().convert("L")
    # the sheets are black on white: bbox = all clearly dark pixels
    # (image y is top-down, svg y bottom-up -> flip)
    mask = img.point(lambda p: 255 if p < 200 else 0)
    box = mask.getbbox()
    if not box:
        raise SystemExit("empty render")
    x0, y_top, x1, y_bot = box
    return x0 / SCALE, (297 - y_bot / SCALE), (x1 - x0) / SCALE, \
        (y_bot - y_top) / SCALE


def main():
    os.makedirs(OUT, exist_ok=True)
    count = 0
    for sheet in sorted(glob.glob(os.path.join(SHEETS, "*_v001.svg"))):
        for label, group in find_groups(sheet):
            if not label or label.startswith(("workinglayer", "Layer")):
                continue
            x, y, w, h = render_bbox(group)
            part = (f'<svg xmlns="http://www.w3.org/2000/svg" '
                    f'viewBox="{x - PAD:.1f} {y - PAD:.1f} '
                    f'{w + 2 * PAD:.1f} {h + 2 * PAD:.1f}">'
                    f'{ET.tostring(group, encoding="unicode")}</svg>')
            name = label.replace(" ", "_")
            with open(os.path.join(OUT, name + ".svg"), "w") as fh:
                fh.write(part)
            count += 1
    print(f"{count} parts -> {OUT}")


if __name__ == "__main__":
    main()
