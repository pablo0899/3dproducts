// Lista de precios del taller: el catálogo de Navidad 2026 (PDF) y la colección del sitio.
// La usan el cotizador (modo "Pedido del catálogo") y la pestaña Pedidos (sugerencias de precio).
//   u      precio por pieza
//   packs  [piezas, precio] de los paquetes; se combinan solos para dar el precio más bajo
//   per    personalizado: lleva nombres, anticipo de 70 % y no tiene cambio
//   nota   lo que ayuda a cotizar (variantes, medidas)
//   figuras  sus piezas se hacen en la pestaña Nombres: en Pedidos lleva lotes de nombres con figura y botón "Generar 3MF"
// Si cambia un precio, se cambia aquí y se vuelve a desplegar la herramienta.
window.CATALOGO_PRISMATIX = [
  {
    grupo: 'Navidad 2026',
    items: [
      { id: 'gb-ornament', n: 'Gingerbread ornaments', u: 45, packs: [[6, 229], [12, 429]], nota: 'Galleta para colgar o tag · 7 a 8 cm' },
      { id: 'gb-personal', n: 'Gingerbread personalizado', u: 59, packs: [[6, 299], [12, 549]], per: true, figuras: 'gingerbread-man', nota: '22 figuras con nombre · 7 a 8 cm' },
      { id: 'esfera-gyro', n: 'Esfera Gyro personalizada', u: 89, per: true, nota: 'Tres aros que giran con el nombre' },
      { id: 'esfera-personal', n: 'Esferas personalizadas', u: 75, packs: [[4, 249], [6, 359]], per: true, nota: 'Pino, focos, tejida o suéter' },
      { id: 'esfera-marco', n: 'Esferas marco para foto', u: 59, packs: [[6, 299], [12, 549]], nota: 'Un solo color · se entregan desarmadas' },
      { id: 'esferas-6', n: 'Esferas lisas · set de 6', u: 249, nota: 'Un solo color por set' },
      { id: 'esferas-12', n: 'Esferas lisas · set de 12', u: 449, nota: 'Un solo color por set' },
      { id: 'sf-moderno', n: 'Sagrada Familia Moderno', u: 220, nota: '10 o 12 cm · mármol o brillante' },
      { id: 'sf-lineas', n: 'Sagrada Familia Líneas', u: 249, nota: '10 o 12 cm' },
      { id: 'sf-minimalista', n: 'Sagrada Familia Minimalista', u: 199, nota: '10 o 12 cm' },
      { id: 'sf-pesebre', n: 'Sagrada Familia Pesebre', u: 249, nota: '7 × 4 × 12 cm' },
      { id: 'pino-moderno', n: 'Pino Moderno', u: 149, nota: 'Hasta 15 cm con estrella' },
      { id: 'pino-geometrico', n: 'Pino Geométrico', u: 149, nota: 'Hasta 15 cm con estrella' },
      { id: 'pino-japandi', n: 'Pino Japandi', u: 169, nota: 'Hasta 15 cm con estrella' },
      { id: 'reno-minimalista', n: 'Reno Minimalista', u: 129, packs: [[3, 319]], nota: 'Hasta 13 cm · set de 3 modelos $319' },
      { id: 'reno-japandi', n: 'Reno Japandi', u: 129, packs: [[2, 239]], nota: 'Hasta 10 cm' },
      { id: 'snowman', n: 'Snowman', u: 139, packs: [[2, 259]], nota: 'Minimalista o Dual · hasta 13 cm' },
      { id: 'cascanueces', n: 'Cascanueces', u: 149, packs: [[2, 279]], nota: 'Detallado o Minimalista · un solo color' },
      { id: 'llaverito-pino', n: 'Llaverito Pino Dumpling', u: 59, packs: [[3, 159], [10, 479]], nota: 'Aprox. 5 cm · un solo color' },
      { id: 'llavero-gb', n: 'Llavero Gingerbread', u: 45, packs: [[10, 399], [20, 749]], nota: 'Aprox. 5 cm' },
      { id: 'llavero-gb-nombre', n: 'Llavero Gingerbread con nombre', u: 55, per: true, nota: 'Aprox. 5 cm' },
      { id: 'clicker-cocoa', n: 'Clickers Hot Cocoa', u: 69, packs: [[3, 189]], nota: 'Aprox. 4 cm · color de taza a elegir' },
      { id: 'xmas-challenge', n: 'Xmas Tree Challenge', u: 349, packs: [[3, 899]], nota: 'Juego de 100 piezas' },
      { id: 'mini-gb', n: 'Mini Gingerbread', u: 25, packs: [[10, 199]], nota: 'Aprox. 2.5 cm' },
      { id: 'aretes', n: 'Aretes navideños (par)', u: 99, packs: [[2, 179]], nota: 'Estrellas, candy cane, galletitas, copitos, pinos, foquitos' },
      { id: 'village-casita', n: 'Gingerbread Village · casita', u: 159, packs: [[3, 429], [6, 799]], nota: 'Se entrega desarmada' },
      { id: 'village-pino', n: 'Gingerbread Village · pino', u: 189, nota: 'Solo suelto' },
      { id: 'village-rueda', n: 'Gingerbread Village · rueda', u: 219, nota: 'Solo suelta' },
      { id: 'village-completa', n: 'Gingerbread Village · aldea completa', u: 1199, nota: '11 piezas' },
    ],
  },
  {
    grupo: 'Colección',
    items: [
      { id: 'mascota', n: 'Tu mascota en miniatura', u: 300, per: true },
      { id: 'funda-mic', n: 'Funda de micrófono con tu logo', u: 220, per: true, nota: 'Dos colores; desde el tercero, +$10 por color' },
      { id: 'llavero-gta', n: 'Llavero GTA VI · Vice City', u: 80 },
      { id: 'llavero-gta-texto', n: 'Llavero GTA VI · Vice City con texto', u: 85, per: true },
      { id: 'soporte-gta', n: 'Soporte para control GTA VI', u: 300 },
    ],
  },
];

// Figuras de la pestaña Nombres (herramientas/figuras/figuras.json) con las palabras que usan los clientes
// para pedirlas. Sirven para leer chats ("los osos", "Casita", "Esferas de cristal") y los renglones
// "Nombre — Figura". Las palabras van sin acentos y en singular.
window.FIGURAS_NOMBRES = [
  { id: 'gingerbread-man', n: 'Hombre de jengibre', s: ['hombre de jengibre', 'muneco de jengibre', 'galleta de jengibre', 'galleta de gengibre', 'galleta', 'galletita', 'jengibre', 'gengibre', 'jenjibre', 'gingerbread', 'gingerbread man'] },
  { id: 'gingerbread-house', n: 'Casita de jengibre', s: ['casita', 'casa', 'casita de jengibre', 'house'] },
  { id: 'christmas-tree', n: 'Árbol', s: ['arbol', 'arbolito', 'pino', 'pinito', 'arbol de navidad', 'tree', 'christmas tree'] },
  { id: 'star', n: 'Estrella', s: ['estrella', 'estrellita', 'star'] },
  { id: 'snowman', n: 'Muñeco de nieve', s: ['muneco de nieve', 'mono de nieve', 'monito de nieve', 'snowman', 'snow man'] },
  { id: 'reindeer', n: 'Reno', s: ['reno', 'renito', 'reindeer'] },
  { id: 'bear', n: 'Osito', s: ['oso', 'osito', 'bear', 'teddy'] },
  { id: 'stocking', n: 'Bota navideña', s: ['bota', 'botita', 'calcetin', 'media', 'stocking', 'sock'] },
  { id: 'santas-sack', n: 'Costal de Santa', s: ['costal', 'saco', 'bolsa', 'costal de santa', 'sack'] },
  { id: 'santa-hat', n: 'Gorro de Santa', s: ['gorro', 'gorrito', 'gorro de santa', 'santa hat', 'hat'] },
  { id: 'bell', n: 'Campana', s: ['campana', 'campanita', 'bell'] },
  { id: 'xmas-pud', n: 'Pudín navideño', s: ['pudin', 'pudding', 'budin'] },
  { id: 'snow-globe', n: 'Esfera de nieve', s: ['esfera de cristal', 'esfera de nieve', 'bola de nieve', 'bola de cristal', 'globo de nieve', 'snow globe', 'snowglobe'] },
  { id: 'round-gift-tag', n: 'Etiqueta redonda', s: ['esfera', 'bola', 'redonda', 'etiqueta redonda'] },
  { id: 'standard-gift-tag', n: 'Etiqueta clásica', s: ['etiqueta', 'tag', 'etiqueta clasica'] },
  { id: 'christmas-candle', n: 'Vela', s: ['vela', 'velita', 'candle'] },
  { id: 'christmas-angel', n: 'Ángel', s: ['angel', 'angelito', 'angelita'] },
  { id: 'mittten', n: 'Guante', s: ['guante', 'manopla', 'mitten'] },
  { id: 'candy-cane', n: 'Bastón de caramelo', s: ['baston', 'caramelo', 'baston de caramelo', 'candy cane'] },
  { id: 'rocking-horse', n: 'Caballito', s: ['caballito', 'caballo', 'caballito de madera', 'rocking horse'] },
  { id: 'sleigh', n: 'Trineo', s: ['trineo', 'sleigh'] },
  { id: 'train', n: 'Tren', s: ['tren', 'trenecito', 'train'] },
  { id: 'sweater-110-mm', n: 'Suéter navideño', s: ['sueter', 'sueter navideno'] },
  { id: 'sweater-plain-110-mm', n: 'Suéter liso', s: ['sueter liso'] },
];
