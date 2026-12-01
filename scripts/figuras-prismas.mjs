// Rehace la base y el glaseado de cada figura de herramientas/figuras como prismas limpios.
//
// Por qué: scripts/figuras.py simplifica las mallas juntando vértices a 0.1 mm. Eso deja las paredes con
// quiebres y costuras (aristas repetidas, triángulos doblados) y ElegooSlicer, al laminar, avisaba "tiene
// regiones flotantes / voladizo flotante" en varias figuras (muñeco de nieve, casita, ángel, esfera…).
// Las figuras son extrusiones planas (la base de 0 a altoBase y el glaseado de altoBase a altoTotal), así
// que aquí se toma la silueta de cada parte (unión de sus triángulos vistos desde arriba) y se vuelve a
// extruir con la misma función que el nombre: malla cerrada y paredes rectas. El glaseado se recorta a la
// silueta de la base para que ningún pedazo quede en el aire.
//
// Uso (desde la raíz): node scripts/figuras-prismas.mjs herramientas/figuras
// Sobrescribe los .bin.gz y actualiza figuras.json. Se puede correr otra vez sin problema.
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import vm from 'vm';
import { fileURLToPath, pathToFileURL } from 'url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const herr = path.join(raiz, 'herramientas');
globalThis.self = globalThis;
for (const f of ['vendor/clipper.js', 'vendor/earcut.min.js']) vm.runInThisContext(fs.readFileSync(path.join(herr, f), 'utf8'));
const { extruir, leerFigura } = await import(pathToFileURL(path.join(herr, 'nombres.js')));
const C = globalThis.ClipperLib;

const ESC = 10000;        // Clipper trabaja con enteros: 0.1 µm
const LIMPIAR = 0.01;     // mm: puntos más cercanos que esto se quitan del contorno
const CERRAR = 0.03;      // mm: cierra rendijas que dejó la simplificación entre triángulos vecinos

const aEntero = (x, y) => ({ X: Math.round(x * ESC), Y: Math.round(y * ESC) });

// Silueta vista desde arriba: unión de todos los triángulos que no son pared
function silueta({ pos, tri }) {
  const caminos = [];
  for (let t = 0; t < tri.length; t += 3) {
    const p = [0, 1, 2].map((k) => aEntero(pos[tri[t + k] * 3], pos[tri[t + k] * 3 + 1]));
    const a = (p[1].X - p[0].X) * (p[2].Y - p[0].Y) - (p[1].Y - p[0].Y) * (p[2].X - p[0].X);
    if (Math.abs(a) < 1) continue;
    caminos.push(a > 0 ? p : p.reverse());
  }
  const c = new C.Clipper();
  c.AddPaths(caminos, C.PolyType.ptSubject, true);
  const u = new C.Paths();
  c.Execute(C.ClipType.ctUnion, u, C.PolyFillType.pftNonZero, C.PolyFillType.pftNonZero);
  // Cierre morfológico: crece y encoge lo mismo, así se van las rendijas sin cambiar la orilla
  const o = new C.ClipperOffset();
  o.AddPaths(u, C.JoinType.jtMiter, C.EndType.etClosedPolygon);
  const mas = new C.Paths();
  o.Execute(mas, CERRAR * ESC);
  const o2 = new C.ClipperOffset();
  o2.AddPaths(mas, C.JoinType.jtMiter, C.EndType.etClosedPolygon);
  const fin = new C.Paths();
  o2.Execute(fin, -CERRAR * ESC);
  return C.Clipper.CleanPolygons(fin, LIMPIAR * ESC);
}

function operar(tipo, a, b) {
  const c = new C.Clipper();
  c.AddPaths(a, C.PolyType.ptSubject, true);
  if (b) c.AddPaths(b, C.PolyType.ptClip, true);
  const arbol = new C.PolyTree();
  c.StrictlySimple = true;
  c.Execute(tipo, arbol, C.PolyFillType.pftNonZero, C.PolyFillType.pftNonZero);
  return arbol;
}

// PolyTree → [{ exterior, huecos }] en mm, sin pedacitos de menos de 0.05 mm²
function piezas(arbol) {
  const aMm = (p) => p.map((v) => [v.X / ESC, v.Y / ESC]);
  const area = (p) => Math.abs(C.Clipper.Area(p)) / (ESC * ESC);
  const out = [];
  const recorrer = (nodo) => {
    for (const hijo of nodo.Childs()) {
      if (hijo.IsHole()) continue;
      if (area(hijo.Contour()) >= 0.05) {
        out.push({ exterior: aMm(hijo.Contour()), huecos: hijo.Childs().filter((h) => area(h.Contour()) >= 0.05).map((h) => aMm(h.Contour())) });
      }
      for (const h of hijo.Childs()) recorrer(h);
    }
  };
  recorrer(arbol);
  return out;
}

const carpeta = path.resolve(process.argv[2] || path.join(herr, 'figuras'));
const rutaJson = path.join(carpeta, 'figuras.json');
const doc = JSON.parse(fs.readFileSync(rutaJson, 'utf8'));
for (const fig of doc.figuras) {
  const archivo = path.join(carpeta, fig.id + '.bin.gz');
  const buf = zlib.gunzipSync(fs.readFileSync(archivo));
  const datos = leerFigura(fig, buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length));
  const sBase = silueta(datos.base);
  const base = extruir(piezas(operar(C.ClipType.ctUnion, sBase)), 0, fig.altoBase);
  let adornos = { pos: new Float32Array(0), tri: new Uint32Array(0) };
  if (datos.adornos.tri.length) {
    // El glaseado solo donde hay galleta debajo
    adornos = extruir(piezas(operar(C.ClipType.ctIntersection, silueta(datos.adornos), sBase)), fig.altoBase, fig.altoTotal);
  }
  const antes = [fig.base[1], fig.adornos[1]];
  fig.base = [base.pos.length / 3, base.tri.length / 3];
  fig.adornos = [adornos.pos.length / 3, adornos.tri.length / 3];
  const bin = Buffer.concat([base.pos, base.tri, adornos.pos, adornos.tri].map((a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength)));
  fs.writeFileSync(archivo, zlib.gzipSync(bin, { level: 9 }));
  console.log(`${fig.id}: triángulos base ${antes[0]} → ${fig.base[1]}, glaseado ${antes[1]} → ${fig.adornos[1]}`);
}
fs.writeFileSync(rutaJson, JSON.stringify(doc, null, 1));
