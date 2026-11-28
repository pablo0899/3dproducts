// Catálogo de Navidad (versión web del PDF hecho en Canva).
// Cada página es una imagen en public/navidad/pagina-NN-{720,1240}.webp.
// Los `pedidos` son los botones "Ordena aquí" de esa página: `zona` es la posición del botón
// en la imagen, en % (x, y, ancho, alto), tomada de los enlaces del PDF.
// Si el PDF cambia, se regeneran con `python scripts/catalogo-navidad.py <pdf> public/navidad`,
// que imprime las zonas nuevas.

export const CATALOGO_NAVIDAD = {
  titulo: 'Catálogo de Navidad 2026',
  pdf: '/navidad/catalogo-navidad-prismatix-2026.pdf',
  pdfPeso: '3.3 MB',
  portada: '/navidad/pagina-01-720.webp',
};

export interface Pedido {
  nombre: string;
  zona: [number, number, number, number];
}

export interface Pagina {
  n: number;
  /** Nombre corto para el índice; vacío = no aparece en el índice */
  seccion: string;
  alt: string;
  pedidos: Pedido[];
}

export const PAGINAS: Pagina[] = [
  {
    n: 3,
    seccion: 'Gingerbread',
    alt: 'Gingerbread ornaments: galletas de jengibre decoradas con orificio para colgar como esfera o como tag en regalos. Aprox. 7 a 8 cm. $45 c/u, 6 por $229, 12 por $429.',
    pedidos: [{ nombre: 'los Gingerbread ornaments', zona: [76.35, 76.74, 11.09, 1.51] }],
  },
  {
    n: 4,
    seccion: 'Sagrada Familia',
    alt: 'Sagrada Familia en cuatro estilos: Moderno $220 y Líneas $249 (10 o 12 cm), Minimalista $199 (10 o 12 cm) y Pesebre $249 (7 × 4 × 12 cm). Pregunta por efecto mármol o brillante.',
    pedidos: [
      { nombre: 'la Sagrada Familia Moderno', zona: [30.11, 48.17, 9.58, 1.34] },
      { nombre: 'la Sagrada Familia Líneas', zona: [80.13, 48.17, 9.58, 1.34] },
      { nombre: 'la Sagrada Familia Minimalista', zona: [30.11, 82.55, 9.58, 1.34] },
      { nombre: 'la Sagrada Familia Pesebre', zona: [80.13, 82.55, 9.58, 1.34] },
    ],
  },
  {
    n: 5,
    seccion: 'Esferas con nombre',
    alt: 'Esferas personalizables con nombre: Gyro $89; pino, focos, tejida y suéter $75 c/u, 4 por $249, 6 por $359. Pregunta por colores y tipografías.',
    pedidos: [
      { nombre: 'la esfera Gyro personalizada', zona: [5.54, 32.88, 10.33, 1.43] },
      { nombre: 'las esferas personalizadas (pino, focos, tejida o suéter)', zona: [45.48, 89.04, 11.09, 1.51] },
    ],
  },
  {
    n: 6,
    seccion: '',
    alt: 'Gingerbread personalizables: 22 galletas de jengibre con tu nombre, para colgar o usar como tag. Aprox. 7 a 8 cm. $59 c/u, 6 por $299, 12 por $549.',
    pedidos: [{ nombre: 'el Gingerbread personalizado', zona: [76.35, 76.74, 11.09, 1.51] }],
  },
  {
    n: 7,
    seccion: 'Esferas marco',
    alt: 'Esferas marco para tu fotografía: reno, campana, casita, corazón, gorro y corona. Un solo color, se entregan desarmadas y son fáciles de armar. $59 c/u, 6 por $299, 12 por $549.',
    pedidos: [{ nombre: 'las esferas marco para foto', zona: [78.49, 79.42, 11.09, 1.51] }],
  },
  {
    n: 8,
    seccion: '',
    alt: 'Esferas con relieve, un solo color por set. Set de 6 $249, set de 12 $449.',
    pedidos: [{ nombre: 'las esferas lisas (set de 6 o 12)', zona: [44.48, 88.15, 11.09, 1.51] }],
  },
  {
    n: 9,
    seccion: 'Pinos',
    alt: 'Pinos de hasta 15 cm con estrella: Moderno $149, Geométrico $149 y Japandi $169. Varios colores.',
    pedidos: [
      { nombre: 'el Pino Moderno', zona: [11.72, 83.77, 11.84, 1.51] },
      { nombre: 'el Pino Geométrico', zona: [44.1, 83.77, 11.84, 1.51] },
      { nombre: 'el Pino Japandi', zona: [76.48, 83.77, 11.84, 1.51] },
    ],
  },
  {
    n: 10,
    seccion: 'Renos y más',
    alt: 'Renos: Minimalista hasta 13 cm, $129 c/u o set de 3 modelos $319; Japandi hasta 10 cm, $129 c/u o 2 por $239.',
    pedidos: [
      { nombre: 'el set de Renos Minimalista', zona: [73.08, 50.55, 11.09, 1.51] },
      { nombre: 'el Reno Japandi', zona: [40.44, 77.9, 11.09, 1.51] },
    ],
  },
  {
    n: 11,
    seccion: '',
    alt: 'Snowman Minimalista y Dual de hasta 13 cm, $139 c/u o 2 por $259. Cascanueces Detallado y Minimalista de hasta 12 cm, un solo color, $149 c/u o el par $279.',
    pedidos: [
      { nombre: 'el Snowman', zona: [12.85, 43.96, 11.09, 1.51] },
      { nombre: 'el Cascanueces', zona: [61.86, 87.97, 11.09, 1.51] },
    ],
  },
  {
    n: 12,
    seccion: 'Llaveros',
    alt: 'Llaveros: Llaverito Pino Dumpling de aprox. 5 cm, $59 c/u, 3 por $159, 10 por $479. Gingerbread de aprox. 5 cm, $45 c/u, con nombre $55, 10 por $399, 20 por $749.',
    pedidos: [
      { nombre: 'el Llaverito Pino Dumpling', zona: [60.6, 19.91, 11.09, 1.51] },
      { nombre: 'el Llavero Gingerbread', zona: [13.36, 59.21, 9.58, 1.34] },
    ],
  },
  {
    n: 13,
    seccion: 'Juegos',
    alt: 'Juegos y juguetes: Clickers Hot Cocoa de aprox. 4 cm, $69 c/u o 3 por $189; Xmas Tree Challenge, juego de 100 piezas, $349 o 3 juegos por $899; Mini Gingerbread de 2.5 cm, $25 c/u o 10 por $199.',
    pedidos: [
      { nombre: 'los Clickers Hot Cocoa', zona: [65.77, 39.86, 11.09, 1.51] },
      { nombre: 'el Xmas Tree Challenge', zona: [24.44, 42.01, 10.33, 1.43] },
      { nombre: 'los Mini Gingerbread', zona: [84.04, 92.96, 10.21, 1.43] },
    ],
  },
  {
    n: 14,
    seccion: 'Aretes',
    alt: 'Aretes navideños: estrellas, candy cane, galletitas, copitos, pinos y foquitos mix-&-match. $99 el par, 2 pares $179.',
    pedidos: [{ nombre: 'los aretes navideños', zona: [79.5, 88.5, 11.09, 1.51] }],
  },
  {
    n: 15,
    seccion: 'Aldea',
    alt: 'Gingerbread Village, arma tu aldea: casitas de 7 × 5 × 7 cm que se entregan desarmadas. $159 c/u, 3 por $429, 6 por $799; pino $189 y rueda $219 solo sueltos; aldea completa de 11 piezas $1,199.',
    pedidos: [{ nombre: 'la Gingerbread Village', zona: [9.58, 69.44, 11.09, 1.51] }],
  },
  {
    n: 16,
    seccion: '',
    alt: '¿Quieres un diseño que no está en el catálogo? Mándanos un mensaje y te cotizamos. Felices fiestas te desea Prismatix.',
    pedidos: [{ nombre: '', zona: [42.21, 51.17, 15.62, 1.51] }],
  },
];

// "Tu guía para este catálogo" (página 2 del PDF) va como texto: en la imagen la letra queda
// muy chica en el teléfono.
export const GUIA = [
  { titulo: '¿Cómo pido?', texto: 'Toca «Ordena aquí» en la pieza que te guste. Se abre WhatsApp con el mensaje listo: solo dale enviar.' },
  { titulo: 'Colores', texto: 'Cada página muestra los colores disponibles. Si no aparecen, la pieza puede ir en cualquier color.' },
  { titulo: 'Precios', texto: 'Son por pieza. Si hay precio por paquete, viene junto a la pieza.' },
  { titulo: 'Personalizados', texto: 'Solo bajo pedido. Tardan de 3 a 5 días hábiles. Si agregas piezas después, cuentan como pedido nuevo.' },
  { titulo: 'Pago', texto: 'Apartas con 50 % de anticipo (70 % en personalizados). El resto se paga al entregar en persona, o antes de enviar a domicilio.' },
  { titulo: 'Cancelaciones y cambios', texto: 'Ya iniciada la producción no hay cancelaciones y el anticipo no se reembolsa. Los personalizados no tienen cambio. Si tu pieza llega con un defecto de fabricación, avísanos al recibirla y la reponemos.' },
];

export function mensajeNavidad(nombre: string) {
  const verbo = /^(los|las)\s/.test(nombre) ? 'interesan' : 'interesa';
  return nombre
    ? `¡Hola Prismatix! Me ${verbo} ${nombre} del catálogo de Navidad.`
    : '¡Hola Prismatix! Quiero cotizar un diseño especial que no está en el catálogo de Navidad.';
}

/** Texto corto del botón: "Sagrada Familia Moderno" a partir de "la Sagrada Familia Moderno" */
export function etiquetaPedido(nombre: string) {
  const sin = nombre.replace(/^(el|la|los|las)\s+/, '').replace(/\s*\(.*\)$/, '');
  return sin.charAt(0).toUpperCase() + sin.slice(1);
}
