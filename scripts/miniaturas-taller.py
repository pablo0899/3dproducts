"""Miniaturas de los productos de catalogo.js para la hoja de pedidos del taller (herramientas/productos/<id>.webp).

Las del catálogo de Navidad se recortan de las páginas del PDF (public/navidad/pagina-NN-1240.webp); las de la
colección salen de la primera foto del producto en public/productos/. Cada una es un cuadrado de 240 px.

    python scripts/miniaturas-taller.py

Si se agrega un producto a catalogo.js, se agrega aquí su recorte (o su carpeta de fotos) y se vuelve a correr.
"""
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / 'herramientas' / 'productos'
LADO = 240

# id de catalogo.js → (página del catálogo, x0, y0, x1, y1) en % del ancho y del alto de la página
NAVIDAD = {
    'gb-ornament': (3, 12, 23, 84, 70),
    'gb-personal': (6, 1, 18.5, 99, 75),
    'esfera-gyro': (5, 25, 21, 82, 40),
    'esfera-personal': (5, 8, 38, 92, 87),
    'esfera-marco': (7, 2, 21, 98, 74),
    'esferas-6': (8, 6, 17, 94, 73),
    'esferas-12': (8, 6, 17, 94, 73),
    'sf-moderno': (4, 15, 20, 40, 42),
    'sf-lineas': (4, 55, 20, 80, 43),
    'sf-minimalista': (4, 12, 55, 38, 79),
    'sf-pesebre': (4, 55, 55, 90, 78),
    'pino-moderno': (9, 3, 23, 33, 70),
    'pino-geometrico': (9, 36, 27, 65, 70),
    'pino-japandi': (9, 68, 22, 99, 70),
    'reno-minimalista': (10, 8, 16, 62, 52),
    'reno-japandi': (10, 56, 54, 94, 88),
    'snowman': (11, 40, 22, 92, 54),
    'cascanueces': (11, 10, 59, 52, 98),
    'llaverito-pino': (12, 3, 17, 33, 40),
    'llavero-gb': (12, 38, 28, 96, 63),
    'llavero-gb-nombre': (12, 38, 28, 96, 63),
    'clicker-cocoa': (13, 31, 19, 60, 41),
    'xmas-challenge': (13, 32, 44, 100, 74),
    'mini-gb': (13, 10, 79, 48, 96),
    'aretes': (14, 3, 15, 55, 40),
    'village-casita': (15, 44, 75, 66, 96),
    'village-pino': (15, 70, 36, 94, 51),
    'village-rueda': (15, 23, 31, 44, 50),
    'village-completa': (15, 1, 25, 100, 50),
}

# id de catalogo.js → carpeta de fotos del producto en el sitio
COLECCION = {
    'mascota': 'mascota-en-miniatura',
    'funda-mic': 'microfono-para-creadores',
    'llavero-gta': 'llaveros-vice-city',
    'llavero-gta-texto': 'llaveros-vice-city',
    'soporte-gta': 'soporte-control-gta-vi',
}


def cuadrado(im, caja, fondo):
    """Recorta `caja` (px) exacta y la centra en un cuadrado del color del fondo, sin deformar ni traer lo de al lado."""
    pieza = im.crop(tuple(round(v) for v in caja))
    lado = max(pieza.size)
    lienzo = Image.new('RGB', (lado, lado), fondo)
    lienzo.paste(pieza, ((lado - pieza.width) // 2, (lado - pieza.height) // 2))
    return lienzo.resize((LADO, LADO), Image.LANCZOS)


def main():
    SALIDA.mkdir(parents=True, exist_ok=True)
    paginas = {}
    for id_, (pag, x0, y0, x1, y1) in NAVIDAD.items():
        if pag not in paginas:
            paginas[pag] = Image.open(RAIZ / 'public' / 'navidad' / f'pagina-{pag:02d}-1240.webp').convert('RGB')
        im = paginas[pag]
        w, h = im.size
        caja = (w * x0 / 100, h * y0 / 100, w * x1 / 100, h * y1 / 100)
        cuadrado(im, caja, im.getpixel((5, round((caja[1] + caja[3]) / 2)))).save(SALIDA / f'{id_}.webp', quality=80)
    for id_, carpeta in COLECCION.items():
        im = Image.open(RAIZ / 'public' / 'productos' / carpeta / 'foto-1.webp').convert('RGB')
        lado = min(im.size)
        arriba = round((im.height - lado) * 0.35)   # las fotos son 4:5: se corta más de abajo que de arriba
        im.crop((0, arriba, lado, arriba + lado)).resize((LADO, LADO), Image.LANCZOS).save(SALIDA / f'{id_}.webp', quality=80)
    total = sum(f.stat().st_size for f in SALIDA.glob('*.webp'))
    print(f'{len(NAVIDAD) + len(COLECCION)} miniaturas en {SALIDA} ({total // 1024} KB)')


if __name__ == '__main__':
    main()
