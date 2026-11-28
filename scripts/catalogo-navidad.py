"""Versión web del catálogo de Navidad (PDF de Canva).

Uso: python scripts/catalogo-navidad.py "<Catalogo Navidad.pdf>" public/navidad

Genera en la carpeta de salida:
  pagina-NN-720.webp y pagina-NN-1240.webp   cada página (la 1 solo en 720: es la portada del anuncio;
                                             la 2, "Tu guía", no se genera porque va como texto en GUIA)
  catalogo-navidad-prismatix-2026.pdf        el PDF re-comprimido (~3 MB en vez de ~40) con sus enlaces
  og.jpg                                     imagen para compartir (1200×630, centro de la portada)
e imprime la zona (x, y, ancho, alto en %) y el mensaje de cada botón "Ordena aquí",
para copiarlas a src/data/navidad.ts. Necesita PyMuPDF y Pillow.
"""
import io
import sys
import urllib.parse
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image

pdf, salida = Path(sys.argv[1]), Path(sys.argv[2])
salida.mkdir(parents=True, exist_ok=True)
doc = fitz.open(pdf)
nuevo = fitz.open()

for i, pagina in enumerate(doc, start=1):
    png = pagina.get_pixmap(dpi=150).tobytes('png')
    imagen = Image.open(io.BytesIO(png)).convert('RGB')

    if i != 2:
        for ancho in (720,) if i == 1 else (720, 1240):
            alto = round(imagen.height * ancho / imagen.width)
            imagen.resize((ancho, alto), Image.LANCZOS).save(
                salida / f'pagina-{i:02d}-{ancho}.webp', 'WEBP', quality=78, method=6
            )
    if i == 1:
        og = imagen.resize((1200, round(imagen.height * 1200 / imagen.width)), Image.LANCZOS)
        arriba = og.height // 2 - 315
        og.crop((0, arriba, 1200, arriba + 630)).save(salida / 'og.jpg', quality=85, optimize=True)

    jpg = io.BytesIO()
    imagen.save(jpg, 'JPEG', quality=82, optimize=True, progressive=True)
    hoja = nuevo.new_page(width=pagina.rect.width, height=pagina.rect.height)
    hoja.insert_image(hoja.rect, stream=jpg.getvalue())

    W, H = pagina.rect.width, pagina.rect.height
    for enlace in pagina.get_links():
        hoja.insert_link({'kind': fitz.LINK_URI, 'from': enlace['from'], 'uri': enlace['uri']})
        r = enlace['from']
        zona = [round(r.x0 / W * 100, 2), round(r.y0 / H * 100, 2), round(r.width / W * 100, 2), round(r.height / H * 100, 2)]
        texto = urllib.parse.unquote(enlace['uri'].split('text=')[-1])
        print(f'página {i}: zona: {zona}  {texto}')

# Sin los metadatos de Canva (nombre de la autora y claves internas)
nuevo.set_metadata({'title': 'Catálogo de Navidad · Prismatix 2026', 'author': 'Prismatix', 'creator': 'Prismatix', 'producer': 'Prismatix'})
nuevo.save(salida / 'catalogo-navidad-prismatix-2026.pdf', garbage=4, deflate=True)
