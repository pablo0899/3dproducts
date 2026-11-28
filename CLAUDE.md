# Contexto del proyecto: Prismatix (catálogo de productos)

Sitio web para mostrar un catálogo de productos. Cada producto tiene fotos y, opcionalmente, un modelo que el visitante puede girar en 360°, acercar y ver en realidad aumentada. Tiene que ser **fácil de mantener** (sin base de datos ni panel de administración) y verse bien **primero en celular**.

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

## Estructura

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
public/navidad/                Páginas en WebP, `catalogo-navidad-prismatix-2026.pdf` (el PDF re-comprimido: 3.3 MB en vez de 41, con sus enlaces y sin los metadatos de Canva) y `og.jpg`. Se generan con `python scripts/catalogo-navidad.py "<Catalogo Navidad.pdf>" public/navidad` (PyMuPDF + Pillow), que también imprime las zonas de los botones para `src/data/navidad.ts`
src/pages/404.astro            Página "Esto no existe… todavía." (la usa not_found_handling del Worker)
herramientas/                  Uso interno. No es parte del sitio; se publica aparte en https://herramienta.prismatix.mx con contraseña
  worker.js, wrangler.jsonc    Worker "prismatix-herramienta": página /entrar con la marca (solo contraseña = secreto CLAVE), cookie de sesión firmada con HMAC por 30 días, /salir, noindex. Sirve los archivos de esta carpeta y la API: /api/inventario, /api/ideas y /api/pedidos (GET/PUT de un JSON completo en el KV INVENTARIO; 409 si otro dispositivo guardó antes), /api/imagen/<id> (fotos de las ideas) y /api/vista-previa (nombre y foto de la página de un modelo)
  taller.css                   Estilos comunes: tokens de la marca, cabecera oscura, pestañas Filamentos | Ideas | Pedidos | Cotizar | Nombres (se deslizan de lado si no caben), filtros, botones y la hoja que sale de abajo
  inventario.html              Pestaña Filamentos: resumen (carretes, kg, colores, por comprar), búsqueda, filtros por tipo, vista Lista (por tipo, con − / + por carrete) y vista Colores (muro de carretes por tono), hoja para agregar/editar/eliminar, últimos movimientos y descarga en CSV para Excel
  inventario-inicial.js        Inventario de partida tomado de inventario_prismatix.xlsx (2026-11-16); solo se usa mientras el KV está vacío
  ideas.html                   Pestaña Ideas: biblioteca de modelos para probar después. Se pega un link y se llena con el nombre y la foto del sitio; si el sitio bloquea, el nombre sale del link y la foto es una captura (elegir archivo o Ctrl+V). Estados Por probar / Impresa / Descartada, categorías (varias por idea; de partida Temporada + las líneas de producto; se crean desde la idea con "+ Nueva" y se renombran o eliminan en "Editar categorías"), nota, búsqueda y filtros por estado y por categoría
  pedidos.html                 Pestaña Pedidos: seguimiento de pedidos de clientes. Cada pedido lleva folio (consecutivo, se asigna al aplicar la acción para que dos dispositivos no choquen), cliente, cómo contactarlo (Celular, Instagram o Correo: campos `via` y `contacto`; los pedidos viejos con `celular` se leen como Celular), productos (cantidad × precio; sugiere nombre y precio del catálogo y de pedidos anteriores), fecha del pedido y de entrega, estado (Por empezar / En proceso / Listo / Entregado / Cancelado), pagos (el primero es el anticipo; fecha, monto y forma de pago; botón "Liquidar") y nota. Calcula total, pagado y resta. Resumen: activos, por cobrar, para esta semana y atrasados. Filtros por estado, "Por cobrar" y "Atrasados"; búsqueda por cliente, producto, folio o celular. Selector Pedidos | Pagos: la vista Pagos es el historial de todos los pagos de todos los pedidos (también de los cancelados, marcados), con lo cobrado en total, en el mes, número de pagos y promedio, el total por mes y por forma de pago, la lista del más reciente al más viejo con el acumulado y el tipo (Anticipo, Abono, Liquidación o Pago completo), búsqueda y descarga en CSV. Botón para escribirle con el resumen del pedido según el medio: WhatsApp prellenado (wa.me, lada 52), Instagram (ig.me/m/<usuario>; el mensaje se copia porque no acepta texto) o correo (mailto con asunto y cuerpo) y descarga en CSV. El catálogo para sugerir precios sale de `catalogo.js`. **Pedidos con nombres (2026-11-28):** un producto del catálogo con `figuras` (hoy el Gingerbread personalizado) lleva **lotes** (`items[].lotes`: `titulo` con la entrega o nota, `figura` por defecto y `nombres: [{ nombre, figura? }]`); en la hoja cada lote se edita como texto, un nombre por renglón y «Luis — Osito» para otra figura, y la cantidad es el número de nombres. El importe usa los paquetes del catálogo si se cobra a precio de lista (se guarda en `items[].importe`). **Importar chat:** botón junto a "Nuevo pedido"; se sube el .zip exportado de WhatsApp (se abre con fflate) o se pega el texto, y `chat.js` arma el pedido (cliente, lotes, figuras, entrega "mañana" y el pago si el cliente escribe el mismo monto del total) y lo abre sin guardar, con una lista "Revisa antes de guardar". Ya guardado, el botón "Generar 3MF en Nombres →" abre `nombres.html?pedido=<id>`
  chat.js                      Sin dependencias (`window.TallerChat`, se prueba con Node): lee chats exportados de WhatsApp (iPhone y Android; día/mes o mes/día), detecta listas numeradas de nombres (si la numeración sigue, 1-5 y 6-11, es el mismo lote), listas de figuras (se reparten en orden y avisa si no cuadran), notas cortas del lote ("Estos para mañana" va al lote anterior; "Próxima semana", "Los osos" al siguiente), y calcula el precio con paquetes (`mejorPrecio`). Probado con el chat real de un pedido de 36 gingerbread (2026-11-28)
  catalogo.js                  Lista de precios del taller (`CATALOGO_PRISMATIX`): catálogo de Navidad 2026 y colección del sitio, con precio por pieza, paquetes (`packs`) y si es personalizado (`per`). La usan Cotizar (modo catálogo) y Pedidos (sugerencias). Un precio cambia aquí. También `FIGURAS_NOMBRES`: las 24 figuras de Nombres con las palabras que usan los clientes ("oso", "manopla", "esferas de cristal"…), sin acentos y en singular
  cotizador.html               Pestaña Cotizar, con dos modos (se recuerda el último en `prismatix-cotizador-modo`). **Pedido del catálogo** (2026-11-28): se tocan productos de `catalogo.js`, cada renglón lleva piezas, nota y, si es personalizado, los nombres (uno por renglón; cada nombre cuenta como pieza). Los renglones del mismo producto se juntan y los paquetes se combinan con programación dinámica para el precio más bajo (11 + 6 + 8 gingerbread = 2 paquetes de 12 + 1 suelta); avisa si unas piezas más cuestan lo mismo o menos. Envío, descuento, anticipo automático (70 % con personalizados, 50 % si no; reglas del catálogo de Navidad), resta, y "Copiar para WhatsApp" con el desglose y los nombres. Se guarda en `prismatix-pedido-catalogo-v1`. **Pieza a la medida** (viene de un artifact del usuario): calcula el precio al cliente por capas (material, luz y desgaste, tiempo, insumos, envío, comisión de cobro, ganancia y urgencia), cada una con interruptor para no cobrarla, y copia la cotización para WhatsApp. El texto copiado lo lee el cliente, así que no menciona impresión 3D ni filamentos. No usa el KV: los precios se guardan en localStorage (`prismatix-cotizador-v1`) de cada navegador
  nombres.html, nombres.js      Pestaña Nombres: figuras navideñas de galleta con el nombre del cliente. Se escribe una lista (un nombre por renglón), cada nombre lleva su figura, se elige la letra (Pacifico, Lobster, Mountains of Christmas "Navideña" o Sniglet "Redonda", en `fuentes/`, licencias OFL/Apache incluidas; y Winter Wishes de DM Letter Studio, agregada el 2026-11-28 a pedido del usuario: es gratis solo para uso personal, así que vive en `fuentes-licencia/`, que **no está en git** como `figuras/`, y la página avisa que para vender hay que comprar su licencia comercial en dmletterstudio.com) y el tamaño; el nombre se acomoda solo en el lugar que traía la figura (avisa en rojo si las letras quedan de menos de 6 mm de alto). **Acomodo con espacio libre (2026-11-28):** antes solo se revisaba el ancho y las colitas (G, g, y) o los remates altos se salían (en la prueba, 398 de 1680 combinaciones de figura × letra × nombre). Ahora `mapaLibre()` en `nombres.js` dibuja una cuadrícula de 0.2 mm con el espacio donde puede ir el nombre (en relieve: sobre la base, a 0.7 mm de la orilla y de los adornos; en grabado, el gorro de Santa: dentro de la franja de glaseado, a 0.5 mm), y `acomodarNombre()` revisa cada celda de las letras: si algo se sale, lo mueve hasta 4 mm arriba/abajo y 1.2 mm a los lados y, si no basta, lo reduce. Con eso se salen 0 de 1680; solo 15 combinaciones más quedan de menos de 6 mm. Si ni así cabe, la fila avisa "No cabe sin salirse". Vista previa en 3D (three.js) y descarga de un 3MF por placa de 256 × 256 mm (acomodo por renglones). Con `?pedido=<id>` carga los nombres y figuras de ese pedido (de `/api/pedidos`), con pastillas para elegir el lote ("Para mañana", "Los osos"…) y archivos `pedido-<folio>-<lote>-placa-N.3mf`; en ese modo no guarda la lista en el navegador para no pisar la escrita a mano. Cada figura es un objeto con 3 partes: Base (filamento 1), Glaseado y Nombre (filamento 2); en el gorro de Santa el nombre va grabado (`negative_part`). `nombres.js` no depende de la página (se probó con Node)
  figuras/                     NO está en git (.gitignore): el suéter navideño de Weltika (de `weltika-juan-110mm.3mf`, descargado de https://sueter-navidad.pages.dev/; el nombre "Juan" venía pegado al relieve y el script quita sus letras, que son las piezas sueltas del centro; de ahí salen dos figuras: "Suéter navideño" (con sus motivos) y "Suéter liso" (pedido del usuario: conserva lo que es igual en todos los tejidos del sitio —orilla, cuello, cenefas del pecho, resorte, franjas, corazones y puños de las mangas— y quita solo los motivos que cambian con el tejido —renos, estrellas, motivos de las mangas—, para ponerle el diseño a mano en el slicer; las piezas se quitan por su posición, calculada con las coordenadas que usa el `geometry.js` del sitio); Weltika no publica licencia, así que para vender hay que pedirles permiso) y las 22 figuras de "22 customisable Christmas gift tags" de Dave W (MakerWorld, licencia "Standard Digital File License": para vender hace falta su licencia comercial; el usuario la va a comprar, 2026-11-26). Se generan con `python scripts/figuras.py herramientas/figuras "<weltika-juan-110mm.3mf>" "<Ultimate Customisable Gift Tags.3mf>"` (los dos 3MF están en el Escritorio del usuario; cada figura guarda sus colores de vista previa y su `origen`): por figura un `.bin.gz` (base y adornos en Float32/Uint32, centrada y apoyada en Z=0, simplificada juntando vértices a 0.1 mm porque el STEP original trae hasta 470 mil triángulos), un `.png` para el selector y `figuras.json` con medidas y la zona del nombre (centro, ángulo, alto y ancho libre, medido contra la orilla y los adornos). Se publican con el despliegue manual de la herramienta, que sube la carpeta aunque git la ignore. Ojo: si se despliega desde otra PC sin esta carpeta (ni `fuentes-licencia/`), la pestaña Nombres se queda sin figuras (y sin la letra Winter Wishes)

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

## Decisiones y convenciones

- **Mobile-first**: los estilos base son para celular y se amplían con `min-width` (420 / 768 / 900 / 1100 px). Las áreas táctiles miden al menos 40–48 px.
- **Rendimiento**: el script de model-viewer solo se incluye en las páginas que renderizan `Visor3D`. El `.glb` se descarga cuando el visor se vuelve visible, es decir, al abrir la pestaña 360° (`data-src` → `src`).
- `touch-action="pan-y"` en el visor, para que el scroll vertical siga funcionando en móvil.
- **Formato 3D**: GLB, no STL. El STL se convierte con Blender u otra herramienta (ver `README.md`).
- Los estilos van con scope dentro de cada `.astro`. Los tokens globales solo se definen en `global.css`.
- **Catálogo actual (2026-11-26; el 2026-11-28 se sumaron las dos piezas navideñas, ver abajo):** "Tu mascota en miniatura", "Llaveros GTA VI · Vice City" (línea Souvenirs; $80 sencillo, $85 con texto grabado atrás; 8 diseños, colores a elegir, entrega 24–72 h) y "Funda de micrófono con tu logo" ($220 con dos colores; a partir del tercero, +$10 por color; línea Para creadores: funda de mano de 13.4 × 6.3 cm para micrófonos inalámbricos mini (hueco de 33 × 13 × 38 mm), con placa de logo en estrella, flor, corazón o cuadrado; no incluye el micrófono) y "Soporte para control GTA VI" (2026-11-26: $300, línea Souvenirs; base negra con el logo de GTA VI en relieve, para control de PlayStation 5 o Xbox Series), los cuatro con fotos reales, + `TarjetaIdea`. Los demás productos de ejemplo (SVG de relleno y GLB de script) siguen en el repo con `oculto: true` y se reactivan cuando haya piezas reales de su línea.
- **Temporada navideña (2026-11-26 → 2027-01-06, pedido del usuario):** capa encima del diseño normal que se prende y apaga sola. `TEMPORADA` en `src/config.ts` tiene las fechas (`desde`, `hasta`) y los textos. Un script `is:inline` en el `<head>` de `Base.astro` compara la fecha local del visitante y pone `data-temporada="navidad"` en `<html>`; `/?temporada=navidad` la fuerza y `/?temporada=no` la apaga, para revisar. En `global.css`: `.solo-navidad` solo se ve en temporada, `.sin-navidad` se esconde en temporada, y el terciopelo cambia el resplandor naranja por dorado (`--oro` `#e9b949`, solo decorativo). Qué cambia: barra arriba de la cabecera ("Temporada de regalos · Personalízalo…"; **el usuario no quiere prometer entregas antes de Navidad**, así que ningún texto menciona fechas de entrega), portada ("Regalos que nadie más va a tener.", botones "Ver regalos" + "Cuéntanos tu idea", copos de nieve (máscara SVG de 6 brazos) e isotipo con brillo dorado), catálogo "Regalos con historia", etiqueta dorada "🎁 Regalo ideal" y orden primero para los productos con `regalo: true`, botón "Lo quiero para regalo · WhatsApp" en el producto, en `#tu-idea` "Dale forma al regalo perfecto" con la casilla "Es para regalo", y `ArbolElfos.astro`: escena SVG suelta (sin tarjeta, a pedido del usuario). Tamaños, para que no tape contenido (el usuario pidió cuidar el espacio en móvil): en escritorio y tableta (desde 768 px) va completa en la esquina inferior izquierda, con ancho `clamp(96px, margen junto al contenido de 1200 px, 210px)` (el usuario no quiere el botón en escritorio; en pantallas de menos de ~1400 px roza la orilla del contenido); en teléfonos con la barra de acción va mini (38 px, solo el recorte del árbol) dentro de la barra, a la izquierda del botón (`Base.astro` le da `padding-left: 62px` a `.barra-accion` en temporada) y se esconde con ella; en la página de producto en teléfono (sin barra) es un botón redondo de 44 px en la esquina con el número de piezas, que abre el árbol mini de 66 px (empieza plegado; `prismatix-arbol-abierto` recuerda si lo abrió). Tocar ese botón no cuenta como clic. **Todo avanza por sesión, no por página** (el usuario quiere que se anime a explorar los productos): la entrada (el elfo sube la estrella y se prenden las luces) se ve solo la primera vez (`prismatix-arbol-entrada`; un script inline pone `.ae-sin-entrada` para que no parpadee), y cada clic en un elemento interactivo del sitio (enlaces, botones, tarjetas, pestañas, campos; selector `INTERACTIVOS`; los clics en fondos o textos sueltos no cuentan, a pedido del usuario) suma algo al árbol, alternando: el elfo de la escalera cuelga un adorno en el pino (15 lugares: esferas, destellos dorados y moños) y el del piso camina con un regalo hasta la pila (10 lugares; al llenarse reemplaza al más viejo). Con el pino lleno, todos los clics son regalos. La cuenta de clics (`prismatix-arbol-clics` en `sessionStorage`) se guarda antes de animar, así que un clic en un enlace también cuenta y la siguiente página ya lo muestra puesto. Cada elfo tiene su fila (máx. 3 en espera; los sobrantes aparecen directo). Con reduced-motion todo aparece sin animación. Al volver con Atrás o el gesto del trackpad, el navegador restaura la página desde el bfcache (copia vieja, y Safari reinicia las animaciones CSS, así que la entrada se repetía en Mac): un `pageshow` con `persisted` pone `.ae-sin-entrada` y redibuja el árbol desde `sessionStorage` (`sincronizar()`). Ojo: para saber si la escena está visible se usa `getClientRects()`, porque `offsetParent` siempre es null en un elemento `position: fixed`. Se probó y se quitó un filtro "¿Cuánto quieres gastar?" (el usuario no lo quiso). Los productos con `temporada: navidad` solo se ven en temporada y dejan de generarse si se compila después de `hasta` (`esVisible()` en `src/utils.ts`). El próximo año solo se cambian las fechas.
- **Catálogo de Navidad (2026-11-28):** el usuario hizo un catálogo en Canva (PDF de 16 páginas, 41 MB, con botones "Ordena aquí" a WhatsApp). Se promociona en temporada con: la barra de aviso arriba de la cabecera ("Ya llegó el catálogo de Navidad 2026 · Velo aquí" → `/navidad`), el enlace "Navidad" en la cabecera, el botón principal de la portada ("Ver el catálogo de Navidad"; "Ver regalos" pasa a secundario) y `BannerNavidad`. Dos piezas del catálogo pasaron a la colección como productos de temporada: "Esferas con su nombre" ($75) y "Gingerbread Village · Arma tu aldea" ($159), los dos en la línea Navidad; sus fotos son los recortes del PDF sobre un fondo cálido (4:5), hasta que haya fotos reales. Las "Gingerbread personalizables" del catálogo son las etiquetas de Dave W (ver Nombres: falta la licencia comercial).
- **Líneas visibles:** el filtro "Explora por línea" y el selector del formulario solo muestran las líneas con productos visibles; con una sola línea, el filtro no aparece. Debajo del catálogo, el `Llamado` dice "Muy pronto, nuevas colecciones."
- **Fotos:** formato 4:5 (galería, tarjetas y visor 360°), WebP de 1200×1500. Las fotos del iPhone llegan en HEIC y se convierten con PIL + `pillow-heif` (recorte a 4:5 ajustando el corte de arriba para no cortar orejas).
- En YAML, un `resumen` que contenga ": " debe ir entre comillas.
- Para revisar en móvil sin teléfono: Edge headless no baja de ~500 px de ancho, así que se usa una página temporal con un `<iframe>` de 390 px. Para páginas que cargan cosas después de abrir (la pestaña Nombres, la vista Pagos) `--screenshot` toma la foto antes de tiempo: funciona mejor manejar Edge por el protocolo de depuración (`--remote-debugging-port`, `Emulation.setDeviceMetricsOverride` a 390 px, esperar, `Runtime.evaluate` y `Page.captureScreenshot`; para la herramienta, la cookie de sesión con `Network.setCookie`). Usar un `--user-data-dir` propio y, al terminar, cerrar **solo** los procesos de ese perfil: el 2026-11-26 un `taskkill` de todos los `msedge.exe` cerró también el Edge del usuario.
- No hay backend: los pedidos llegan por correo (`mailto:`) o por WhatsApp (`wa.me`, cuando haya número), con el mensaje prellenado.

## Comandos

```bash
npm run dev             # localhost:4321 y red local (--host): accesible desde el celular en la misma Wi-Fi
npm run build           # compila a dist/ y valida el esquema de productos
npm run preview         # sirve el build
```

## Despliegue

- **Repositorio:** https://github.com/pablo0899/3dproducts (rama `main`, público). La cuenta de GitHub del proyecto es **pablo0899**, no pablo-0899. En esta PC la cuenta activa de `gh` puede ser pablo-0899, así que el repositorio tiene un credential helper local (`git config --local`) que usa `gh auth token --user pablo0899`. Por eso `git push` funciona sin tener que cambiar de cuenta.
- **Hosting:** Cloudflare **Worker** con assets estáticos (no Pages), en el plan gratuito. Se eligió porque el tráfico es ilimitado y permite uso comercial. Vercel Hobby se descartó porque no permite uso comercial.
- **URL pública:** https://prismatix.mx (y `www`). La de workers.dev, https://3dproducts.idipl0899.workers.dev, sigue activa.
- **Flujo:** cada `git push` a `main` dispara el build en Cloudflare (`npm run build`) y publica `dist/` con `wrangler deploy`.
- `wrangler.jsonc` tiene `workers_dev: true` y `preview_urls: true`, porque en el panel venían deshabilitadas. El `name` debe seguir siendo `3dproducts`, que es el nombre del Worker en Cloudflare.
- Comprobar sin publicar: `npx wrangler deploy --dry-run` (después de `npm run build`).
- **Herramienta interna (`herramientas/`):** es un Worker aparte, `prismatix-herramienta`, en `herramienta.prismatix.mx`.
  - **Por qué va aparte:** si estuviera en el mismo Worker, cada visita al sitio pasaría por código y contaría contra el límite gratuito de solicitudes.
  - **Despliegue:** el `git push` no la despliega. Se despliega a mano desde la raíz con `npx wrangler deploy -c herramientas/wrangler.jsonc`, y eso requiere `npx wrangler login` en la PC.
  - **Contraseña:** es el secreto `CLAVE`. Se cambia con `npx wrangler secret put CLAVE -c herramientas/wrangler.jsonc` o en el panel (Worker → Settings → Variables and Secrets). Se entra en `/entrar`, que solo pide contraseña; no hay usuario. La sesión dura 30 días en ese navegador, y cambiar `CLAVE` cierra todas las sesiones abiertas.
  - **Datos:** todo vive en el KV `INVENTARIO` (se llama así porque nació con el inventario): llave `inventario` (JSON con `filamentos` y `movimientos`), llave `ideas` (JSON con `ideas` y `categorias`; cada idea guarda los `id` de sus categorías), llave `pedidos` (JSON con `pedidos`; cada uno con `items` y `pagos`) y una llave `img:<id>` por foto de idea (WebP de 900 px que reduce la página; el tipo va en la metadata). En `wrangler.jsonc` va sin `id` para que wrangler lo cree en el primer despliegue. Cada cambio en la página es una acción chica (sumar/restar, guardar, borrar) que se guarda al momento en el navegador y se manda al Worker unos 0.7 s después; si responde 409, se toma la versión del Worker y se vuelven a aplicar las acciones pendientes. Sin conexión, los cambios esperan en el navegador. Abierta desde el disco, funciona solo con localStorage.
  - **Vista previa de links:** `/api/vista-previa` pide la página con un User-Agent honesto (`PrismatixTaller/1.0`) y lee `og:title` y `og:image`; la página le quita al nombre la cola del sitio ("… - Modelo de impresión 3D gratuito - MakerWorld"). Al guardar, el Worker descarga una copia de la foto al KV. Si el sitio responde 403 o con la verificación de Cloudflare ("Just a moment…"), contesta `bloqueado` y la página toma el nombre del link y pide una captura. **No se intenta saltar esos bloqueos** (ni fingir ser un navegador). En las pruebas del 2026-11-16 respondió MakerWorld (con el nombre en español) y bloquearon Printables y Cults; Thingiverse a veces sí y a veces no.
  - **Prueba local:** `npx wrangler dev -c herramientas/wrangler.jsonc --var CLAVE:prueba` (usa un KV local; se vacía con `npx wrangler kv key delete inventario --binding INVENTARIO --local -c herramientas/wrangler.jsonc`). `window.inventario` expone el estado para pruebas automáticas.
  - **Ojo, KV local ≠ KV de Cloudflare:** lo que se captura en `wrangler dev` (localhost:8787) se queda en el KV local (`--local`) y no aparece en herramienta.prismatix.mx. Así se "perdieron" los 2 primeros pedidos el 2026-11-26: se habían capturado en la prueba local antes de publicar la pestaña, y se copiaron al KV de Cloudflare con `npx wrangler kv key get pedidos --local …` + `npx wrangler kv key put pedidos --path <archivo> --remote …` (solo porque la llave no existía allá; nunca sobrescribir sin revisar). Para leer los datos reales: `npx wrangler kv key get <llave> --binding INVENTARIO -c herramientas/wrangler.jsonc --remote`. Cloudflare guarda en caché ~60 s el "no existe" de una llave recién creada.

## Dominio

- **Dominio:** `prismatix.mx`, comprado en **Akky** (2026-10-16) sin extras. No se contrató el "DNS Personalizado", las alertas SMS ni la seguridad avanzada. `prismatix.com` ya está registrado por otra persona.
- **DNS:** la zona está en Cloudflare (plan Free). En Akky solo se cambiaron los nameservers a `eugene.ns.cloudflare.com` y `saanvi.ns.cloudflare.com`.
- **Conexión con el Worker:** `routes` en `wrangler.jsonc` declara `prismatix.mx` y `www.prismatix.mx` con `custom_domain: true`. Cloudflare crea los registros DNS y el certificado al desplegar. No se configuran a mano en el panel.
- `site` en `astro.config.mjs` es `https://prismatix.mx`.
- La renovación de Akky es anual (~$689 MXN con IVA).
- **Correo:** Email Routing (MX `route1-3.mx.cloudflare.net`) reenvía `hola@prismatix.mx` a Gmail. El SPF debe quedar `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all` para poder enviar desde Gmail.

## Taller: de la foto del cliente a la impresora

Es la parte interna del negocio. La regla de no mencionar la impresión 3D aplica al sitio público, no aquí: la herramienta está detrás de contraseña y sin indexar.

### Equipo

- **Impresora:** Elegoo Centauri Carbon 2 Combo con el CANVAS (hasta **4 filamentos** por pieza) y la **boquilla de 0.4 mm** de fábrica.
- **Slicer:** ElegooSlicer 1.5, basado en OrcaSlicer, instalado en `C:\Program Files\ElegooSlicer`. Los perfiles del usuario están en `%APPDATA%\ElegooSlicer\user\default`.
- **Filamentos:** casi todos ELEGOO. El inventario real está en https://herramienta.prismatix.mx; el de partida salió de `C:\Users\idipl\OneDrive\Documentos\inventario_prismatix.xlsx` (23 filamentos, 25 carretes). Los hex son **estimados**, porque ELEGOO no publica códigos de color. El ABS Rosa no se combina con PLA en una misma pieza (temperaturas distintas).

### Flujo de trabajo

1. El cliente manda la foto de su mascota.
2. El usuario genera el modelo en **Tripo** (tripo3d.ai) y lo descarga en **GLB**, que es el formato que trae la textura (los colores). El STL y el 3MF de Tripo salen en blanco.
3. Se pinta y se rebana en ElegooSlicer.

### Figuras con nombre (pestaña Nombres)

- **Fuentes de las figuras:** el proyecto de Bambu Studio "Ultimate Customisable Gift Tags.3mf" (Dave W, MakerWorld, 22 etiquetas de galleta; cada figura trae una parte de texto "Name" que marca dónde va el nombre) y `weltika-juan-110mm.3mf` (descargado de https://sueter-navidad.pages.dev/). Los dos están en el Escritorio del usuario. `scripts/figuras.py` los convierte a `herramientas/figuras/` (ver "Estructura").
- **El suéter de Weltika por dentro** (se leyó su `geometry.js`): lienzo de 100 unidades que se pasa a mm con `(x-50)·ancho/100, (48-y)·ancho/100`; base de 2 mm y relieve de 0.8 mm. Fijo en todos los tejidos: orilla, cuello con rayas, cenefas del pecho (curvas `M 20 39 Q 50 51 80 39` y `M 29 65 Q 50 67 71 65`), resorte, y en las mangas franjas, fila de corazones y puños. Cambia con el tejido (Nórdico, Nieve, Esencial, Cachorro): motivos del pecho, fila de abajo y dos motivos por manga. El sitio permite 90, 110 y 140 mm; solo está el de 110 mm Nórdico.
- **3MF que genera la pestaña:** formato de Bambu (un archivo `3D/Objects/object_N.model` por figura, partes en `Metadata/model_settings.config` con su `extruder`, y `Application` = `BambuStudio-02.04.00.00` para que ElegooSlicer lea las partes). Cada figura lleva sus propias mallas (no se comparten entre objetos porque no se pudo comprobar que ElegooSlicer lo acepte).
- **Línea de comandos de ElegooSlicer 1.5.3.5:** no sirve para verificar 3MF. `--export-3mf` rechaza cualquier archivo con "Version Check: File Version … not supported by current cli version 2.4.2" (lo escribe en un `00000.log` en la carpeta actual; borrarlo) y con `--allow-newer-file` se cae, incluso con el proyecto original de Dave W. La comprobación tiene que ser abriendo el 3MF en el programa.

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
  - **Pedidos "perdidos":** no se habían borrado; estaban en el KV local de la prueba (ver "Despliegue"). Se copiaron los 2 pedidos reales al KV de Cloudflare.
  - **Cotizador:** el usuario trajo un cotizador hecho en un artifact de claude.ai y se integró como pestaña Cotizar con el estilo del taller. El texto que se copia para WhatsApp dejó de decir "impresa en 3D" y los filamentos, porque lo lee el cliente.
  - **Figuras con nombre:** a partir del sitio del suéter (Weltika) y las etiquetas de Dave W, pestaña Nombres. Se avisó que las etiquetas tienen licencia "Standard Digital File License" (solo uso personal) y el usuario dijo que va a comprar la licencia comercial; Weltika no publica licencia. Por eso los modelos no se suben al repositorio público. Decisiones del usuario: 2 colores (base + relieve y nombre) y varios nombres por placa. Las mallas se simplificaron juntando vértices a 0.1 mm (sin esto una placa pesaba cientos de MB). La vista previa empezó en canvas 2D y congelaba el navegador con 100 mil triángulos; se pasó a three.js.
  - **Suéter navideño y Suéter liso:** el usuario pidió el suéter de Weltika y luego una versión "sin diseño" para editarla en el slicer. Primero se hizo sin ningún adorno; el usuario corrigió: hay que conservar lo fijo del sitio y quitar solo lo que cambia con el tejido.
  - **Historial de pagos:** vista Pagos en la pestaña Pedidos, con el acumulado.
  - **Soporte para control GTA VI:** producto nuevo ($300, Souvenirs), con las fotos del usuario. Antes de publicar, el usuario lo revisó en el servidor de pruebas (`npm run dev`, también desde el celular en la red local).
  - **Edición limitada:** a pedido del usuario, la colección GTA VI (llaveros y soporte) lleva la etiqueta "Edición limitada"; es el primer uso del Electric Pink de la marca.
- **Otros nombres considerados:** Justo Eso, Me Faltaba, Chunche, Ocurrencia, Mira Nomás.

## Pendientes

- Pedidos con nombres: hoy solo el Gingerbread personalizado lleva lotes con 3MF (sus 22 figuras son las de Nombres). Las esferas con nombre (pino, focos, tejida) y el llavero con nombre no tienen modelo en Nombres todavía.

- Revisar la disponibilidad del @ en Instagram y TikTok.
- Opcional: redirigir `www.prismatix.mx` → `prismatix.mx` (Redirect Rule).
- Si existe el isotipo en vector o PNG transparente de alta resolución, reemplazar los archivos de `public/marca/`. Si existe el wordmark oficial, reemplazar el tipográfico de `Logo.astro`.
- Reemplazar los productos de ejemplo por los reales, con fotos en el estilo fotográfico de la marca y modelos .glb.
- Opcional: renombrar el Worker y el repositorio a "prismatix" (`name` en `wrangler.jsonc` y la URL de workers.dev cambiarían).
- Opcional: cambiar el correo de los commits (hoy es el de trabajo) y decidir si el repositorio pasa a privado. El código de la herramienta del taller también es visible en GitHub, aunque la página tiene contraseña.
- Taller: afinar los hex de los filamentos en el inventario con fotos de los carretes reales.
- **Nombres, antes de vender:** comprar la licencia comercial de Winter Wishes (DM Letter Studio) si se usa esa letra; y la de las etiquetas de Dave W y pedir permiso a Weltika por el suéter (o diseñar un suéter propio de Prismatix).
- **Nombres:** abrir un 3MF de la pestaña en ElegooSlicer y confirmar que Base va al filamento 1 y Glaseado y Nombre al 2; después, una impresión de prueba. Ninguna de las dos se ha hecho.
- Nombres, opcional: agregar los otros tamaños (90 y 140 mm) y tejidos del suéter si el usuario los descarga del sitio.
- Pedidos: el pedido #1 ya no está en el KV de Cloudflare; probablemente lo borró el usuario. Si no fue a propósito, hay copia en el KV local de la prueba. (Los datos de clientes no se escriben aquí: el repositorio es público.)
- Taller, opcional: que el `git push` también despliegue la herramienta. Habría que cambiar el comando de deploy del build de Cloudflare a `npx wrangler deploy && npx wrangler deploy -c herramientas/wrangler.jsonc`. Hoy se despliega a mano.
