# -*- coding: utf-8 -*-
"""Genera favicon.png (64x64) y apple-touch-icon.png (180x180):
simbolo de encendido (power) celeste sobre fondo azul oscuro."""
from PIL import Image, ImageDraw

DARK = (18, 40, 94, 255)      # azul oscuro de marca
CELESTE = (86, 196, 240, 255) # azul celeste

def make_icon(size: int, rounded: bool) -> Image.Image:
    S = 512  # dibujamos en alta resolucion y reescalamos
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Fondo
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=DARK)
    else:
        d.rectangle([0, 0, S - 1, S - 1], fill=DARK)

    cx, cy = S / 2, S / 2 + S * 0.04
    r = S * 0.30            # radio del anillo
    w = int(S * 0.085)      # grosor del trazo
    gap = 38                # medio-hueco superior en grados

    # Anillo con hueco arriba (arc: 0 grados = este, sentido horario)
    d.arc([cx - r, cy - r, cx + r, cy + r], start=-90 + gap, end=-90 - gap + 360,
          fill=CELESTE, width=w)

    # Barra vertical con extremos redondeados
    line_len = S * 0.34
    x0, y0 = cx, cy - r - S * 0.02
    x1, y1 = cx, y0 + line_len
    d.line([x0, y0, x1, y1], fill=CELESTE, width=w)
    rad = w / 2
    d.ellipse([x0 - rad, y0 - rad, x0 + rad, y0 + rad], fill=CELESTE)
    d.ellipse([x1 - rad, y1 - rad, x1 + rad, y1 + rad], fill=CELESTE)

    return img.resize((size, size), Image.LANCZOS)

base = r"C:\Users\soluz\Downloads\proyectos\pagina soluzia\soluzia-es (1)\public"
make_icon(64, rounded=True).save(base + r"\favicon.png")
make_icon(180, rounded=False).save(base + r"\apple-touch-icon.png")
print("ok")
