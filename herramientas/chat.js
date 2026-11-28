// Pedidos con nombres: lectura de chats de WhatsApp, figuras escritas a mano ("los osos", "Casita") y precio
// con paquetes. Lo usan Pedidos (importar chat, lotes de nombres) y Nombres (3MF de un pedido).
// No depende de la página: en el navegador queda en window.TallerChat y en Node se prueba con require().
(function (raiz) {
'use strict';

// ── Texto ──
const sinAcentos = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
// Singular aproximado para comparar palabras: "osos" → "oso", "arboles" → "arbol", "munecos" → "muneco"
const singular = (w) => (w.length > 4 && /[lrndzj]es$/.test(w) ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
const normal = (s) => sinAcentos(s).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).filter(Boolean).map(singular).join(' ');

// ── Figuras ──
function indiceFiguras(figuras) {
  // Sinónimos de más largo a más corto: "esfera de cristal" gana sobre "esfera"
  // También el nombre que muestra la página ("Casita de jengibre"), para releer los renglones "Nombre — Figura"
  return figuras.flatMap((f) => [...f.s, f.n].map((s) => ({ id: f.id, s: normal(s) }))).sort((a, b) => b.s.length - a.s.length);
}
// Figura mencionada dentro de un texto ("Los osos" → bear)
function figuraEn(texto, indice) {
  const t = ' ' + normal(texto) + ' ';
  return indice.find((x) => t.includes(' ' + x.s + ' '))?.id || null;
}
// El texto completo es el nombre de una figura ("Muñecos de nieve", "Esferas de cristal")
function esFigura(texto, indice) {
  const t = normal(texto);
  return indice.find((x) => x.s === t)?.id || null;
}

// "Silvia — Casita", "Silvia - casita", "Silvia: Casita" o solo "Silvia"
function leerRenglon(linea, indice) {
  const limpia = String(linea).replace(/^\s*\d+\s*[.)\-:]?\s+/, '').trim();
  if (!limpia) return null;
  const m = limpia.match(/^(.+?)\s*(?:\s[—–-]\s|:|\|)\s*(.+)$/);
  if (m) {
    const fig = esFigura(m[2], indice);
    if (fig) return { nombre: limpiarNombre(m[1]), figura: fig };
  }
  return { nombre: limpiarNombre(limpia) };
}
// Lista de renglones. Si la mayoría trae la figura al final sin guion ("César pino", "Vale muñeco de nieve"), se
// separa en todos; si son pocos, no (así "Miguel Ángel" o "Ana Estrella" en una lista de solo nombres se quedan enteros)
function separarFigura(nombre, indice) {
  const palabras = nombre.split(/\s+/);
  for (let k = 1; k < palabras.length; k++) {
    const fig = esFigura(palabras.slice(k).join(' '), indice);
    if (fig) return { nombre: palabras.slice(0, k).join(' '), figura: fig };
  }
  return null;
}
function leerLista(lineas, indice) {
  const renglones = lineas.map((l) => leerRenglon(l, indice)).filter(Boolean);
  const sinFigura = renglones.filter((r) => !r.figura);
  const separados = sinFigura.map((r) => separarFigura(r.nombre, indice));
  const cuantos = separados.filter(Boolean).length;
  if (cuantos >= 2 && cuantos >= Math.ceil(sinFigura.length * 0.6)) {
    let k = 0;
    return renglones.map((r) => (r.figura ? r : separados[k++] || r));
  }
  return renglones;
}
const limpiarNombre = (s) => String(s).trim().replace(/[.,;]+$/, '').replace(/\s+/g, ' ');

// ── Precio con paquetes: el más bajo para exactamente q piezas ──
function mejorPrecio(prod, q) {
  const packs = [[1, prod.u], ...(prod.packs || [])];
  const costo = [0];
  for (let k = 1; k <= q; k++) {
    costo[k] = Infinity;
    for (const [n, p] of packs) if (n <= k && costo[k - n] + p < costo[k]) costo[k] = costo[k - n] + p;
  }
  return costo[q] ?? 0;
}

// ── Chat de WhatsApp ──
// iPhone:  [11/28/26, 8:59:09 AM] Nora Morelos: texto
// Android: 28/11/26, 8:59 a. m. - Nora Morelos: texto
const CABECERA = /^‎?\[?(\d{1,2})\/(\d{1,2})\/(\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap])?\.?\s*\.?\s*m?\.?\]?\s*(?:[-–]\s*)?([^:]{1,60}?):\s?(.*)$/i;
const NOSOTROS = /^(you|tu|tú|yo|prismatix)$/i;

function mensajes(texto) {
  const lista = [];
  for (const crudo of String(texto).replace(/\r/g, '').split('\n')) {
    const linea = crudo.replace(/[‎‏‪-‮]/g, '');
    const m = linea.match(CABECERA);
    if (m) {
      let h = +m[4];
      if (m[6]) { const pm = m[6].toLowerCase() === 'p'; if (pm && h < 12) h += 12; if (!pm && h === 12) h = 0; }
      lista.push({ a: +m[1], b: +m[2], anio: +m[3] < 100 ? 2000 + +m[3] : +m[3], hora: `${String(h).padStart(2, '0')}:${m[5]}`, de: m[7].trim(), texto: m[8] });
    } else if (lista.length) {
      lista.at(-1).texto += '\n' + linea;
    }
  }
  // Día/mes o mes/día: si algún primer número pasa de 12, va primero el día; si algún segundo pasa de 12, el mes
  const diaPrimero = lista.some((x) => x.a > 12) || !(lista.some((x) => x.b > 12) || /\b[AP]M\b/.test(texto));
  lista.forEach((x) => {
    const [d, mes] = diaPrimero ? [x.a, x.b] : [x.b, x.a];
    x.fecha = `${x.anio}-${String(mes).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    x.nuestro = NOSOTROS.test(x.de) || /prismatix|prism.tix/i.test(x.de);
    x.texto = x.texto.trim();
  });
  return lista.filter((x) => !/^(messages and calls are end-to-end|los mensajes y las llamadas)/i.test(x.texto) && !/^-?\s*messages and calls/i.test(x.de));
}

const NUMERADO = /^\s*(\d{1,3})\s*[.)\-:]?\s+\S/;
const NOTA_PALABRAS = /(manana|semana|lunes|martes|miercoles|jueves|viernes|sabado|domingo|hoy|entrega|para el|para la)/;

function leerChat(texto, { figuras = [], catalogo = [] } = {}) {
  const indice = indiceFiguras(figuras);
  const ms = mensajes(texto);
  const avisos = [];
  const cliente = (() => {
    const cuenta = new Map();
    ms.filter((x) => !x.nuestro).forEach((x) => cuenta.set(x.de, (cuenta.get(x.de) || 0) + 1));
    return [...cuenta.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || '';
  })();
  const delCliente = ms.filter((x) => x.de === cliente);

  // Lotes: listas numeradas del cliente. Si una lista sigue la numeración de la anterior (1-5 y luego 6-11), es la misma
  const lotes = [];
  let pendientes = [];   // notas cortas que hablan del lote que viene ("Próxima semana", "Los osos")
  // Nota de lote: corta y habla de cuándo ("Próxima semana") o, en 3 palabras o menos, de la figura ("Los osos").
  // "La galleta de jengibre por favor" es el producto, no una nota
  const notaCorta = (t) => t.length <= 40 && !t.includes('\n') &&
    (NOTA_PALABRAS.test(normal(t)) || (figuraEn(t, indice) && normal(t).split(' ').length <= 3));
  for (const x of delCliente) {
    const lineas = x.texto.split('\n').map((l) => l.trim()).filter(Boolean);
    const numeradas = lineas.filter((l) => NUMERADO.test(l));
    const figurasLista = lineas.map((l) => esFigura(l, indice));
    if (numeradas.length >= 2 || (numeradas.length === 1 && lineas.length === 1 && lotes.length && +numeradas[0].match(NUMERADO)[1] === lotes.at(-1).ultimo + 1)) {
      const primero = +numeradas[0].match(NUMERADO)[1];
      const nombres = leerLista(numeradas, indice);
      const anterior = lotes.at(-1);
      if (anterior && primero > 1 && primero === anterior.ultimo + 1) {
        anterior.nombres.push(...nombres);
        anterior.ultimo = +numeradas.at(-1).match(NUMERADO)[1];
      } else {
        lotes.push({ notas: pendientes, nombres, ultimo: +numeradas.at(-1).match(NUMERADO)[1], fecha: x.fecha, hora: x.hora });
      }
      pendientes = [];
    } else if (lineas.length >= 2 && figurasLista.filter(Boolean).length >= Math.ceil(lineas.length * 0.7) && lotes.length) {
      // Lista de figuras: se reparte en orden entre los nombres del último lote
      const lote = lotes.at(-1);
      lote.figurasLista = lineas.map((l, i) => ({ texto: l, id: figurasLista[i] }));
    } else if (notaCorta(x.texto)) {
      // "Estos para mañana" habla del lote anterior; lo demás, del siguiente
      if (/^(estos|esos|estas|esas|este|ese|esta|esa)\b/i.test(x.texto) && lotes.length) lotes.at(-1).notas.push(x.texto);
      else pendientes.push(x.texto);
    }
  }

  // Producto: el del catálogo con figuras (gingerbread personalizado) salvo que el chat hable de otro
  const todo = normal(delCliente.map((x) => x.texto).join(' '));
  const conFiguras = catalogo.filter((p) => p.figuras);
  const producto = conFiguras.find((p) => normal(p.n).split(' ').some((w) => w.length > 4 && todo.includes(w))) || conFiguras[0] || null;
  const porDefecto = producto?.figuras || figuras[0]?.id || '';

  const nombreFig = (id) => figuras.find((f) => f.id === id)?.n || id;
  const resultado = lotes.map((l, k) => {
    const notas = l.notas.map((t) => t.replace(/^(estos|esos|estas|esas|este|ese|esta|esa)\s+/i, '').replace(/^\w/, (c) => c.toUpperCase()));
    const figuraNota = l.notas.map((t) => figuraEn(t, indice)).find(Boolean);
    const lote = { titulo: notas.join(' · ') || `Lote ${k + 1}`, figura: figuraNota || porDefecto, nombres: l.nombres };
    if (l.figurasLista) {
      const ids = l.figurasLista.map((f) => f.id).filter(Boolean);
      lote.nombres.forEach((n, i) => { if (!n.figura && ids[i]) n.figura = ids[i]; });
      if (ids.length !== lote.nombres.length) {
        const sobran = l.figurasLista.slice(lote.nombres.length).map((f) => f.texto);
        avisos.push(`${lote.titulo}: ${lote.nombres.length} nombres y ${ids.length} figuras. Se repartieron en orden${sobran.length ? `; sobra: ${sobran.join(', ')}` : '; a los últimos les toca la figura del lote'}. Confírmalo con el cliente.`);
      }
      const noReconocidas = l.figurasLista.filter((f) => !f.id).map((f) => f.texto);
      if (noReconocidas.length) avisos.push(`${lote.titulo}: no reconocí estas figuras: ${noReconocidas.join(', ')}.`);
    } else if (!figuraNota) {
      const sin = lote.nombres.filter((n) => !n.figura).length;
      if (sin === lote.nombres.length) avisos.push(`${lote.titulo}: el chat no dice qué figura; se puso ${nombreFig(lote.figura)}. Cámbiala si no es.`);
      else if (sin) avisos.push(`${lote.titulo}: ${sin} ${sin === 1 ? 'nombre no trae' : 'nombres no traen'} figura; se puso ${nombreFig(lote.figura)}.`);
    }
    // Solo cuando la figura venía pegada al nombre ("César pino"), no cuando llegó en una lista aparte
    if (!l.figurasLista && lote.nombres.some((n) => n.figura)) {
      avisos.push(`${lote.titulo}: leí la figura de cada nombre (${lote.nombres.slice(0, 3).map((n) => `${n.nombre} → ${nombreFig(n.figura || lote.figura)}`).join(', ')}…). Revisa que ningún apellido se haya tomado como figura.`);
    }
    return lote;
  });

  const piezas = resultado.reduce((s, l) => s + l.nombres.length, 0);
  const total = producto ? mejorPrecio(producto, piezas) : 0;

  // Entrega: "mañana" a partir del día del mensaje con la lista
  let entrega = '';
  const conManana = lotes.find((l) => l.notas.some((t) => /mañana|manana/i.test(t)));
  if (conManana) {
    const d = new Date(conManana.fecha + 'T12:00:00');
    d.setDate(d.getDate() + 1);
    entrega = d.toISOString().slice(0, 10);
    avisos.push(`Entrega puesta para ${entrega} porque un lote dice "mañana". Los demás lotes llevan su fecha en el nombre del lote.`);
  }

  // Pago: un mensaje del cliente con el mismo monto del total (ej. "$1,647" junto al comprobante)
  let pago = null;
  if (total) {
    const msg = [...delCliente].reverse().find((x) => (x.texto.match(/\$\s?[\d,]+(?:\.\d+)?/g) || []).some((m) => +m.replace(/[$,\s]/g, '') === total));
    if (msg) {
      pago = { fecha: msg.fecha, monto: total, metodo: 'transferencia' };
      avisos.push(`Se registró un pago de $${total.toLocaleString('es-MX')} (mensaje del ${msg.fecha} ${msg.hora}). Confírmalo con el comprobante.`);
    }
  }

  // Contacto no guardado: WhatsApp exporta el número en lugar del nombre
  let telefono = '';
  let nombreCliente = cliente;
  if (/^\+?[\d\s()-]{8,}$/.test(cliente)) {
    telefono = cliente.replace(/\D/g, '').slice(-10);
    nombreCliente = '';
    avisos.unshift('El chat no trae el nombre del cliente, solo su número: escríbelo arriba.');
  }

  return { cliente: nombreCliente, telefono, fecha: ms[0]?.fecha || '', producto, lotes: resultado, piezas, total, entrega, pago, avisos, mensajes: ms.length };
}

const api = { leerChat, mensajes, leerRenglon, leerLista, figuraEn, esFigura, indiceFiguras, mejorPrecio, normal };
raiz.TallerChat = api;
})(typeof window !== 'undefined' ? window : globalThis);
