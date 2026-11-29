# Librerías de terceros

Copiadas tal cual de sus paquetes de npm (`npm pack <paquete>@<versión>`), no de un CDN: así la herramienta
solo ejecuta scripts servidos por ella misma y su política de seguridad (CSP del Worker) puede bloquear
cualquier otro. Son idénticas byte a byte a las que antes se cargaban de jsDelivr (comprobado el 2026-11-29).

| Archivo | Paquete | Licencia | Lo usa |
|---|---|---|---|
| `three.module.js` | three@0.170.0 (`build/`) | MIT | Nombres (vista previa 3D) |
| `OrbitControls.js` | three@0.170.0 (`examples/jsm/controls/`) | MIT | Nombres |
| `fflate.module.js` | three@0.170.0 (`examples/jsm/libs/`, fflate) | MIT | Nombres (3MF) y Pedidos (abrir el .zip del chat) |
| `opentype.module.js` | opentype.js@1.3.4 (`dist/`) | MIT | Nombres (letras) |
| `clipper.js` | clipper-lib@6.4.2 | Boost Software License 1.0 | Nombres (contornos) |
| `earcut.min.js` | earcut@2.2.4 (`dist/`) | ISC | Nombres (triangular) |

Para actualizar una: `npm pack <paquete>@<versión>`, sacar el archivo del .tgz y reemplazarlo aquí.
