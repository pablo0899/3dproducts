# Contexto del proyecto: Prismatix (catálogo de productos)

Sitio web para mostrar un catálogo de productos. Cada producto tiene fotos y, opcionalmente, un modelo que el visitante puede girar en 360°, acercar y ver en realidad aumentada. Tiene que ser **fácil de mantener** (sin base de datos ni panel de administración) y verse bien **primero en celular**.

**Orden de este archivo:** Marca · Contacto · Identidad visual · Stack · Estructura del sitio · Esquema de producto · Catálogo y temporada · Decisiones y convenciones · Comandos · Despliegue · Dominio · Seguridad · Herramienta del taller · Historial de decisiones · Pendientes.

## Marca

- **Nombre:** "Prismatix" (antes "Prismatika"). **Descriptor:** "Estudio creativo · Xalapa". **Eslogan:** "Ideas que se vuelven reales." **Cierre:** "Más que objetos, son historias en forma de arte." Todo se define en `src/config.ts` (`SITIO`).
- **Esencia:** "Creemos que la imaginación también se puede tocar." Es un estudio creativo que transforma ideas en objetos únicos, personalizados y llenos de significado. Los seis valores (`ESENCIA` en `src/config.ts`) son Creatividad sin límites, Personalización real, Objetos de autor, Exploración y colección, Conexión emocional, y Xalapa y el mundo.
- **Personalidad:** el Mago + el Aventurero. Creativa, soñadora, curiosa, audaz, sofisticada, cálida, ecléctica, mística, cercana, coleccionista de historias.
- **Tono de voz:** inspirador, cercano, poético, auténtico y seguro; juguetón sin perder lo sofisticado. Se habla de tú. Frases de referencia: "Objetos que guardan lo que amas.", "Xalapa también se colecciona."
- **Giro:** objetos personalizados y de colección. Las líneas (`CATEGORIAS`) son Mascotas, Figuras personalizadas, Fandom deportivo, Souvenirs, Juegos de mesa y Para creadores (ícono `microfono`), más la línea de temporada **Navidad** (ícono `pino`, `temporada: 'navidad'`; pedido del usuario, 2026-11-28: los productos navideños van ahí y no en las líneas de siempre). Su pastilla en el filtro, su acceso en la portada y su opción en el formulario llevan `.solo-navidad`. El `categoria` de cada producto debe coincidir con uno de esos nombres.
- **Qué no somos:** la lámina de identidad traía una sección "Experiencia de marca" que mencionaba partes de coches. **Es incorrecta y se ignora.** No se ofrecen autopartes ni nada automotriz.
- **Regla principal:** los textos públicos **nunca** dicen que los productos son impresos en 3D. Evitar "impresión", "impreso", "capa por capa", "filamento", "PLA", "PETG" y "3D" visible (usar "360°"). Esto aplica a los títulos, las descripciones, los materiales y los alt de las imágenes. La lámina dice "arte, tecnología y diseño"; en el sitio se usa "arte y diseño".
- **Materiales:** se describen por el beneficio o el acabado ("Acabado mate pintado a mano", "Plástico de alta resistencia", "Acabado sedoso").
- **Pedidos personalizados:** "¿Tienes una idea, un recuerdo o un personaje que quieras tener en tus manos? Cuéntanos y lo hacemos real."
- Los nombres de archivos y componentes internos (`Visor3D`, `modelo.glb`) pueden decir 3D porque el visitante no los ve.

## Contacto y llamados a la acción

- **Prioridad de contacto (decisión del usuario, 2026-10-18; reemplaza la del 2026-10-17):** 1) WhatsApp, 2) Instagram, 3) Facebook y 4) el correo al final. Está en un solo lugar: `canales(asunto, mensaje)` en `src/utils.ts`. El primero es el botón principal en todas las secciones; los demás van como secundarios o en texto. Instagram abre el DM (`ig.me/m/<usuario>`) y Facebook la página. Como no aceptan mensaje prellenado, al hacer clic se copia el mensaje al portapapeles (`data-copiar`) y un aviso dice "Pégalo en el chat". El script y el aviso están en `Base.astro`; el formulario los usa con el evento `copiar-mensaje`.
- **Correo oficial:** `hola@prismatix.mx` (`SITIO.email`). Es la última opción. Cloudflare Email Routing lo reenvía a `prismatixalapa@gmail.com`, y Gmail responde como `hola@` con "Enviar como" (SMTP de Gmail con una contraseña de aplicación).
- **Redes:** Instagram `@prismatix.mx` (`SITIO.instagram`) y Facebook (`SITIO.facebook`, `facebook.com/profile.php?id=61595064758804`). No se pudo comprobar `m.me/<id>` sin sesión; si se confirma que abre Messenger, conviene usarlo como URL del chat. Si una URL queda vacía, su enlace no se muestra.
- **WhatsApp:** `SITIO.whatsapp` es `5212281012396` y `SITIO.whatsappVisible` ("228 101 2396"; antes 221 344 1015, cambió el 2026-11-26) es como se muestra; en el pie va en grande con su ícono. Abre `wa.me` con el mensaje prellenado. Si se vacía, sus botones desaparecen y Instagram pasa a ser el principal.
- **Página de producto:** botón principal "Lo quiero · Escríbenos por WhatsApp" + Instagram y Facebook como secundarios. **No se ofrece el correo** ahí (el usuario lo pidió), salvo que sea el único canal.
- **Nombre de la acción:** el usuario **no quiere "Agenda tu idea"**. Se usa **"Cuéntanos tu idea"** en los botones y **"Dale forma a tu idea"** como título de la sección. Otros textos de la familia: "Lo quiero · Escríbenos", "¿Lo quieres con tu toque? Personalízalo →".
- **Patrón** (inspirado en una página de referencia que repite "agendar cita" en cada sección): un solo destino para todos los llamados, la sección `#tu-idea` (`TuIdea.astro`). Aparece en:
  1. La cabecera: botón "Cuéntanos tu idea" desde 768 px. En teléfonos el botón va en una barra fija abajo (`.barra-accion` en `Base.astro`, al alcance del pulgar) y arriba solo queda el enlace "Colección". La barra se esconde cuando se ven `#tu-idea` o el pie, y la página de producto no la lleva (`<Base barra={false}>`).
  2. La portada: "Cuéntanos tu idea" (principal) + "Ver la colección" (secundario).
  3. Después de Esencia, como enlace de texto.
  4. Después del catálogo: `Llamado.astro` ("¿No está lo que buscas? Lo creamos para ti.").
  5. En cada producto: "Lo quiero · Escríbenos por Instagram" (copia un mensaje con el producto y su URL), "Escríbenos por Facebook", "¿Prefieres el correo?", "Personalízalo" y un `Llamado` al final.
  6. El pie: `@prismatix.mx` en grande, botón "Escríbenos por Instagram", Facebook y el correo en pequeño.
- **`TuIdea.astro`:** tres pasos (Cuéntanos tu idea → Te enviamos una propuesta → La hacemos real) y un formulario con nombre, línea (de `CATEGORIAS` + "Otra idea"), idea, fecha y teléfono opcional. **No hay backend:** al enviar, el JS arma el mensaje; con "Enviar por Instagram/Facebook" lo copia y abre el chat, y con "Prefiero enviarlo por correo" arma un `mailto:` (`wa.me` si hay WhatsApp). Los inputs usan 16 px para evitar el zoom automático del iPhone.
- **`Llamado.astro`:** banda terciopelo con título en cursiva, botón "Escríbenos por Instagram" y "O por Facebook o correo". Props: `titulo`, `texto`, `asunto` (del correo) y `mensaje` (lo que se copia o prellena).
- **Utilidades:** `enlaceCorreo(asunto, cuerpo)` en `src/utils.ts`.

## Identidad visual: "Electric Velvet × Sunset Artifact"

La fuente es la lámina "Mapa de marca Prismatix" (imagen `identidad.jpg` del usuario, no está en el repositorio).

- **Paleta** (variables en `src/styles/global.css`):
  - Plum Night `#3A243B`: color insignia, fondo oscuro y texto principal
  - Deep Plum `#552B61`: profundidad, íconos
  - Berry Magenta `#D83A6B`: acento (degradados, brillos). Para texto y botones se usa `--berry-texto` `#C22F5D` (5.27:1 sobre ivory) y `--berry-hover` `#A8264F`, porque el original da 4.29:1
  - Terracotta Warm `#C25E3B`: segundo color insignia. Para texto (precios, énfasis en cursiva) se usa `--terracota-texto` `#AE4F2F` (5.13:1), porque el original da 4.10:1
  - Burnt Orange `#E07A5F`
  - Soft Rose `#F4B6C2`
  - Ivory Dust `#FDFBF7`: fondo general y texto sobre oscuro
  - Electric Pink `#FF2E93`: es el "wild card" y **solo** se usa para colecciones especiales, lanzamientos y colaboraciones. Hoy solo está en la etiqueta "Edición limitada" (`.edicion-limitada` en `global.css`): ciruela con texto ivory, y el rosa en el destello ✦ y la orilla, porque rosa sobre claro no llega a 4.5:1 en letra chica.
- **Estructura visual:** editorial. El fondo general es ivory con tarjetas blancas. La portada y el pie son bloques oscuros "terciopelo" (`.seccion-oscura`, `--fondo-terciopelo`: ciruela con resplandores berry y naranja). Ya no hay neón ni rejilla. Solo tema claro.
- **Tipografía** (Google Fonts en `Base.astro`):
  - Playfair Display (serif): titulares y frases en cursiva
  - Montserrat (sans): textos, apoyo y el wordmark del logo
  - Rótulos (`.titulo-seccion`, `.etiqueta`): mayúsculas pequeñas con espaciado de letras. Botones y navegación van en frase normal ("Cuéntanos tu idea"). Ningún texto mide menos de 11 px (la `.etiqueta` mide 12 px)
- **Isotipo oficial:** una cinta satinada en forma de triángulo (tipo Möbius) en morado, berry y naranja. El original es `isotipo.jpeg` del usuario (1254 px, sobre fondo negro, no está en el repositorio). Los archivos derivados están en `public/marca/`:
  - `isotipo.webp` / `isotipo.png`: 640 px con fondo transparente
  - `isotipo-96.webp`: para el logo y el pie
  - `favicon.png` (64 px) y `apple-touch-icon.png` (180 px, sobre Plum Night)
  - `og.jpg`: imagen para compartir en redes (1200×630); es el `og:image` por defecto
  - Se generan con `python scripts/isotipo.py <isotipo.jpeg> public/marca` (PIL + numpy + scipy): recorta la cinta, vuelve transparente el negro conectado con el fondo (exterior y hueco central) y rellena las manchas oscuras internas para que las sombras moradas no queden con huecos. Si llega una versión vectorial o PNG transparente oficial, conviene reemplazar estos archivos con ella.
- **Logotipo** (`Logo.astro`): isotipo (34 px, 28 px en móvil) + wordmark "PRISMΛTIX" en **sans (Montserrat)** con espaciado: "PRISM" y "TIX" en el mismo grosor regular (400); hasta el 2026-11-28 "TIX" iba en delgado (200) y el usuario pidió que fueran iguales. La "A" es una **lambda mayúscula (Λ)** dibujada en SVG, con la pierna izquierda regular y la derecha delgada, en degradado berry → naranja → rosa. La prop `claro` sirve para fondos oscuros.
- **Elementos gráficos:**
  - Destello de 4 puntas (`Destello.astro`)
  - Portada (`.prisma`): el isotipo grande flotando con haces de luz (CSS) y un destello. En escritorio va a la derecha (380 px); en móvil va completo arriba del texto (128 px), sin destello.
  - `--degradado-prisma` y `--degradado-atardecer`
- **Iconografía** (`Icono.astro`): trazo fino de 1.5 px, simple y orgánico. Íconos de líneas: `mascota`, `figura`, `estadio`, `souvenir` (catedral/edificios), `dado`, `microfono` y `pino` (Navidad). Íconos de esencia: `destello`, `sol`, `diamante`, `montana`, `corazon` y `destellos`. Redes: `instagram` y `facebook`.
- **Estilo fotográfico (para las fotos reales):** luz cálida y dramática, colores ricos y contrastes, composiciones limpias y editoriales, productos en contexto y una atmósfera mágica y real.
- **Móvil primero (requisito explícito del usuario):** cada cambio visual se revisa a 390 y 360 px de ancho.
  - En móvil, el isotipo de la portada va arriba del texto (nunca detrás, porque tapa la lectura).
  - Los filtros de líneas (pastillas) y la franja de líneas de la portada se deslizan de lado; la esencia y la colección se muestran en 2 columnas.
  - Debajo de 340 px se oculta el enlace "Productos" del menú.

## Stack

- **Astro 7**: genera un sitio 100 % estático (`dist/`). Usa content collections con el loader `glob`.
- **@google/model-viewer**: web component `<model-viewer>` para el visor 3D (usa three.js y pesa ~1 MB).
- **TypeScript** en modo estricto y **CSS puro** con variables (no hay Tailwind ni framework de UI).
- **Node 22+**. Todo el código, los nombres y los textos están en **español**.

## Estructura del sitio

```
astro.config.mjs               site = https://prismatix.mx (usada en og:image y enlaces absolutos)
wrangler.jsonc                 Config del Worker de Cloudflare (assets estáticos desde dist/ y dominio propio en routes)
.node-version                  Node 22 para el build en Cloudflare
public/_headers                Caché: /_astro/* inmutable 1 año, /productos/* 1 día
src/config.ts                  SITIO (nombre, descriptor, eslogan, cierre, contacto, moneda), CATEGORIAS (líneas con ícono) y ESENCIA (valores con ícono y una línea de texto)
src/content.config.ts          Esquema Zod de la colección `productos`
src/content/productos/*.md     Un producto por archivo; el nombre del archivo es el id/URL
public/productos/<id>/         Fotos y modelo.glb de cada producto (se sirven tal cual)
src/utils.ts                   formatearPrecio(), enlaceWhatsapp(), enlaceCorreo()
src/styles/global.css          Paleta y tokens (:root), degradados, .seccion-oscura, .contenedor, .boton, .etiqueta, .titulo-seccion, .titular/.entrada, .texto-degradado
src/layouts/Base.astro         <head> (favicon/og desde public/marca) + Google Fonts, cabecera sticky ivory con Logo, pie oscuro con isotipo (sin repetir el logo), cierre de marca y contacto (#contacto), y la barra de acción inferior en teléfonos
public/marca/                  Isotipo transparente (webp/png), favicon, apple-touch-icon y og.jpg
src/components/
  Logo.astro                   Isotipo + wordmark PRISMATIX con la "A" en degradado (prop claro)
  Destello.astro               Estrella de 4 puntas en degradado (acento en la portada de escritorio)
  Icono.astro                  Íconos de línea fina (líneas de producto y esencia)
  TarjetaProducto.astro        Tarjeta editorial del catálogo: imagen 4:5 con marco, texto sobre el fondo (badge "360°", "Agotado"). Con varias fotos las va pasando con fundido cada 3.5 s mientras se ve (desfasada entre tarjetas, puntitos abajo, nada con prefers-reduced-motion)
  TarjetaIdea.astro            Tarjeta fija al final del catálogo: "Tu idea, en tus manos" (pieza a tu medida) → #tu-idea
  Llamado.astro                Banda de llamado a la acción → /#tu-idea + correo
  TuIdea.astro                 Sección #tu-idea: pasos + formulario que arma el correo/WhatsApp
  Compartir.astro              "Compártelo" en el producto: WhatsApp (wa.me/?text=), Facebook (sharer.php) e Instagram. Instagram no tiene enlace para compartir: en táctil abre navigator.share y si no copia el enlace y avisa (evento `avisar` de Base.astro)
  Galeria.astro                Carrusel con scroll-snap y miniaturas. Avanza solo cada 4.5 s (puntos con barra de progreso y botón de pausa); se detiene al tocarla, con el cursor encima, fuera de pantalla o con prefers-reduced-motion. Flechas solo con mouse
  Visor3D.astro                <model-viewer>; carga el modelo con IntersectionObserver. El visor es cuadrado como la galería; ojo: model-viewer trae height: 150px por defecto, así que necesita height: 100%
src/pages/index.astro          Portada oscura (eslogan + isotipo + 2 botones + franja con las líneas que tienen productos), Esencia en 2 columnas, "La colección" con pastillas que filtran la rejilla (JS en el cliente; también lee ?linea=<nombre>), Llamado y TuIdea
src/pages/productos/[id].astro Detalle: ruta Colección / línea (enlaza a /?linea=…#catalogo), pestañas Fotos / Vista 360°, ficha en filas, "Lo quiero · Escríbenos por WhatsApp" + Instagram/Facebook y Llamado
src/pages/navidad.astro        Catálogo de Navidad (versión web del PDF de Canva del usuario): cabeza oscura con "Pedir por WhatsApp" y "Descargar PDF", índice de secciones fijo arriba, cada página como imagen (WebP 720/1240) con zonas tocables encima de sus botones "Ordena aquí" (mismas posiciones que los enlaces del PDF) y, debajo, los mismos pedidos como botones grandes; la guía "Tu guía para este catálogo" va como texto ("Antes de pedir"), porque en imagen no se leía en el teléfono. Si se compila después de `TEMPORADA.hasta`, redirige a la portada
src/data/navidad.ts            Datos de esa página: PAGINAS (alt con todo el texto de la página, zonas y nombre de cada pedido), GUIA y el mensaje de WhatsApp ("¡Hola Prismatix! Me interesa … del catálogo de Navidad.")
src/components/BannerNavidad.astro  Anuncio del catálogo en la portada, entre la portada y Esencia (solo en temporada): portada del PDF + "Ya llegó el catálogo de Navidad" + "Ver el catálogo" y el enlace al PDF
scripts/tarjetas-codigos.py    Cambia el código y el QR de las tarjetas de descuento de imprenta (PDF de una página por tarjeta) sin tocar el resto del diseño: busca el folio de cada página, quita el texto del código y los módulos del QR (el recuadro blanco se queda) y los vuelve a dibujar con Montserrat SemiBold y segno. `python scripts/tarjetas-codigos.py <entrada.pdf> <salida.pdf> <codigos.json> <Montserrat-SemiBold.ttf>`. Las letras del PDF de la diseñadora son Type3 (sin la fuente), por eso se escribe con Montserrat
public/navidad/                Páginas en WebP, `catalogo-navidad-prismatix-2026.pdf` (el PDF re-comprimido: 3.3 MB en vez de 41, con sus enlaces y sin los metadatos de Canva) y `og.jpg`. Se generan con `python scripts/catalogo-navidad.py "<Catalogo Navidad.pdf>" public/navidad` (PyMuPDF + Pillow), que también imprime las zonas de los botones para `src/data/navidad.ts`
src/pages/404.astro            Página "Esto no existe… todavía." (la usa not_found_handling del Worker)
herramientas/                  Herramienta interna del taller (no es parte del sitio): ver "Herramienta del taller"
```

## Esquema de producto (frontmatter)

| Campo | Tipo | Notas |
|---|---|---|
| `nombre` | string | obligatorio |
| `resumen` | string | obligatorio; se usa en la tarjeta y en la meta description |
| `categoria` | string | obligatorio; los filtros se generan a partir de este campo |
| `fotos` | string[] | obligatorio (al menos 1); rutas absolutas desde `public/`, ej. `/productos/x/foto-1.jpg` |
| `precio` | number | opcional; si falta se muestra "Precio a consultar" |
| `modelo` | string | opcional; `.glb` en `public/` o una URL. Si falta, no aparece la pestaña 360° |
| `material`, `dimensiones` | string | opcionales |
| `colores` | string[] | por defecto `[]` |
| `disponible` | bool | por defecto `true`; `false` = "Agotado — bajo pedido" |
| `destacado` | bool | por defecto `false`; los destacados van primero |
| `orden` | number | por defecto `100`; menor = aparece antes |
| `oculto` | bool | por defecto `false`; `true` = no aparece en el sitio (ni tarjeta ni página) |
| `temporada` | string | opcional; `navidad` = solo aparece durante la temporada y lleva la etiqueta "Navidad" en la tarjeta y "Edición navideña" arriba del título (`.edicion-navidad` en `global.css`: ciruela con orilla y copo dorados; en la tarjeta va corta porque "Edición navideña" no cabe a 390 px). Pedido del usuario, 2026-11-28 |
| `regalo` | bool | por defecto `false`; en temporada lleva "Regalo ideal" y va primero |
| `edicionLimitada` | bool | por defecto `false`; etiqueta "Edición limitada" en la tarjeta (apilada con "Regalo ideal" arriba a la izquierda) y arriba del título, y la fila "Edición · Limitada · piezas contadas" en la ficha. La colección GTA VI la lleva (pedido del usuario, 2026-11-26) |

El cuerpo en Markdown es la descripción larga que se muestra en la página del producto.

## Catálogo y temporada

- **Catálogo actual (2026-11-26; el 2026-11-28 se sumaron las dos piezas navideñas, ver abajo):** "Tu mascota en miniatura", "Llaveros GTA VI · Vice City" (línea Souvenirs; $80 sencillo, $85 con texto grabado atrás; 8 diseños, colores a elegir, entrega 24–72 h) y "Funda de micrófono con tu logo" ($220 con dos colores; a partir del tercero, +$10 por color; línea Para creadores: funda de mano de 13.4 × 6.3 cm para micrófonos inalámbricos mini (hueco de 33 × 13 × 38 mm), con placa de logo en estrella, flor, corazón o cuadrado; no incluye el micrófono) y "Soporte para control GTA VI" (2026-11-26: $300, línea Souvenirs; base negra con el logo de GTA VI en relieve, para control de PlayStation 5 o Xbox Series), los cuatro con fotos reales, + `TarjetaIdea`. Los demás productos de ejemplo (SVG de relleno y GLB de script) siguen en el repo con `oculto: true` y se reactivan cuando haya piezas reales de su línea.
- **Temporada navideña (2026-11-26 → 2027-01-06, pedido del usuario):** capa encima del diseño normal que se prende y apaga sola. `TEMPORADA` en `src/config.ts` tiene las fechas (`desde`, `hasta`) y los textos. Un script `is:inline` en el `<head>` de `Base.astro` compara la fecha local del visitante y pone `data-temporada="navidad"` en `<html>`; `/?temporada=navidad` la fuerza y `/?temporada=no` la apaga, para revisar. En `global.css`: `.solo-navidad` solo se ve en temporada, `.sin-navidad` se esconde en temporada, y el terciopelo cambia el resplandor naranja por dorado (`--oro` `#e9b949`, solo decorativo). Qué cambia: barra arriba de la cabecera ("Temporada de regalos · Personalízalo…"; **el usuario no quiere prometer entregas antes de Navidad**, así que ningún texto menciona fechas de entrega), portada ("Regalos que nadie más va a tener.", botones "Ver regalos" + "Cuéntanos tu idea", copos de nieve (máscara SVG de 6 brazos) e isotipo con brillo dorado), catálogo "Regalos con historia", etiqueta dorada "🎁 Regalo ideal" y orden primero para los productos con `regalo: true`, botón "Lo quiero para regalo · WhatsApp" en el producto, en `#tu-idea` "Dale forma al regalo perfecto" con la casilla "Es para regalo", y `ArbolElfos.astro`: escena SVG suelta (sin tarjeta, a pedido del usuario). Tamaños, para que no tape contenido (el usuario pidió cuidar el espacio en móvil): en escritorio y tableta (desde 768 px) va completa en la esquina inferior izquierda, con ancho `clamp(96px, margen junto al contenido de 1200 px, 210px)` (el usuario no quiere el botón en escritorio; en pantallas de menos de ~1400 px roza la orilla del contenido); en teléfonos con la barra de acción va mini (38 px, solo el recorte del árbol) dentro de la barra, a la izquierda del botón (`Base.astro` le da `padding-left: 62px` a `.barra-accion` en temporada) y se esconde con ella; en la página de producto en teléfono (sin barra) es un botón redondo de 44 px en la esquina con el número de piezas, que abre el árbol mini de 66 px (empieza plegado; `prismatix-arbol-abierto` recuerda si lo abrió). Tocar ese botón no cuenta como clic. **Todo avanza por sesión, no por página** (el usuario quiere que se anime a explorar los productos): la entrada (el elfo sube la estrella y se prenden las luces) se ve solo la primera vez (`prismatix-arbol-entrada`; un script inline pone `.ae-sin-entrada` para que no parpadee), y cada clic en un elemento interactivo del sitio (enlaces, botones, tarjetas, pestañas, campos; selector `INTERACTIVOS`; los clics en fondos o textos sueltos no cuentan, a pedido del usuario) suma algo al árbol, alternando: el elfo de la escalera cuelga un adorno en el pino (15 lugares: esferas, destellos dorados y moños) y el del piso camina con un regalo hasta la pila (10 lugares; al llenarse reemplaza al más viejo). Con el pino lleno, todos los clics son regalos. La cuenta de clics (`prismatix-arbol-clics` en `sessionStorage`) se guarda antes de animar, así que un clic en un enlace también cuenta y la siguiente página ya lo muestra puesto. Cada elfo tiene su fila (máx. 3 en espera; los sobrantes aparecen directo). Con reduced-motion todo aparece sin animación. Al volver con Atrás o el gesto del trackpad, el navegador restaura la página desde el bfcache (copia vieja, y Safari reinicia las animaciones CSS, así que la entrada se repetía en Mac): un `pageshow` con `persisted` pone `.ae-sin-entrada` y redibuja el árbol desde `sessionStorage` (`sincronizar()`). Ojo: para saber si la escena está visible se usa `getClientRects()`, porque `offsetParent` siempre es null en un elemento `position: fixed`. Se probó y se quitó un filtro "¿Cuánto quieres gastar?" (el usuario no lo quiso). Los productos con `temporada: navidad` solo se ven en temporada y dejan de generarse si se compila después de `hasta` (`esVisible()` en `src/utils.ts`). El próximo año solo se cambian las fechas.
- **Catálogo de Navidad (2026-11-28):** el usuario hizo un catálogo en Canva (PDF de 16 páginas, 41 MB, con botones "Ordena aquí" a WhatsApp). Se promociona en temporada con: la barra de aviso arriba de la cabecera ("Ya llegó el catálogo de Navidad 2026 · Velo aquí" → `/navidad`), el enlace "Navidad" en la cabecera, el botón principal de la portada ("Ver el catálogo de Navidad"; "Ver regalos" pasa a secundario) y `BannerNavidad`. Dos piezas del catálogo pasaron a la colección como productos de temporada: "Esferas con su nombre" ($75) y "Gingerbread Village · Arma tu aldea" ($159), los dos en la línea Navidad; sus fotos son los recortes del PDF sobre un fondo cálido (4:5), hasta que haya fotos reales. Las "Gingerbread personalizables" del catálogo son las etiquetas de Dave W (ver Nombres: falta la licencia comercial).
- **Líneas visibles:** el filtro "Explora por línea" y el selector del formulario solo muestran las líneas con productos visibles; con una sola línea, el filtro no aparece. Debajo del catálogo, el `Llamado` dice "Muy pronto, nuevas colecciones."
- **Fotos:** formato 4:5 (galería, tarjetas y visor 360°), WebP de 1200×1500. Las fotos del iPhone llegan en HEIC y se convierten con PIL + `pillow-heif` (recorte a 4:5 ajustando el corte de arriba para no cortar orejas).

## Decisiones y convenciones

- **Mobile-first**: los estilos base son para celular y se amplían con `min-width` (420 / 768 / 900 / 1100 px). Las áreas táctiles miden al menos 40–48 px.
- **Rendimiento**: el script de model-viewer solo se incluye en las páginas que renderizan `Visor3D`. El `.glb` se descarga cuando el visor se vuelve visible, es decir, al abrir la pestaña 360° (`data-src` → `src`).
- `touch-action="pan-y"` en el visor, para que el scroll vertical siga funcionando en móvil.
- **Formato 3D**: GLB, no STL. El STL se convierte con Blender u otra herramienta (ver `README.md`).
- Los estilos van con scope dentro de cada `.astro`. Los tokens globales solo se definen en `global.css`.
- En YAML, un `resumen` que contenga ": " debe ir entre comillas.
- No hay backend: los pedidos llegan por correo (`mailto:`) o por WhatsApp (`wa.me`, cuando haya número), con el mensaje prellenado.

## Comandos

```bash
npm run dev             # localhost:4321 y red local (--host): accesible desde el celular en la misma Wi-Fi
npm run build           # compila a dist/ y valida el esquema de productos
npm run preview         # sirve el build
```

### Revisar en móvil sin teléfono

Edge headless no baja de ~500 px de ancho, así que se usa una página temporal con un `<iframe>` de 390 px. Para páginas que cargan cosas después de abrir (la pestaña Nombres, la vista Pagos) `--screenshot` toma la foto antes de tiempo: funciona mejor manejar Edge por el protocolo de depuración (`--remote-debugging-port`, `Emulation.setDeviceMetricsOverride` a 390 px, esperar, `Runtime.evaluate` y `Page.captureScreenshot`; para la herramienta, la cookie de sesión con `Network.setCookie`). Usar un `--user-data-dir` propio y, al terminar, cerrar **solo** los procesos de ese perfil: el 2026-11-26 un `taskkill` de todos los `msedge.exe` cerró también el Edge del usuario.

## Despliegue

- **Repositorio:** https://github.com/pablo0899/3dproducts (rama `main`, público). La cuenta de GitHub del proyecto es **pablo0899**, no pablo-0899. En esta PC la cuenta activa de `gh` puede ser pablo-0899, así que el repositorio tiene un credential helper local (`git config --local`) que usa `gh auth token --user pablo0899`. Por eso `git push` funciona sin tener que cambiar de cuenta.
- **Hosting:** Cloudflare **Worker** con assets estáticos (no Pages), en el plan gratuito. Se eligió porque el tráfico es ilimitado y permite uso comercial. Vercel Hobby se descartó porque no permite uso comercial.
- **URL pública:** https://prismatix.mx (y `www`). La de workers.dev, https://3dproducts.idipl0899.workers.dev, sigue activa.
- **Flujo:** cada `git push` a `main` dispara el build en Cloudflare (`npm run build`) y publica `dist/` con `wrangler deploy`.
- `wrangler.jsonc` tiene `workers_dev: true` y `preview_urls: true`, porque en el panel venían deshabilitadas. El `name` debe seguir siendo `3dproducts`, que es el nombre del Worker en Cloudflare.
- Comprobar sin publicar: `npx wrangler deploy --dry-run` (después de `npm run build`).
- **Herramienta del taller:** es un Worker aparte (`prismatix-herramienta`) que se despliega a mano; ver "Herramienta del taller".

## Dominio

- **Dominio:** `prismatix.mx`, comprado en **Akky** (2026-10-16) sin extras. No se contrató el "DNS Personalizado", las alertas SMS ni la seguridad avanzada. `prismatix.com` ya está registrado por otra persona.
- **DNS:** la zona está en Cloudflare (plan Free). En Akky solo se cambiaron los nameservers a `eugene.ns.cloudflare.com` y `saanvi.ns.cloudflare.com`.
- **Conexión con el Worker:** `routes` en `wrangler.jsonc` declara `prismatix.mx` y `www.prismatix.mx` con `custom_domain: true`. Cloudflare crea los registros DNS y el certificado al desplegar. No se configuran a mano en el panel.
- `site` en `astro.config.mjs` es `https://prismatix.mx`.
- La renovación de Akky es anual (~$689 MXN con IVA).
- **Correo:** Email Routing (MX `route1-3.mx.cloudflare.net`) reenvía `hola@prismatix.mx` a Gmail. El SPF debe quedar `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all` para poder enviar desde Gmail.

## Seguridad (revisión del 2026-11-29)

- **Herramienta (`herramientas/worker.js`):**
  - **Contraseña:** máximo 5 intentos por minuto por IP (binding `ENTRAR` de Rate Limiting en `herramientas/wrangler.jsonc`; funciona en el plan gratuito) + 0.8 s de espera al fallar. Conviene que `CLAVE` sea una frase larga.
  - **Cookie `__Host-prismatix_sesion`:** HttpOnly, Secure, SameSite=Lax, Path=/ y sin Domain, así que ni prismatix.mx ni otro subdominio pueden ponerla o pisarla. Al cambiarle el nombre (antes `prismatix_sesion`) todos tuvieron que volver a entrar una vez.
  - **CSRF:** toda escritura (POST, PUT, DELETE, también el formulario de /entrar) se rechaza con 403 si `Origin` no es el de la herramienta (o, sin Origin, si `Sec-Fetch-Site` no es same-origin). Ojo: por eso `Referrer-Policy` es `same-origin` y no `no-referrer`, que haría que el navegador mande `Origin: null` en los guardados de las propias páginas.
  - **CSP con nonce:** el Worker pone un nonce nuevo en cada `<script>` de cada página (HTMLRewriter) y manda `script-src 'self' 'nonce-…'`: un script o un `onerror` inyectados no corren. Por eso **no hay scripts de CDN**: las librerías de Nombres y el fflate de Pedidos están copiadas de sus paquetes de npm en `herramientas/vendor/` (ver su `LEEME.md`), y no se pueden usar atributos `onclick=""` en las páginas. Estilos en línea sí (`'unsafe-inline'` en style-src). La CSP está en `csp()` de `worker.js`: si se agrega un recurso externo (otra fuente, otra API) hay que permitirlo ahí.
  - **Encabezados en todo:** HSTS, nosniff, `X-Frame-Options: DENY` / `frame-ancestors 'none'`, Permissions-Policy, COOP y `X-Robots-Tag`.
  - **Fotos de las ideas:** solo JPEG, PNG, WebP, GIF o AVIF (un SVG podría llevar código); se sirven con `Content-Security-Policy: sandbox`. Lo que se descarga de otros sitios (`desde` y `/api/vista-previa`) solo puede ir a dominios normales por http(s) en el puerto estándar (no IPs, localhost ni nombres internos) y se lee con tope de tamaño.
  - Lo que sigue igual: /salir por GET (cualquiera podría cerrarte la sesión, nada más), y los pedidos quedan copiados en el localStorage del navegador aunque se salga (no se borran porque ahí también viven los precios del cotizador): en una computadora prestada, usar una ventana privada.
  - Prueba: `npx wrangler dev -c herramientas/wrangler.jsonc --var CLAVE:prueba` y revisar en la consola del navegador que no haya "Refused to execute/load … Content Security Policy".
- **Sitio público (`public/_headers`):** HSTS, nosniff, `X-Frame-Options: SAMEORIGIN` y una CSP solo de `frame-ancestors`, `base-uri`, `object-src`, `form-action` y `upgrade-insecure-requests`. A propósito **sin** CSP de scripts: el sitio es estático, sin sesión ni datos, y una CSP estricta podría romper model-viewer, la realidad aumentada o el árbol de Navidad. Los encabezados salen con el `git push` (build de Cloudflare).
- **Dependencias:** `npm audit` marca astro ≤ 7.4.6, vite 8.3, undici y zod (servidor de pruebas y compilación; no el sitio publicado, que son archivos estáticos, aunque `npm run dev --host` sí queda abierto en la red local). Las versiones corregidas (astro 7.4.13…) piden **Node ≥ 22.23.4** y esta PC tiene 22.23.2, así que no se actualizaron: primero actualizar Node, luego `npm audit fix` y `npm run build`.

## Herramienta del taller (`herramientas/`)

Uso interno: no es parte del sitio. Se publica aparte en https://herramienta.prismatix.mx, con contraseña. La regla de no mencionar la impresión 3D aplica al sitio público, no aquí: la herramienta está detrás de contraseña y sin indexar.

### El taller: equipo y flujo de trabajo

- **Impresora:** Elegoo Centauri Carbon 2 Combo con el CANVAS (hasta **4 filamentos** por pieza) y la **boquilla de 0.4 mm** de fábrica.
- **Slicer:** ElegooSlicer 1.5, basado en OrcaSlicer, instalado en `C:\Program Files\ElegooSlicer`. Los perfiles del usuario están en `%APPDATA%\ElegooSlicer\user\default`.
- **Filamentos:** casi todos ELEGOO. El inventario real está en https://herramienta.prismatix.mx; el de partida salió de `C:\Users\idipl\OneDrive\Documentos\inventario_prismatix.xlsx` (23 filamentos, 25 carretes). Los hex son **estimados**, porque ELEGOO no publica códigos de color. El ABS Rosa no se combina con PLA en una misma pieza (temperaturas distintas).
- **Flujo con mascotas:**
  1. El cliente manda la foto de su mascota.
  2. El usuario genera el modelo en **Tripo** (tripo3d.ai) y lo descarga en **GLB**, que es el formato que trae la textura (los colores). El STL y el 3MF de Tripo salen en blanco.
  3. Se pinta y se rebana en ElegooSlicer.

### Worker, despliegue y datos

- **Worker aparte:** `prismatix-herramienta` (`worker.js`, `wrangler.jsonc`), en `herramienta.prismatix.mx`. Si estuviera en el mismo Worker que el sitio, cada visita al sitio pasaría por código y contaría contra el límite gratuito de solicitudes.
- **Qué hace el Worker:** página /entrar con la marca (solo contraseña = secreto CLAVE), cookie de sesión firmada con HMAC por 30 días, /salir, noindex. Sirve los archivos de esta carpeta y la API: /api/inventario, /api/ideas, /api/pedidos y /api/finanzas (GET/PUT de un JSON completo en el KV INVENTARIO; 409 si otro dispositivo guardó antes), /api/imagen/<id> (fotos de las ideas) y /api/vista-previa (nombre y foto de la página de un modelo).
- **Despliegue:** el `git push` no la despliega. Se despliega a mano desde la raíz con `npx wrangler deploy -c herramientas/wrangler.jsonc`, y eso requiere `npx wrangler login` en la PC. Sube también las carpetas que git ignora (`figuras/`, `fuentes-licencia/`).
- **Contraseña:** es el secreto `CLAVE`. Se cambia con `npx wrangler secret put CLAVE -c herramientas/wrangler.jsonc` o en el panel (Worker → Settings → Variables and Secrets). Se entra en `/entrar`, que solo pide contraseña; no hay usuario. La sesión dura 30 días en ese navegador, y cambiar `CLAVE` cierra todas las sesiones abiertas. La seguridad del Worker está en "Seguridad".
- **Datos:** todo vive en el KV `INVENTARIO` (se llama así porque nació con el inventario):
  - llave `inventario` (JSON con `filamentos` y `movimientos`);
  - llave `ideas` (JSON con `ideas` y `categorias`; cada idea guarda los `id` de sus categorías);
  - llave `pedidos` (JSON con `pedidos`; cada uno con `items` y `pagos`; en el mismo documento van `clientes`, `codigos` y `agenda`);
  - llave `finanzas` (JSON con `movimientos` y `personas`);
  - una llave `img:<id>` por foto de idea (WebP de 900 px que reduce la página; el tipo va en la metadata).

  En `wrangler.jsonc` va sin `id` para que wrangler lo cree en el primer despliegue.
- **Cómo se guarda:** cada cambio en la página es una acción chica (sumar/restar, guardar, borrar) que se guarda al momento en el navegador y se manda al Worker unos 0.7 s después; si responde 409, se toma la versión del Worker y se vuelven a aplicar las acciones pendientes. Sin conexión, los cambios esperan en el navegador. Abierta desde el disco, funciona solo con localStorage.
- **Prueba local:** `npx wrangler dev -c herramientas/wrangler.jsonc --var CLAVE:prueba` (usa un KV local; se vacía con `npx wrangler kv key delete inventario --binding INVENTARIO --local -c herramientas/wrangler.jsonc`). `window.inventario` expone el estado para pruebas automáticas (`window.finanzas` en Finanzas).
- **Ojo, KV local ≠ KV de Cloudflare:** lo que se captura en `wrangler dev` (localhost:8787) se queda en el KV local (`--local`) y no aparece en herramienta.prismatix.mx. Así se "perdieron" los 2 primeros pedidos el 2026-11-26: se habían capturado en la prueba local antes de publicar la pestaña, y se copiaron al KV de Cloudflare con `npx wrangler kv key get pedidos --local …` + `npx wrangler kv key put pedidos --path <archivo> --remote …` (solo porque la llave no existía allá; nunca sobrescribir sin revisar). Para leer los datos reales: `npx wrangler kv key get <llave> --binding INVENTARIO -c herramientas/wrangler.jsonc --remote`. Cloudflare guarda en caché ~60 s el "no existe" de una llave recién creada.

### Archivos

```
worker.js, wrangler.jsonc    El Worker (ver arriba)
taller.css                   Estilos y menú comunes (ver "Menú y estilos")
inventario.html              Pestaña Filamentos
inventario-inicial.js        Inventario de partida tomado de inventario_prismatix.xlsx (2026-11-16); solo se usa mientras el KV está vacío
ideas.html                   Pestaña Ideas
pedidos.html                 Pestaña Pedidos
agenda.html                  Pestaña Agenda
cotizador.html               Pestaña Cotizar
finanzas.html                Pestaña Finanzas
nombres.html, nombres.js     Pestaña Nombres
pedidos-comun.js             Lo que comparten Pedidos, Agenda y Finanzas
catalogo.js                  Lista de precios del taller y figuras de Nombres
chat.js                      Lector de chats exportados de WhatsApp
productos/                   Miniaturas de los productos de catalogo.js
vendor/                      Librerías copiadas de npm (no hay scripts de CDN; ver su LEEME.md)
fuentes-licencia/            La letra de Nombres, Winter Wishes (no está en git)
figuras/                     Figuras de Nombres (no está en git)
```

- **`pedidos-comun.js`:** script normal, cargado antes del de la página: esc/num/copia/nuevoId, fechas, días hábiles y festivos (`esFeriado`, `sumarHabiles`), `PLAZO_META`/`PLAZO_LIMITE`, `fechaAnticipo` y las piezas hechas (`cantidadDe`, `hechasDe`, `faltan`, `estadoPorHechas`). También las cuentas de tiempo/material (`claveProducto`, `tiempoPara`, `impresionDe`, `impresionPedido`, `duracionTxt`, `gramosTxt`). Una regla del plazo se cambia aquí. Las páginas no deben volver a declarar sus funciones.
- **`catalogo.js`:** lista de precios del taller (`CATALOGO_PRISMATIX`): catálogo de Navidad 2026 y colección del sitio, con precio por pieza, paquetes (`packs`) y si es personalizado (`per`). La usan Cotizar (modo catálogo) y Pedidos (sugerencias). Un precio cambia aquí. También `FIGURAS_NOMBRES`: las 24 figuras de Nombres con las palabras que usan los clientes ("oso", "manopla", "esferas de cristal"…), sin acentos y en singular.
- **`chat.js`:** sin dependencias (`window.TallerChat`, se prueba con Node): lee chats exportados de WhatsApp (iPhone y Android; día/mes o mes/día), detecta listas numeradas de nombres (si la numeración sigue, 1-5 y 6-11, es el mismo lote), listas de figuras (se reparten en orden y avisa si no cuadran), notas cortas del lote ("Estos para mañana" va al lote anterior; "Próxima semana", "Los osos" al siguiente), y calcula el precio con paquetes (`mejorPrecio`). Probado con el chat real de un pedido de 36 gingerbread (2026-11-28).
- **`productos/`:** miniaturas de los productos de `catalogo.js` (`<id>.webp`, 240 px cuadradas) para el selector de la hoja de pedidos. Se generan con `python scripts/miniaturas-taller.py`: las de Navidad se recortan de las páginas del catálogo (`public/navidad/pagina-NN-1240.webp`, con el recorte de cada producto en % en el script) y las de la colección salen de `public/productos/<carpeta>/foto-1.webp`. Al agregar un producto a `catalogo.js`, agregar su recorte o carpeta al script, volver a correrlo y cambiar `VERSION_FOTOS` en `pedidos.html`; si falta la foto, sale la inicial.

### Menú y estilos (`taller.css`)

- Estilos comunes: tokens de la marca, cabecera oscura, filtros, botones y la hoja que sale de abajo.
- **Menú** Filamentos · Ideas · Pedidos · Agenda · Cotizar · Finanzas · Nombres (2026-11-29, pedido del usuario; Agenda y Finanzas se sumaron el 2026-12-01). El HTML es el mismo `<nav class="pestanas">` en las siete páginas; los íconos son máscaras SVG en el CSS según el `href` de cada enlace.
  - En el celular es una barra fija abajo con ícono y nombre (la sección actual en berry con pastilla rosada); desde 768 px va arriba en la cabecera con sus íconos.
  - Las pestañas no tienen `min-width: 0` para que "Filamentos" quepa, y hasta 420 px la barra va sin relleno, con el ícono de 40 px y el espacio repartido por igual para que las 7 no se peguen a 360 px.
  - `--alto-menu` es lo que ocupa la barra: `.flotante` y la `.barra-precio` del cotizador se ponen encima.
- Las páginas cargan `taller.css?v=<fecha>`: cambiar la fecha al tocarlo.

### Filamentos (`inventario.html`)

Resumen (carretes, kg, colores, por comprar), búsqueda, filtros por tipo, vista Lista (por tipo, con − / + por carrete) y vista Colores (muro de carretes por tono), hoja para agregar/editar/eliminar, últimos movimientos y descarga en CSV para Excel.

### Ideas (`ideas.html`)

- Biblioteca de modelos para probar después. Se pega un link y se llena con el nombre y la foto del sitio; si el sitio bloquea, el nombre sale del link y la foto es una captura (elegir archivo o Ctrl+V).
- Estados Por probar / Impresa / Descartada, categorías (varias por idea; de partida Temporada + las líneas de producto; se crean desde la idea con "+ Nueva" y se renombran o eliminan en "Editar categorías"), nota, búsqueda y filtros por estado y por categoría.
- **Vista previa de links:** `/api/vista-previa` pide la página con un User-Agent honesto (`PrismatixTaller/1.0`) y lee `og:title` y `og:image`; la página le quita al nombre la cola del sitio ("… - Modelo de impresión 3D gratuito - MakerWorld"). Al guardar, el Worker descarga una copia de la foto al KV. Si el sitio responde 403 o con la verificación de Cloudflare ("Just a moment…"), contesta `bloqueado` y la página toma el nombre del link y pide una captura. **No se intenta saltar esos bloqueos** (ni fingir ser un navegador). En las pruebas del 2026-11-16 respondió MakerWorld (con el nombre en español) y bloquearon Printables y Cults; Thingiverse a veces sí y a veces no.

### Pedidos (`pedidos.html`)

Seguimiento de pedidos de clientes.

- **Cada pedido lleva:**
  - folio (consecutivo, se asigna al aplicar la acción para que dos dispositivos no choquen);
  - cliente y cómo contactarlo (Celular, Instagram o Correo: campos `via` y `contacto`; los pedidos viejos con `celular` se leen como Celular);
  - productos (cantidad × precio; sugiere nombre y precio del catálogo y de pedidos anteriores), cada uno con su **personalización** opcional, `items[].detalle`, texto libre como "Con bombones · 5 rojas y 4 verdes" (2026-11-29, pedido del usuario): se ve debajo del producto en la tabla, va en el mensaje al cliente (por eso lo interno va en la nota del pedido), en el CSV y en la búsqueda;
  - fecha del pedido y de entrega, estado (Por empezar / En proceso / Listo / Entregado / Cancelado), pagos (el primero es el anticipo; fecha, monto y forma de pago; botón "Liquidar") y nota.

  Calcula total, pagado y resta. Resumen: activos, por cobrar, para esta semana y atrasados.
- **Vistas:** selector Pedidos | Pagos | Códigos, más Prioridad y Clientes (a todo lo ancho en el celular). La vista va en la URL (`#pagos`, `#codigos`, `#prioridad`, `#clientes`) para que recargar o Atrás no regresen a Pedidos. Cada vista cambia el título (Mis pedidos, Lo cobrado, Códigos de descuento…), sus botones flotantes (Importar chat + Nuevo pedido, Nuevo pedido, Generar códigos) y su descarga; el resumen de la cabecera solo sale en Pedidos porque Pagos y Códigos traen el suyo.
- **Registro (2026-12-01, pedido del usuario: ver la foto de los productos al registrar):**
  - "Elegir productos" abre un selector con foto, precio y paquetes (Lo que más vendes, los grupos de `catalogo.js` y "Otros que has vendido"); tocar suma una pieza y "Otro producto" deja escribir uno libre.
  - En la hoja, los del catálogo salen con su foto y el nombre como texto, la cantidad con − / +, "Ya hechas" solo al editar, el botón "+ Anticipo 70 % / 50 %" (70 % si lleva personalizados) y, bajo Entrega, la meta y el límite del plazo con "Entregar en el límite".
  - La hoja muestra "Impresión 4 h · 2 placas · 180 g de material" de lo que le falta al pedido.
- **Clientes (2026-12-01, pedido del usuario: una base de clientes con nombre y WhatsApp para campañas y saber cuándo compraron):**
  - En `doc.clientes` (mismo documento): `{ id, nombre, whatsapp (10 dígitos), instagram, correo, cumple 'MM-DD', zona, origen (instagram/facebook/tiktok/recomendacion/aliado/bazar/otro), promos (true/false/null = sin preguntar), promosEl, nota, creado }`. Cada pedido lleva `clienteId` y sigue guardando una copia de `cliente`, `via` y `contacto`.
  - Lo comprado no se guarda: sale de sus pedidos (`datosCliente`: pedidos, total, promedio, primera y última compra, días sin comprar, productos).
  - En la hoja, "Cliente" busca por nombre, WhatsApp o Instagram; si no se elige, al guardar se crea el cliente (con "¿Cómo nos conoció?" y "¿Quiere recibir promociones?") en la misma acción `guardar` (`a.cliente`); si el contacto escrito ya es de alguien, se avisa ("Es este cliente") y al guardar se enlaza solo. `guardarCliente()` junta clientes nuevos con el mismo contacto (dos dispositivos a la vez).
  - Los pedidos de antes se enlazan al abrir la página (acción `enlazar`: por contacto, o por nombre si no traen contacto; id `c-<id del pedido>` para que dos dispositivos creen el mismo; se queda el nombre más completo).
  - Vista **Clientes** (quinto botón, `#clientes`): resumen (clientes, volvieron a comprar, aceptan promociones, gasto promedio), filtros (Volvieron a comprar, Aceptan promociones, Sin comprar hace 2+ meses, Cumplen este mes, Falta preguntar promociones, Sin pedidos), tabla y CSV para campañas (WhatsApp con 52, aceptación y fecha). La ficha del cliente edita sus datos, muestra sus pedidos y tiene "Nuevo pedido para este cliente".
  - El código de aliado revisa "ya compró" con `clienteId`.
- **Una sola tabla con todos los pedidos (2026-11-29, pedido del usuario):**
  - Activos e históricos juntos (filtro "Todos" por defecto), columnas Cliente (con folio; fija al deslizar de lado en el teléfono) · Estado · Productos · Pedido · Entrega · Total · Pagado · Resta, y renglón de totales sin los cancelados.
  - El Estado es un selector en la fila que guarda al momento (al pasar a Entregado guarda `entregadoEl`); tocar el resto de la fila abre el pedido.
  - Los encabezados ordenan (1.º toque, 2.º al revés, 3.º el orden de siempre: activos por fecha de entrega y luego históricos del más nuevo al más viejo).
  - Filtros por estado, "Por hacer", "Por cobrar" y "Atrasados"; búsqueda por cliente, producto, folio o celular.
- **Piezas hechas (2026-11-30, pedido del usuario):**
  - Cada producto de la tabla lleva un círculo para marcarlo como hecho (todo o nada; tacha el renglón) y en la hoja el campo "Ya hechas" (de N, botón "Todas") para avances parciales, que en la tabla se ven como círculo lleno en parte y "5 de 12 hechas".
  - Se guarda en `items[].hechas` con la acción `hechas` (solo toca ese producto, así no pisa cambios de otro dispositivo).
  - El estado sigue a lo hecho (`estadoPorHechas`): la primera pieza pasa Por empezar → En proceso, todo hecho → Listo, desmarcar algo de un Listo → En proceso; Entregado y Cancelado no cambian.
  - Los renglones con precio negativo (ajustes como "Descuento (se cerró en $2,200)") no cuentan como piezas.
  - Filtro "Por hacer" con un bloque arriba de la tabla que junta por producto lo que falta de todos los pedidos activos ("Falta hacer 107 piezas · 63× Gingerbread…"); el CSV trae la columna POR HACER.
- **Vista Prioridad (2026-11-30, pedido del usuario: plazo de 3 a 5 días hábiles):** botón "Prioridad" (`#prioridad`, título "Qué sigue").
  - El plazo corre desde el anticipo (el primer pago con monto; el día del anticipo no cuenta): **meta a los 3 días hábiles y límite a los 5** (`PLAZO_META`, `PLAZO_LIMITE`).
  - Días hábiles: lunes a viernes sin los descansos obligatorios del art. 74 de la LFT (`esFeriado`: 1 ene, 1.er lunes de feb, 3.er lunes de mar, 1 may, 16 sep, 1 oct cada 6 años desde 2024, 3.er lunes de nov, 25 dic).
  - Tarjetas numeradas en orden de urgencia (fuera de plazo → vence el límite hoy → pasó la meta → la meta es hoy → en tiempo; dentro de cada nivel, lo que vence primero, usando la fecha de entrega del cliente si es antes del límite), con reloj ("Faltan 2 días hábiles", "La meta es hoy · quedan 3 h 44 min", "Fuera de plazo"), barra de 5 días con la raya de la meta, las fechas de anticipo/meta/límite, aviso si el cliente pidió una fecha antes del límite, y los productos con su marca de hecho.
  - Secciones: Por hacer, Listos para entregar y Sin anticipo (el plazo no ha empezado). Arriba, la cuenta por nivel y el bloque "Falta hacer". Se vuelve a pintar cada minuto mientras está abierta.
- **Vista Pagos:** el historial de todos los pagos de todos los pedidos (también de los cancelados, marcados), con lo cobrado en total, en el mes, número de pagos y promedio, el total por mes y por forma de pago, la lista del más reciente al más viejo con el acumulado y el tipo (Anticipo, Abono, Liquidación o Pago completo), búsqueda y descarga en CSV.
- **Escribirle al cliente:** botón con el resumen del pedido según el medio: WhatsApp prellenado (wa.me, lada 52), Instagram (ig.me/m/<usuario>; el mensaje se copia porque no acepta texto) o correo (mailto con asunto y cuerpo). Descarga en CSV.
- **Pedidos con nombres (2026-11-28):**
  - Un producto del catálogo con `figuras` (hoy el Gingerbread personalizado) lleva **lotes** (`items[].lotes`: `titulo` con la entrega o nota, `figura` por defecto y `nombres: [{ nombre, figura? }]`); en la hoja cada lote se edita como texto, un nombre por renglón y «Luis — Osito» para otra figura, y la cantidad es el número de nombres.
  - El importe usa los paquetes del catálogo si se cobra a precio de lista (se guarda en `items[].importe`).
  - **Importar chat:** botón junto a "Nuevo pedido"; se sube el .zip exportado de WhatsApp (se abre con fflate) o se pega el texto, y `chat.js` arma el pedido (cliente, lotes, figuras, entrega "mañana" y el pago si el cliente escribe el mismo monto del total) y lo abre sin guardar, con una lista "Revisa antes de guardar".
  - Ya guardado, el botón "Generar 3MF en Nombres →" abre `nombres.html?pedido=<id>`.
- **Códigos de descuento (2026-11-29, pedido del usuario):**
  - De un solo uso, para las tarjetas "Gracias" (10 %, próxima compra) y "Aliado" (15 %, primera compra, para clientes que llegan por un aliado comercial); los dos con compra mínima de $300 y válidos hasta el 31/03/2027.
  - Viven en el mismo documento que los pedidos (`doc.codigos`: `codigo`, `folio`, `tipo` gracias/aliado/otro, `pct`, `minimo`, `vence`, `aliado`, `lote`, `entregadoA`, `nota`, `anulado`), así que aplicar un código y marcarlo como usado es un solo guardado.
  - **Usado no se guarda en el código:** se sabe porque un pedido vigente lo lleva en `descuento: { codigo, pct, monto }` (si el pedido se cancela, el código queda libre). `aplicar()` quita el descuento del segundo pedido si dos llegan a tener el mismo código (dos dispositivos a la vez, o reactivar un cancelado) y avisa con un alert.
  - En la hoja del pedido: campo "Código de descuento" + Aplicar (acepta minúsculas, espacios y sin guion), que revisa que exista, que no esté anulado ni usado en otro pedido, la vigencia contra la fecha del pedido y la compra mínima contra el subtotal; en los de aliado avisa (sin impedirlo) si el cliente ya tiene pedidos.
  - El total del pedido es subtotal − descuento (redondeado al peso); sale en la tabla ("−10 % · GR-…"), en el mensaje al cliente (subtotal, descuento y total) y en el CSV.
  - Vista **Códigos**: disponibles, usados, cuánto se descontó y cuánto se vendió con código; filtros por estado y tipo; tabla con el pedido donde se usó; tocar un código para anotar a quién se le dio, el aliado, una nota o anularlo.
  - "Generar códigos" crea un lote al azar en el navegador (`crypto.getRandomValues`, 6 caracteres de `ABCDEFGHJKMNPQRSTUVWXYZ23456789`, sin 0/O/1/I/L; prefijo GR-, AL- o PX- y folio G-/A-/P- consecutivo, asignado en `aplicar()`), y el CSV trae el código, el folio y el enlace del QR (wa.me con "Hola Prismatix, quiero usar mi código …") para hacer las tarjetas.
  - Los códigos son secretos: ver "Pendientes → Códigos de descuento".

### Agenda (`agenda.html`)

2026-12-01, pedido del usuario: "qué imprimir en las impresoras, basado en tiempo y prioridad". Decisiones del usuario: pestaña propia, tiempo por producto (piezas por placa + horas y minutos de la placa llena, como el slicer) y trabajo nocturno con horario.

- **Datos** en el documento de pedidos, `doc.agenda`:
  - `impresoras` [{ id, nombre, placa }] (placa = lo que imprime: pedido, item, producto, piezas, min, inicio);
  - `horario` { desde, hasta } (cuándo estás para cambiar placas; las impresoras siguen de noche);
  - `tiempos` { <producto sin acentos en minúsculas>: { porPlaca, min, g } } (g = gramos de la placa llena, opcional; el material se calcula por pieza, también con un ajuste de un solo pedido);
  - `ajustes` { <pedido>/<item>: { porPlaca, min } } (tiempo solo para ese pedido; va aparte y no en el item porque la hoja de Pedidos reconstruye los items al guardar);
  - `programados` { <pedido>/<item>: { inicio ISO, imp } } (ver "Hora programada").
- **Plan:** lo que falta de cada producto (menos lo que ya está en una impresora) se parte en placas; se ordenan por fecha objetivo (la meta del plazo o la entrega del cliente si es antes; sin anticipo, al final) y cada una va a la impresora que primero quede libre dentro del horario. Regla de noche: si la placa que sigue dejaría la impresora parada más de 30 min hasta que llegues, se busca entre las 6 siguientes la que aproveche mejor la noche; se calcula con y sin la regla y gana el plan con menos pedidos tarde → menos que pasan la meta → menos horas pasadas de la meta.
- **Pantalla:**
  - Arriba, avisos (no llega al límite / a la fecha que pidió, en rojo; pasa de la meta, en naranja).
  - "Ahora": una tarjeta por impresora con "Pon ahora" + Empezar (un pedido Por empezar pasa a En proceso) o lo que imprime con avance, Terminó (suma las piezas a `items[].hechas` y el estado sigue a `estadoPorHechas`) y "Falló o la quité" (regresan a la fila).
  - "Falta saber cuánto tardan" para productos sin tiempo (se guardan al salir de la tarjeta).
  - Desde 768 px, diagrama de Gantt (un carril por impresora, fuera de horario sombreado, raya de Ahora, límites); en todas las pantallas, la lista por día.
  - Tocar una placa abre la hoja para empezarla en otra impresora o cambiar su tiempo.
  - Se repinta cada minuto y trae los cambios de otros dispositivos al volver a la pestaña.
- **Hora programada (2026-12-01, pedido del usuario: decidir a qué hora empieza cierto producto de un pedido):** en la hoja de una placa, "¿A qué hora lo empiezas?" con día y hora (`datetime-local`) e impresora (o "La que esté libre"); se guarda en `doc.agenda.programados`. En el plan, la primera placa de ese producto se aparta a esa hora en esa impresora (si está ocupada, en cuanto se desocupe, con aviso naranja), ninguna de sus placas empieza antes y las demás placas se acomodan en los huecos sin chocar con las apartadas. Lleva la etiqueta "Programada" en la lista, la tarjeta de la impresora y el diagrama. Se borra al empezar el producto; si la hora pasa sin empezarlo, vuelve a la fila normal.
- **Vista Cola** (`#cola`, 2026-12-01, pedido del usuario: ver cuánto material y tiempo gasta cada producto, cuánto tiempo hay de cola y el estimado de un pedido nuevo):
  - Cifras de la cola (impresión y gramos en fila, cuándo se vacía según impresoras y horario, placas).
  - "Si entra un pedido hoy": se agregan productos y piezas; se corre el mismo plan con un pedido ficticio con anticipo de hoy al final de su fecha: impresión, material, cuándo empieza y queda listo, si llega a la meta/límite y qué pedidos actuales se retrasarían; la lista se guarda en `prismatix-agenda-estimado` del navegador.
  - Tabla Por pedido (piezas por hacer, impresión, material, cuándo sale, cómo va) y tabla Por producto (tiempo y material por pieza, placa llena y lo que hay en cola; tocar un renglón edita el producto).
- **Vista "Tiempos y horario"** (`#tiempos`; el botón dice "Tiempos"): impresoras (nombres, agregar/quitar), horario y tiempos de todo el catálogo.

### Cotizar (`cotizador.html`)

Dos modos (se recuerda el último en `prismatix-cotizador-modo`). No usa el KV: los precios se guardan en localStorage (`prismatix-cotizador-v1`) de cada navegador.

- **Pedido del catálogo** (2026-11-28): se tocan productos de `catalogo.js`, cada renglón lleva piezas, nota y, si es personalizado, los nombres (uno por renglón; cada nombre cuenta como pieza). Los renglones del mismo producto se juntan y los paquetes se combinan con programación dinámica para el precio más bajo (11 + 6 + 8 gingerbread = 2 paquetes de 12 + 1 suelta); avisa si unas piezas más cuestan lo mismo o menos. Envío, descuento, anticipo automático (70 % con personalizados, 50 % si no; reglas del catálogo de Navidad), resta, y "Copiar para WhatsApp" con el desglose y los nombres. Se guarda en `prismatix-pedido-catalogo-v1`.
- **Pieza a la medida** (viene de un artifact del usuario; para piezas que no están en el catálogo): calcula el precio al cliente por capas (material, luz/depreciación/fallos, tiempo de las impresoras, tu tiempo, insumos, envío, comisión de cobro, ganancia y urgencia), cada una con interruptor para no cobrarla, y copia la cotización para WhatsApp.
- **Insumos (2026-12-03, pedido del usuario: las piezas de los clickers personalizados):** entre los de fábrica está "Switch mecánico (clicker)" ($6 c/u, estimado), y abajo "¿Lleva otra pieza que compras aparte?" agrega insumos propios (nombre y precio; `custom: true`, con "Quitar de la lista"). `unirExtras()` suma a los guardados los insumos de fábrica nuevos sin pisar sus precios, y los propios se conservan al cambiar `VERSION` y con "Restablecer".
- **Interfaz (2026-11-30, pedido del usuario: que se entienda cada factor y sea fácil de configurar):** lo de cada cotización va en 4 pasos (La pieza: material, luz y desgaste, tiempo de impresora · Trabajo a mano · Insumos, envío y cobro · Ganancia); cada factor lleva qué es en una línea, su interruptor "Cobrar" y abajo la cuenta en palabras con su monto ("45 g de PLA a $0.33, +8 % por las que salen mal × 3 piezas"). Lo que casi no cambia (precios de filamento, luz, impresoras y depreciación, gastos fijos, tu hora, calcular la hora de impresora, precio final con IVA/ISR/mínimo/redondeo) va en el plegable "Ajustes de tu taller" con un resumen en una línea; se recuerda si está abierto (`prismatix-cotizador-ajustes`).
- **Datos de referencia (investigación del 2026-11-30, con fuentes en el desplegable de la página):**
  - filamentos ELEGOO a precio de lista de Amazon MX (PLA/PLA+ $330, Mate $340, Silk $380, PETG $330, TPU $430, ABS $390, RFID $598 por kg);
  - luz a Excedente de la Tarifa 01 de CFE con los precios del recibo real del taller (periodo 31 jul–2 oct 2026: básico $1.136, intermedio $1.381, excedente $4.041 sin IVA → $4.69 con IVA; en `TARIFAS` de `cotizador.html`, se actualizan con cada recibo; los datos personales del recibo no van al repositorio);
  - 130 W con PLA (estimado); impresora $9,000 depreciada en años × horas al mes (3 × 150 = 5,400 h); refacciones $0.75/h; gastos fijos del mes repartidos por hora; fallidas 8 %; salario mínimo $46/h; Clip y ISR de RESICO (opcional).
- **Tiempo de tus impresoras** (pedido del usuario: tiene 2): cuántas son y cuántas horas imprime cada una al día, cuánto tarda el pedido repartido entre ellas y qué parte de la semana ocupa, y "lo que deja una hora de impresora en otros pedidos" ($/h, se puede calcular con un producto propio: (precio − costo) ÷ horas). Eso es la **ganancia mínima**: si la ganancia por % se queda corta, se sube lo que falta (no se cobra encima de la ganancia, para no contarla dos veces).
- **Versiones:** los guardados viejos traen `ver` distinto a `VERSION`: al abrir, se quedan las decisiones del usuario y se reemplazan los precios por los nuevos (aviso "Se actualizaron los precios de referencia"); subir `VERSION` cuando cambien los precios de referencia.
- El texto copiado lo lee el cliente, así que no menciona impresión 3D ni filamentos.

### Finanzas (`finanzas.html`)

2026-12-01, pedido del usuario: anotar los gastos, quién los hizo y qué fueron, para ver el balance general.

- **Datos** en la llave `finanzas` del KV: `movimientos` [{ id, tipo gasto/ingreso, concepto (qué fue), monto, fecha, categoria, persona (id), metodo, nota, creado }] y `personas` [{ id, nombre }] (de partida "Caja del negocio"; se agregan desde la hoja con "+ Persona" o en "Editar personas"; solo se quita a quien no tiene movimientos).
- **Categorías** fijas en `CATS`: de gasto (Material, Insumos y empaque, Equipo y refacciones, Envíos y transporte, Publicidad, Luz/internet/renta, Licencias y programas, Comisiones de cobro, Reembolsos, Otro) y de ingreso (Venta sin pedido, Aportación, Otro).
- **Los cobros de los pedidos no se capturan aquí:** salen de los `pagos` de `/api/pedidos` (solo lectura, también los de pedidos cancelados, igual que Pedidos → Pagos; si se devolvió dinero, se anota un gasto "Reembolso") y llevan la marca "De Pedidos".
- **Vista Balance:** periodo (Este mes, Mes pasado, Este año, Todo), balance = entró − salió, en qué se fue (por categoría), quién pagó (por persona), de dónde entró y "Mes por mes":
  - gráfica SVG hecha a mano (sin librerías, por la CSP) de los últimos 12 meses seguidos (también los vacíos) con columnas Entró / Salió y debajo, con el mismo eje de meses, la línea del Acumulado; tocar un mes (o pasar el mouse) muestra sus cifras abajo, y se redibuja al cambiar el ancho;
  - los colores de la gráfica (`--g-entro` `#7B4A88`, `--g-salio` `#C25E3B`) pasaron el validador de daltonismo; el ciruela de la marca era demasiado oscuro para una columna;
  - debajo, la tabla con el acumulado (desde 640 px).
- **Vista Movimientos** (`#movimientos`): por día, búsqueda y filtros por tipo, persona y categoría (solo las que tienen movimientos en el periodo y del tipo elegido; la clave es `tipo:categoria` porque "otro" existe en gasto e ingreso); tocar uno lo edita.
- La hoja propone la última persona usada en ese dispositivo (`prismatix-finanzas-persona`) y, al repetir un "qué fue" anterior, su categoría. CSV del periodo (gastos en negativo).

### Nombres (`nombres.html`, `nombres.js`)

Figuras navideñas de galleta con el nombre del cliente.

- **Uso:** se escribe una lista (un nombre por renglón), cada nombre lleva su figura, se elige la letra y el tamaño; el nombre se acomoda solo en el lugar que traía la figura (avisa en rojo si las letras quedan de menos de 6 mm de alto). Vista previa en 3D (three.js) y descarga de un 3MF por placa de 256 × 256 mm (acomodo por renglones). `nombres.js` no depende de la página (se probó con Node).
- **Letra:** solo **Winter Wishes** de DM Letter Studio (2026-12-03, pedido del usuario: las piezas de gingerbread solo se hacen con ella; se quitaron Pacifico, Lobster, Mountains of Christmas y Sniglet, que siguen en el historial de git en `herramientas/fuentes/`). En lugar del selector, la sección "Letra" muestra su nombre escrito con ella; `FUENTES` sigue siendo una lista, así que agregar otra vuelve a mostrar las pastillas. Es gratis solo para uso personal, así que vive en `fuentes-licencia/`, que **no está en git** como `figuras/`, y la página avisa que para vender hay que comprar su licencia comercial en dmletterstudio.com. Si se despliega sin esa carpeta, Nombres no puede dibujar ningún nombre.
- **Acomodo con espacio libre (2026-11-28):** antes solo se revisaba el ancho y las colitas (G, g, y) o los remates altos se salían (en la prueba, 398 de 1680 combinaciones de figura × letra × nombre). Ahora `mapaLibre()` en `nombres.js` dibuja una cuadrícula de 0.2 mm con el espacio donde puede ir el nombre (en relieve: sobre la base, a 0.7 mm de la orilla y de los adornos; en grabado, el gorro de Santa: dentro de la franja de glaseado, a 0.5 mm), y `acomodarNombre()` revisa cada celda de las letras: si algo se sale, lo mueve hasta 4 mm arriba/abajo y 1.2 mm a los lados y, si no basta, lo reduce. Con eso se salen 0 de 1680; solo 15 combinaciones más quedan de menos de 6 mm. Si ni así cabe, la fila avisa "No cabe sin salirse".
- **Desde un pedido:** con `?pedido=<id>` carga los nombres y figuras de ese pedido (de `/api/pedidos`), con pastillas para elegir el lote ("Para mañana", "Los osos"…) y archivos `pedido-<folio>-<lote>-placa-N.3mf`; en ese modo no guarda la lista en el navegador para no pisar la escrita a mano.
- **Partes de cada figura:** un objeto con 3 partes: Glaseado y Nombre (filamento 1, blanco) y Base (filamento 2, café; también el filamento del objeto), igual que el proyecto original de Dave W (pedido del usuario, 2026-11-29; antes iba al revés). El nombre en relieve tiene las mismas alturas que en el proyecto original (2026-12-04, pedido del usuario: el nombre llevaba muchas capas; medido en su "Ultimate Customisable Gift Tags.3mf"): con base de 0 a 1.5 mm y glaseado de 1.5 a 2.2, el nombre va de 1.485 a 2.485 (`HUNDIR_NOMBRE` 0.015 y `ALTO_NOMBRE` 1 mm), o sea que sobresale 0.285 mm del glaseado. Antes empezaba 0.7 mm dentro de la base (por un aviso de "volando" del 2026-11-29 en el hombre de jengibre, que venía de las mallas de las figuras y se corrigió con los prismas) y el blanco empezaba 0.7 mm antes. En el gorro de Santa el nombre va grabado (`negative_part`).
- **3MF que genera la pestaña:** formato de Bambu (un archivo `3D/Objects/object_N.model` por figura, partes en `Metadata/model_settings.config` con su `extruder`, y `Application` = `BambuStudio-02.04.00.00` para que ElegooSlicer lea las partes). Cada figura lleva sus propias mallas (no se comparten entre objetos porque no se pudo comprobar que ElegooSlicer lo acepte).
- **Línea de comandos de ElegooSlicer 1.5.3.5:** no sirve para verificar 3MF. `--export-3mf` rechaza cualquier archivo con "Version Check: File Version … not supported by current cli version 2.4.2" (lo escribe en un `00000.log` en la carpeta actual; borrarlo) y con `--allow-newer-file` se cae, incluso con el proyecto original de Dave W. La comprobación tiene que ser abriendo el 3MF en el programa.

#### Las figuras (`figuras/`, no está en git)

- **De dónde salen:** el proyecto de Bambu Studio "Ultimate Customisable Gift Tags.3mf" (Dave W, MakerWorld: "22 customisable Christmas gift tags", 22 etiquetas de galleta; cada figura trae una parte de texto "Name" que marca dónde va el nombre) y `weltika-juan-110mm.3mf` (descargado de https://sueter-navidad.pages.dev/). Los dos están en el Escritorio del usuario.
- **Licencias:** las etiquetas de Dave W tienen licencia "Standard Digital File License": para vender hace falta su licencia comercial; el usuario la va a comprar (2026-11-26). Weltika no publica licencia, así que para vender hay que pedirles permiso. Por eso los modelos no se suben al repositorio público (`.gitignore`).
- **El suéter de Weltika:** el nombre "Juan" venía pegado al relieve y el script quita sus letras, que son las piezas sueltas del centro. De ahí salen dos figuras: "Suéter navideño" (con sus motivos) y "Suéter liso" (pedido del usuario: conserva lo que es igual en todos los tejidos del sitio —orilla, cuello, cenefas del pecho, resorte, franjas, corazones y puños de las mangas— y quita solo los motivos que cambian con el tejido —renos, estrellas, motivos de las mangas—, para ponerle el diseño a mano en el slicer; las piezas se quitan por su posición, calculada con las coordenadas que usa el `geometry.js` del sitio).
- **El suéter por dentro** (se leyó su `geometry.js`): lienzo de 100 unidades que se pasa a mm con `(x-50)·ancho/100, (48-y)·ancho/100`; base de 2 mm y relieve de 0.8 mm. Fijo en todos los tejidos: orilla, cuello con rayas, cenefas del pecho (curvas `M 20 39 Q 50 51 80 39` y `M 29 65 Q 50 67 71 65`), resorte, y en las mangas franjas, fila de corazones y puños. Cambia con el tejido (Nórdico, Nieve, Esencial, Cachorro): motivos del pecho, fila de abajo y dos motivos por manga. El sitio permite 90, 110 y 140 mm; solo está el de 110 mm Nórdico.
- **Cómo se generan:**
  1. `python scripts/figuras.py herramientas/figuras "<weltika-juan-110mm.3mf>" "<Ultimate Customisable Gift Tags.3mf>"` (cada figura guarda sus colores de vista previa y su `origen`): por figura un `.bin.gz` (base y adornos en Float32/Uint32, centrada y apoyada en Z=0, simplificada juntando vértices a 0.1 mm porque el STEP original trae hasta 470 mil triángulos), un `.png` para el selector y `figuras.json` con medidas y la zona del nombre (centro, ángulo, alto y ancho libre, medido contra la orilla y los adornos).
  2. **Después hay que correr `node scripts/figuras-prismas.mjs herramientas/figuras`** (2026-11-30): esa simplificación dejaba las paredes con quiebres y costuras, y ElegooSlicer avisaba "tiene regiones flotantes / voladizo flotante" al laminar (muñeco de nieve, casita, ángel, esfera…; no era el nombre). El script toma la silueta de la base y del glaseado y los vuelve a extruir como prismas cerrados (glaseado recortado a la silueta de la base); quedan ~20 veces menos triángulos.
  3. Cambiar la fecha de `.bin.gz?v=` en `nombres.html`.
- **Publicación:** se publican con el despliegue manual de la herramienta, que sube la carpeta aunque git la ignore. Ojo: si se despliega desde otra PC sin esta carpeta (ni `fuentes-licencia/`), la pestaña Nombres se queda sin figuras (y sin la letra Winter Wishes).

### Herramienta anterior: GLB de Tripo → 3MF pintado (retirada)

Hasta el 2026-11-16 el subdominio servía `pintar.html` (con `color.js` y `malla.js`): convertía el GLB a color de Tripo en un `.3mf` pintado por triángulo (`paint_color`, códigos `4`, `8`, `0C` y `1C` para los filamentos 1–4) para ElegooSlicer. El usuario la sustituyó por el inventario. El código y su documentación completa siguen en el historial de git: `git show 6c8456d:herramientas/pintar.html` y `git show 6c8456d:CLAUDE.md` (sección "Taller").

## Historial de decisiones

- **Estructura inicial:** Astro + model-viewer, con los productos en Markdown y los recursos en `public/`.
- **Visor 360°:** el visor quedaba más chico que las fotos porque el `:host` de model-viewer fija 300×150 px. Se corrigió con un contenedor cuadrado y `height: 100%`.
- **Rebranding 1:** se quitó toda mención a impresión 3D. Nombres usados: "Ni Sabías" (provisional) y luego "Tangible Estudio".
- **Rebranding 2 (2026-10-07):** se adoptó la identidad **Prismatika** (Design Studio · Xalapa) a partir de la lámina del usuario: paleta neón sobre ciruela, Krona One + Montserrat, isotipo de prisma, iconografía neón y las cinco líneas de producto. El usuario decidió mantener la regla de no mencionar la impresión 3D.
- **Rebranding 3 (2026-10-07):** la identidad pasa a **Prismatix**, "Estudio creativo · Xalapa", con la lámina "Electric Velvet × Sunset Artifact". El sitio cambió de neón oscuro a editorial ivory + terciopelo ciruela, con Playfair Display + Montserrat, el logo con la "A" en degradado, el destello, la sección Esencia y los íconos de línea fina. Se ignoró la sección "Experiencia de marca" porque mencionaba partes de coches.
- **Isotipo (2026-10-08):** se integró el isotipo oficial (cinta triangular) en el logo, la portada, el pie, el favicon y la imagen para compartir. Sustituye al prisma CSS y al favicon de destello.
- **Contacto (2026-10-08):** se agregó el correo `prismatixalapa@gmail.com`, se ocultaron WhatsApp e Instagram hasta tener datos reales y se repitió el llamado "Cuéntanos tu idea" en toda la página, con la sección y el formulario `#tu-idea`.
- **Herramienta del taller (2026-10-16):** se construyó en este orden:
  1. Una paleta "foto → filamentos".
  2. Proyectar fotos del cliente sobre modelos en blanco, alineando a mano.
  3. Convertir el GLB a color de Tripo.

  Las dos primeras se descartaron con material real: la foto suele ser un retrato de frente, el modelo es el cuerpo completo y su forma no coincide con el perro real. A propuesta del usuario quedó solo la ruta del GLB, con contraseña en un subdominio. Detalles en "Taller".
- **Pulido visual (2026-10-17):** con la misma marca (logo, fuentes y paleta) se hizo más editorial. Las mayúsculas espaciadas quedan solo en botones, navegación, el descriptor, el rótulo "Esencia" y la categoría del producto; los demás rótulos (formulario, filtros, valores) van en frase normal. Única animación de entrada: la portada al cargar. `[hidden]` lleva `display: none !important` en global.css para que el filtro oculte tarjetas aunque tengan `display` propio.
- **WhatsApp y catálogo real (2026-10-18):** WhatsApp 221 344 1015 pasa a ser el canal principal (antes Instagram). El catálogo muestra solo "Tu mascota en miniatura" con fotos reales + `TarjetaIdea`; el resto queda con `oculto: true`. Logo en Montserrat con la Λ.
- **Revisión con la skill `apple-design` (2026-11-16):** basada en las guías de diseño de Apple (HIG). Se oscurecieron el berry y el terracota usados como texto para pasar 4.5:1, los rótulos chicos subieron a 11–12 px, los botones pasaron de mayúsculas espaciadas a frase normal, la acción principal en teléfonos bajó a una barra fija inferior, se quitó el logo repetido del pie y el isotipo de `TarjetaIdea` dejó de flotar (la única animación continua es la de la portada). Se mantuvieron a propósito la paleta, las fuentes y el tema solo claro, porque vienen de la lámina de marca.
- **Inventario de filamentos (2026-11-16):** a pedido del usuario, la herramienta del subdominio pasó de "GLB → 3MF pintado" a un inventario de filamentos y colores, con los datos en Cloudflare KV para verlo igual en el celular y la compu. El inventario de partida es su Excel.
- **Biblioteca de ideas (2026-11-16):** pestaña Ideas para guardar links de modelos (MakerWorld, Printables, Thingiverse…) con foto y nombre. El usuario eligió "solo pegar link" (sin botón de marcadores ni servicios externos de vistas previas) y usarla desde el celular y la compu.
- **Pedidos (2026-11-17):** pestaña Pedidos para el seguimiento de pedidos (cliente, celular, productos, cantidades, anticipo y lo que resta), en el mismo Worker y KV que el resto del taller. Los datos de clientes quedan detrás de la contraseña.
- **Jornada del 2026-11-26** (en este orden):
  - **Pedidos "perdidos":** no se habían borrado; estaban en el KV local de la prueba (ver "Herramienta del taller"). Se copiaron los 2 pedidos reales al KV de Cloudflare.
  - **Cotizador:** el usuario trajo un cotizador hecho en un artifact de claude.ai y se integró como pestaña Cotizar con el estilo del taller. El texto que se copia para WhatsApp dejó de decir "impresa en 3D" y los filamentos, porque lo lee el cliente.
  - **Figuras con nombre:** a partir del sitio del suéter (Weltika) y las etiquetas de Dave W, pestaña Nombres. Se avisó que las etiquetas tienen licencia "Standard Digital File License" (solo uso personal) y el usuario dijo que va a comprar la licencia comercial; Weltika no publica licencia. Por eso los modelos no se suben al repositorio público. Decisiones del usuario: 2 colores (base + relieve y nombre) y varios nombres por placa. Las mallas se simplificaron juntando vértices a 0.1 mm (sin esto una placa pesaba cientos de MB). La vista previa empezó en canvas 2D y congelaba el navegador con 100 mil triángulos; se pasó a three.js.
  - **Suéter navideño y Suéter liso:** el usuario pidió el suéter de Weltika y luego una versión "sin diseño" para editarla en el slicer. Primero se hizo sin ningún adorno; el usuario corrigió: hay que conservar lo fijo del sitio y quitar solo lo que cambia con el tejido.
  - **Historial de pagos:** vista Pagos en la pestaña Pedidos, con el acumulado.
  - **Soporte para control GTA VI:** producto nuevo ($300, Souvenirs), con las fotos del usuario. Antes de publicar, el usuario lo revisó en el servidor de pruebas (`npm run dev`, también desde el celular en la red local).
  - **Edición limitada:** a pedido del usuario, la colección GTA VI (llaveros y soporte) lleva la etiqueta "Edición limitada"; es el primer uso del Electric Pink de la marca.
- **Otros nombres considerados:** Justo Eso, Me Faltaba, Chunche, Ocurrencia, Mira Nomás.

## Pendientes

### Sitio y marca

- Revisar la disponibilidad del @ en Instagram y TikTok.
- Reemplazar los productos de ejemplo por los reales, con fotos en el estilo fotográfico de la marca y modelos .glb.
- Si existe el isotipo en vector o PNG transparente de alta resolución, reemplazar los archivos de `public/marca/`. Si existe el wordmark oficial, reemplazar el tipográfico de `Logo.astro`.
- Opcional: redirigir `www.prismatix.mx` → `prismatix.mx` (Redirect Rule).
- Opcional: renombrar el Worker y el repositorio a "prismatix" (`name` en `wrangler.jsonc` y la URL de workers.dev cambiarían).
- Opcional: cambiar el correo de los commits (hoy es el de trabajo) y decidir si el repositorio pasa a privado. El código de la herramienta del taller también es visible en GitHub, aunque la página tiene contraseña.

### Códigos de descuento y tarjetas

- Los códigos son secretos, así que **nunca** van al repositorio (es público): solo están en el KV y en los PDF de imprenta.
- Los 150 códigos de las tarjetas (G-001 a G-100 y A-001 a A-050) se generaron al azar el 2026-11-29 y reemplazaron a los de 4 letras que traían los PDF originales (a pedido del usuario: que no fueran fáciles de adivinar); los PDF nuevos se dejaron en `Descargas\Prismatix_imprenta_codigos_nuevos`.
- El 2026-11-30 se sumaron A-051 a A-100 (lote "Tarjetas Aliado · folios 51-100", escritos directo al KV: 200 códigos en total) para imprimir 100 de cada tipo, y en las tarjetas se cambiaron dos textos que mencionaban la impresión 3D (Presentación: "Piezas personalizadas de arte y diseño"; Gracias sin descuento: "Tu pieza se hizo a mano y con calma").
- Los PDF finales para imprenta (100 tarjetas de cada tipo, verificados folio, código y QR contra el KV) están en `Descargas\Prismatix_imprenta_final`, acomodadas en pliegos carta (10 por hoja) y 12 × 18 in (24 por pliego), juntas y con marcas de corte por fuera, más las piezas sueltas. Los pliegos del zip de plantillas traen códigos y textos viejos.
- Regla de los QR (pedido del usuario, 2026-11-30): un solo QR por tarjeta, con una etiqueta que dice qué pasa al escanearlo; Gracias sin descuento ("SÍGUENOS") y Presentación ("REDES Y CONTACTO") llevan a `unit.link/prismatix.mx` (página de enlaces del usuario: web, Instagram, Facebook, WhatsApp y catálogo; sus enlaces se cambian ahí sin reimprimir) y Gracias con descuento / Aliado ("ESCANEA Y CANJEA") a WhatsApp con su código.
- **Pendiente:** mandarlos a imprimir y anotar en la vista Códigos a qué aliado se le dan las tarjetas A-.

### Nombres

- **Antes de vender:** comprar la licencia comercial de Winter Wishes (DM Letter Studio) si se usa esa letra; y la de las etiquetas de Dave W y pedir permiso a Weltika por el suéter (o diseñar un suéter propio de Prismatix).
- Hacer una impresión de prueba. El 2026-11-30 se laminó `Descargas\prueba-nombres-anclados.3mf` (esfera, casita, muñeco y ángel con las figuras rehechas como prismas) sin el aviso de regiones flotantes.
- Pedidos con nombres: hoy solo el Gingerbread personalizado lleva lotes con 3MF (sus 22 figuras son las de Nombres). Las esferas con nombre (pino, focos, tejida) y el llavero con nombre no tienen modelo en Nombres todavía.
- Opcional: que el nombre sea editable en el slicer. Haría falta copiar el formato de una parte de texto de Bambu/Orca (`text_info` en model_settings.config, como la parte "Name" del proyecto original, que ya no está en el Escritorio) y que la letra esté instalada en Windows; sin el archivo original no se pudo hacer ni probar.
- Opcional: agregar los otros tamaños (90 y 140 mm) y tejidos del suéter si el usuario los descarga del sitio.

### Taller

- Afinar los hex de los filamentos en el inventario con fotos de los carretes reales.
- Pedidos: el pedido #1 ya no está en el KV de Cloudflare; probablemente lo borró el usuario. Si no fue a propósito, hay copia en el KV local de la prueba. (Los datos de clientes no se escriben aquí: el repositorio es público.)
- Opcional: que el `git push` también despliegue la herramienta. Habría que cambiar el comando de deploy del build de Cloudflare a `npx wrangler deploy && npx wrangler deploy -c herramientas/wrangler.jsonc`. Hoy se despliega a mano.
