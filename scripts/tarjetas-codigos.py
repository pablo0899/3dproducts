"""Cambia el código y el QR de las tarjetas de descuento de imprenta (una página por tarjeta).

    python scripts/tarjetas-codigos.py <entrada.pdf> <salida.pdf> <codigos.json> [Montserrat-SemiBold.ttf]

codigos.json: [{"folio": "G-001", "codigo": "GR-7KQ4XM", "qr": "https://wa.me/...?text=..."}, ...]
Cada página trae su folio impreso ("Folio G-001"): se busca su código en el JSON por ese folio.
El resto del diseño no se toca: se quitan solo el texto del código (debajo de "TU REGALO" /
"CÓDIGO ÚNICO") y los módulos del QR (el recuadro blanco se queda), y se dibujan los nuevos en el
mismo lugar, con el mismo tamaño, color y espaciado de letras.
Necesita PyMuPDF y segno (pip install pymupdf segno). Las letras del PDF original son Type3 (sin la
fuente), así que el código nuevo se escribe con Montserrat SemiBold.
"""
import json
import re
import sys

import pymupdf
import segno

TINTA_QR = (0.2275, 0.1412, 0.2314)   # Plum Night de los módulos originales
MARFIL = (253 / 255, 251 / 255, 247 / 255)


def spans(pagina):
    for b in pagina.get_text('rawdict')['blocks']:
        for linea in b.get('lines', []):
            for s in linea['spans']:
                yield ''.join(c['c'] for c in s['chars']), s


def cambiar(pagina, codigo, qr, fuente):
    # 1. Renglón del código: los spans de 7.39 pt en marfil a la derecha (debajo de la etiqueta dorada)
    trozos = [s for t, s in spans(pagina) if s['bbox'][0] > 180 and abs(s['size'] - 7.39) < 0.2 and t.strip()]
    if not trozos:
        raise SystemExit('No encontré el código en la página')
    x0 = min(s['bbox'][0] for s in trozos)
    x1 = max(s['bbox'][2] for s in trozos)
    caja = pymupdf.Rect(x0, min(s['bbox'][1] for s in trozos), x1, max(s['bbox'][3] for s in trozos))
    base_y = trozos[0]['origin'][1]
    tam = trozos[0]['size']
    viejo = ''.join(c['c'] for s in trozos for c in s['chars'])
    # Espaciado de letras del original: (ancho real − ancho de las letras sin espaciado) / huecos
    sin_espacio = fuente.text_length(viejo, tam)
    espacio = (x1 - x0 - sin_espacio) / max(1, len(viejo) - 1)
    centro = (x0 + x1) / 2

    # 2. QR: el dibujo grande de color ciruela dentro del recuadro blanco
    dibujos = pagina.get_drawings()
    modulos = max((d for d in dibujos if d['rect'].x0 > 180 and d.get('fill') and d['fill'][0] < 0.5), key=lambda d: len(d['items']))
    zona_qr = modulos['rect']

    # Quita el texto del código y los módulos del QR (sin pintar nada encima: el fondo es un degradado)
    pagina.add_redact_annot(caja + (-0.3, -0.3, 0.3, 0.3))
    pagina.add_redact_annot(zona_qr + (-0.2, -0.2, 0.2, 0.2))
    pagina.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED, text=pymupdf.PDF_REDACT_TEXT_REMOVE)

    # 3. QR nuevo: un cuadrito por módulo oscuro, ocupando el mismo cuadro que el anterior
    q = segno.make(qr, error='m', micro=False)
    matriz = [list(f) for f in q.matrix]
    n = len(matriz)
    lado = zona_qr.width / n
    forma = pagina.new_shape()
    for y, fila in enumerate(matriz):
        x = 0
        while x < n:
            if fila[x]:
                inicio = x
                while x < n and fila[x]:
                    x += 1
                forma.draw_rect(pymupdf.Rect(zona_qr.x0 + inicio * lado, zona_qr.y0 + y * lado, zona_qr.x0 + x * lado, zona_qr.y0 + (y + 1) * lado))
            else:
                x += 1
    forma.finish(fill=TINTA_QR, color=None, width=0)
    forma.commit()

    # 4. Código nuevo, centrado donde estaba el anterior, con el mismo espaciado
    ancho = fuente.text_length(codigo, tam) + espacio * (len(codigo) - 1)
    x = centro - ancho / 2
    escritor = pymupdf.TextWriter(pagina.rect)
    for letra in codigo:
        escritor.append((x, base_y), letra, font=fuente, fontsize=tam)
        x += fuente.text_length(letra, tam) + espacio
    escritor.write_text(pagina, color=MARFIL)
    return viejo


def main():
    entrada, salida, archivo_codigos = sys.argv[1:4]
    ruta_fuente = sys.argv[4] if len(sys.argv) > 4 else 'Montserrat-SemiBold.ttf'
    fuente = pymupdf.Font(fontfile=ruta_fuente)
    por_folio = {c['folio']: c for c in json.load(open(archivo_codigos, encoding='utf-8'))}
    doc = pymupdf.open(entrada)
    for pagina in doc:
        folio = re.search(r'Folio ([A-Z]+-\d+)', pagina.get_text()).group(1)
        c = por_folio[folio]
        viejo = cambiar(pagina, c['codigo'], c['qr'], fuente)
        print(f'{folio}: {viejo} → {c["codigo"]}')
    doc.subset_fonts()
    doc.save(salida, garbage=4, deflate=True)


if __name__ == '__main__':
    main()
