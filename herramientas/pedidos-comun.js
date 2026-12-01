'use strict';
// Reglas que comparten Pedidos y Agenda: fechas, días hábiles, el plazo de 3 a 5 días hábiles y las piezas hechas.
// Se carga como script normal (no módulo), así que estas constantes quedan disponibles en el script de cada página.
// Si cambia una regla (un día festivo, el plazo), se cambia aquí y aplica en las dos pestañas.

const copia = (o) => JSON.parse(JSON.stringify(o));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const nuevoId = (p = 'p') => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const num = (v) => { const n = parseFloat(String(v ?? '').replace(/[$,\s]/g, '')); return Number.isFinite(n) ? n : 0; };

// ── Fechas (siempre "AAAA-MM-DD" en hora local) ──
const isoDe = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hoyISO = () => isoDe(new Date());
const aFecha = (iso) => { const [a, m, d] = iso.split('-').map(Number); return new Date(a, m - 1, d); };
const diasHasta = (iso) => Math.round((aFecha(iso) - aFecha(hoyISO())) / 86400000);
const fechaCorta = (iso) => aFecha(iso).toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' });
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fechaMini = (iso) => { const d = aFecha(iso); return `${d.getDate()} ${MESES[d.getMonth()]}`; };

// ── Días hábiles: de lunes a viernes, sin los días de descanso obligatorio de la Ley Federal del Trabajo (art. 74) ──
function lunesN(anio, mes, n) {   // el n-ésimo lunes del mes (mes 0-11)
  const d = new Date(anio, mes, 1);
  d.setDate(1 + ((8 - d.getDay()) % 7) + (n - 1) * 7);
  return isoDe(d);
}
const feriados = new Map();
function esFeriado(iso) {
  const anio = Number(iso.slice(0, 4));
  if (!feriados.has(anio)) {
    const f = new Set([`${anio}-01-01`, `${anio}-05-01`, `${anio}-09-16`, `${anio}-12-25`, lunesN(anio, 1, 1), lunesN(anio, 2, 3), lunesN(anio, 10, 3)]);
    if ((anio - 2024) % 6 === 0) f.add(`${anio}-10-01`);   // cambio de Poder Ejecutivo federal
    feriados.set(anio, f);
  }
  return feriados.get(anio).has(iso);
}
const esHabil = (iso) => { const d = aFecha(iso).getDay(); return d !== 0 && d !== 6 && !esFeriado(iso); };
const diaSiguiente = (iso) => { const d = aFecha(iso); d.setDate(d.getDate() + 1); return isoDe(d); };
// El día del anticipo no cuenta: el plazo empieza el siguiente día hábil
function sumarHabiles(iso, n) {
  let d = iso;
  while (n > 0) { d = diaSiguiente(d); if (esHabil(d)) n--; }
  return d;
}
// Días hábiles después de `desde` y hasta `hasta` (incluido)
function habilesEntre(desde, hasta) {
  let n = 0;
  for (let d = diaSiguiente(desde); d <= hasta; d = diaSiguiente(d)) if (esHabil(d)) n++;
  return n;
}

// ── Plazo: corre desde el anticipo (el primer pago con monto). Meta: 3 días hábiles; límite: 5 ──
const PLAZO_META = 3, PLAZO_LIMITE = 5;
const fechaAnticipo = (p) => (p.pagos || []).filter((x) => num(x.monto) > 0 && x.fecha).map((x) => x.fecha).sort()[0] || '';

// ── Piezas hechas de cada producto (0 … cantidad), para saber qué falta por hacer ──
const activo = (p) => p.estado !== 'entregado' && p.estado !== 'cancelado';
const cantidadDe = (i) => Math.max(1, Math.round(num(i.cantidad)) || 1);
const hechasDe = (i) => Math.min(cantidadDe(i), Math.max(0, Math.round(num(i.hechas)) || 0));
// Un renglón con precio negativo ("Descuento (se cerró en $2,200)") es un ajuste, no una pieza que hacer
const seHace = (i) => num(i.precio) >= 0;
const faltanDe = (i) => (seHace(i) ? cantidadDe(i) - hechasDe(i) : 0);
const faltan = (p) => (p.items || []).reduce((s, i) => s + faltanDe(i), 0);
// El estado sigue a lo hecho: la primera pieza pasa "Por empezar" a "En proceso", con todo hecho queda "Listo",
// y si se desmarca algo de un pedido listo regresa a "En proceso". Entregado y cancelado no se tocan
function estadoPorHechas(p) {
  if (!['nuevo', 'proceso', 'listo'].includes(p.estado)) return p.estado;
  if (!faltan(p)) return 'listo';
  return (p.items || []).some((x) => seHace(x) && hechasDe(x) > 0) || p.estado === 'listo' ? 'proceso' : p.estado;
}
