# Historial general del proyecto Papelería Denhil

## Propósito y alcance

Este documento reúne la evolución registrada del sitio de Papelería Denhil desde la primera versión del proyecto hasta los cambios más recientes del 26 de noviembre de 2026. Se organiza por etapas para distinguir la construcción inicial de las mejoras posteriores. La numeración de los Sprints 1 a 5 procede del historial del proyecto; la última etapa se agrupa como Sprint 6 por sus objetivos de catálogo y navegación.

## Inicio del proyecto y Sprint 1: primera versión funcional

### Base técnica y estructura inicial

- Se creó la aplicación con React y Vite, con sus dependencias, configuración de desarrollo y compilación.
- La interfaz se construyó inicialmente en una aplicación de una sola página, con la lógica principal concentrada en `App.jsx` y los estilos en `App.css`.
- Se incorporaron la identidad de Papelería Denhil, el favicon, los iconos y las fotografías de la tienda y de productos.
- El historial de Git ubica la primera versión del proyecto y sus primeros ajustes el **29 de octubre de 2026**. Los commits iniciales reflejan tanto la carga de archivos como la consolidación y organización de recursos.

### Funciones y contenido de la versión inicial

- Se prepararon las secciones de Inicio, Catálogo, Servicios, Promociones y Contacto dentro de la misma página.
- Se incluyeron productos con categorías, presentaciones y datos para mostrarlos en la tienda.
- Se añadió un carrito que conserva su contenido en el navegador y permite preparar el pedido para enviarlo por WhatsApp.
- Se integraron enlaces de contacto y llamadas a la acción para cotizaciones, listas escolares, impresiones y otros servicios.
- Se agregaron fotografías de la papelería y de productos, que posteriormente quedaron organizadas en `public/marcas/`.

> **Nota de cronología:** el historial conservado permite confirmar la base técnica, las funciones iniciales y la fecha de los primeros commits, pero no conserva las instrucciones originales de cada ajuste de esta etapa. Por eso este apartado resume el estado inicial identificable en el código y en Git, sin atribuirle solicitudes no documentadas.

## Sprint 2: simplificación de la interfaz y página de historia

### Limpieza de Inicio y navegación

- Se eliminó la franja superior (topbar), que repetía información de pagos, horarios y canales de atención.
- Se quitaron del hero las estadísticas de años de servicio, atención personalizada y cantidad de artículos.
- Se retiraron los estilos asociados a los elementos eliminados.
- La información útil de contacto se mantuvo en el sitio y se reorganizó en su sección correspondiente.

### Historia del negocio

- Se trasladó la historia extensa fuera del flujo principal de la tienda a una vista independiente, accesible mediante `?vista=historia`.
- Se añadió el acceso **Nuestra historia** a la navegación de la tienda.
- La vista conserva la narración, los valores del negocio, la fotografía y la cita familiar, e incluye una forma de volver a la tienda.
- Se actualizó también el acceso a la historia desde el pie de página.

## Sprint 3: ubicación correcta y contacto centralizado

### Corrección de ubicación

- Se reemplazó la dirección provisional por la ubicación compartida en Google Maps: **Cenegal 21, Colonia Atlanta, 54740 Cuautitlán Izcalli, Estado de México**.
- Se actualizaron el enlace de Google Maps y el texto utilizado en el mapa incrustado.

### Pestaña Contacto

- Se concentraron en una sección específica la dirección, el mapa, los horarios, el estado dinámico de abierto o cerrado y los enlaces de atención.
- Se añadieron ahí los accesos a WhatsApp y Facebook.
- Se retiraron de la tarjeta de la tienda en Inicio la dirección, los horarios y el estado de apertura para evitar información duplicada.
- Se conservaron los accesos contextuales de WhatsApp para pedidos, cotizaciones y servicios.

## Sprint 4: revisión de datos, limpieza y organización

### Consistencia y mantenimiento

- Se dejó una fuente única para la dirección usada en la interfaz y en la búsqueda del mapa.
- Se centralizaron los horarios para que la información visible y el cálculo de abierto/cerrado dependan de los mismos datos.
- El estado de apertura se calcula al cargar y se actualiza cada minuto.
- Se movió el cálculo del año actual fuera del renderizado para evitar advertencias de pureza de React.
- Se eliminaron la importación duplicada de Plus Jakarta Sans, los estilos e importación de Material Symbols no utilizados y dos copias no referenciadas de `icons.svg`.
- Se retiraron del pie de página métodos de pago y un acceso general a WhatsApp que duplicaban información disponible en otras secciones.
- Se eliminó el botón de aviso de privacidad que solo mostraba texto de prueba y no enlazaba a una política real; no se inventó contenido legal.
- Se actualizó `index.html` con idioma `es-MX` y un título descriptivo.
- En la revisión actual se retiró la referencia al favicon `/favicon.svg`, que ya no existe en `public/`, para evitar una solicitud fallida.

### Organización del código por páginas

- Se separó cada pestaña en su propio directorio, con componentes JSX y estilos CSS:
  - `src/pages/inicio/`
  - `src/pages/catalogo/`
  - `src/pages/historia/`
- Contacto, Servicios y Promociones se organizaron como secciones de Inicio, no como carpetas independientes; sus componentes y estilos quedaron en `src/pages/inicio/`.
- El catálogo completo y la tarjeta reutilizable de producto quedaron dentro de `src/pages/catalogo/`.
- Los datos importantes se centralizaron en `src/data/`: productos y categorías en `catalogo.js`, temporadas y servicios en `servicios.js`, y ubicación, horarios, mapas, fotos y enlaces de contacto en `tienda.js`.
- La configuración y las funciones compartidas se reubicaron en `src/data/configuracion.js`, junto con los datos del negocio; ya no se requiere una carpeta `src/shared/`.
- `src/App.jsx` quedó como punto de composición de las páginas y administración del estado compartido de navegación, búsqueda y carrito.
- Se revisaron las carpetas y los recursos. Se conservaron las imágenes utilizadas, las dependencias instaladas y los archivos generados de compilación; no se identificaron carpetas de código innecesarias que fuera seguro retirar.

## Sprint 5: actualización visual

### Paleta, botones y navegación

- Se cambió el fondo general a un amarillo ligero y se ajustó el fondo de las secciones para diferenciarlas con una superficie más clara.
- Se establecieron botones principales azules claros y botones secundarios blancos con borde y texto azules.
- Después de revisar el contraste, se aclararon las superficies de las secciones respecto de la propuesta inicial de amarillo más intenso.
- Se quitó **Cotizar por WhatsApp** de la navegación superior. Se mantuvieron los botones de WhatsApp que tienen una función contextual dentro de Inicio, Productos, Servicios y Contacto.
- Se redujo el ancho visual de las secciones y se añadieron márgenes entre ellas, también en Inicio e Historia; se ajustaron rellenos y márgenes en pantallas pequeñas.

### Corrección del encabezado en móviles

- Se detectó un error de diseño en teléfonos: el enlace **Nuestra historia**, el botón del carrito y el menú de tres barras se salían del encabezado porque logo, buscador y controles competían por el espacio de una sola fila.
- Se reorganizó el encabezado móvil en dos filas: logo y controles compactos arriba, buscador a todo el ancho abajo.
- En pantallas de hasta 760 px, los botones de historia y carrito muestran solo sus iconos para evitar el desbordamiento; conservan sus nombres accesibles. El botón del menú también usa un espacio fijo para alinearse con los demás controles.

### Actualización de logo y paleta de la interfaz

- Se incorporó `public/marcas/logoPape.jpeg` como logo en los encabezados de la tienda, Historia y Catálogo completo, y como favicon del sitio.
- Se unificaron los estilos alrededor de los colores de marca: azul marino para navegación y texto destacado, naranja para acentos, y fondos crema cálidos.
- La paleta se aplicó a las pestañas de Inicio, Productos y Contacto, a las secciones de Servicios y Promociones, y a las vistas de Historia y Catálogo completo; incluye encabezados, botones, filtros, tarjetas, campos y estados de foco.
- Se conservaron los colores funcionales de estados y contacto, como disponibilidad, alertas y WhatsApp.

## Sprint 6: catálogo, filtros y experiencia de productos

### Catálogo de Productos

- Se trasladaron las categorías que estaban en Inicio a la pestaña **Productos** y se organizó la navegación principal en Inicio, Productos y Contacto; Servicios y Promociones permanecen como secciones de Inicio.
- Se sustituyó la presentación en cuadros por un carrusel horizontal de tarjetas de producto.
- Se ajustó la proporción de las tarjetas: menos ancho y mayor altura; también se estilizó la selección de presentaciones del producto.
- Se colocó un filtro visual por categoría dentro de la sección de Productos. Al seleccionar una categoría, el carrusel reemplaza su contenido y muestra exclusivamente los productos cuya categoría coincide.
- Al seleccionar **Todos los productos** se vuelve a mostrar el conjunto general disponible en el carrusel.
- El carrusel muestra como máximo diez productos y termina con una tarjeta que invita a abrir el catálogo completo.
- Se añadieron controles para desplazarse por el carrusel y un acceso **Ver catálogo completo** ubicado en la tarjeta final.

### Catálogo completo y búsqueda

- Se creó una vista independiente, accesible mediante `?vista=catalogo`, con todos los productos organizados por categoría.
- Se añadió un buscador dedicado que permite buscar por nombre, descripción, marca, etiqueta o categoría.
- Se añadieron filtros por categoría tanto en la pestaña Productos como en el catálogo completo.
- En el catálogo completo se pueden combinar la búsqueda y la categoría; en Productos, elegir una categoría muestra los productos correspondientes y **Todos los productos** restablece la vista general.
- La búsqueda ignora diferencias de mayúsculas y acentos.
- Cuando no hay coincidencias, se muestra un mensaje y una opción para consultar disponibilidad por WhatsApp.

### Datos, imágenes y solicitud de monografías

- Los 20 productos actuales se mantienen en `src/data/catalogo.js`, separados de los componentes visuales.
- Se asignaron las 15 fotografías disponibles en `public/marcas/` a sus productos correspondientes: lápices Maped y Stabilo, gomas Factis y Pelikan, adhesivos Pritt, Dixon y Top, cartulina, monografías, folders carta y oficio, pinturas Politec y Vinci, y plastilinas Pelikan y Makyco.
- Se corrigieron las extensiones de tres archivos que contenían imágenes WebP pero estaban nombrados como JPEG; ahora usan `.webp` y sus rutas del catálogo coinciden con el formato real.
- Se retiró el marcador de imagen inexistente. La comprobación de rutas confirmó que los 20 productos apuntan a archivos existentes.
- La ficha de **Monografías** incluye un campo para indicar el tema buscado. El texto se conserva en el carrito, diferencia artículos de temas distintos y se añade al mensaje de WhatsApp.

| Producto | Imagen local |
| --- | --- |
| Lápices Maped | `public/marcas/lapicesmaped.jpeg` |
| Lápices de dibujo Stabilo | `public/marcas/lapicesstabilo.jpeg` |
| Goma Factis | `public/marcas/gomadeborrarfactis.jpeg` |
| Goma Pelikan | `public/marcas/gomadeborrarpelikan.jpeg` |
| Adhesivo Pritt | `public/marcas/lapizadhesivopritt.webp` |
| Adhesivo Dixon | `public/marcas/lapizadhesivodixon.webp` |
| Adhesivo Top | `public/marcas/lapizadhesivotop.jpeg` |
| Cartulina | `public/marcas/cartulina.jpeg` |
| Monografías | `public/marcas/monografias.webp` |
| Folder tamaño carta | `public/marcas/foldercarta.jpeg` |
| Folder tamaño oficio | `public/marcas/folderoficio.jpeg` |
| Pintura acrílica Politec | `public/marcas/pinturaacrilicapolitec.jpeg` |
| Pintura acrílica Vinci | `public/marcas/pinturaacrilicavinci.jpeg` |
| Barra de plástico Pelikan | `public/marcas/plastilinapelikan.jpeg` |
| Barra de plastilina Makyco | `public/marcas/plastilinamakyco.jpeg` |

## Resultado actual del proyecto

- Sitio de tienda en una página con navegación entre Inicio, Productos y Contacto; Servicios y Promociones aparecen como secciones de Inicio.
- Vistas separadas para la historia del negocio y el catálogo completo.
- Catálogo con 20 productos, categorías, búsqueda, presentaciones, imágenes locales, carrito persistente y pedido preparado para WhatsApp.
- Datos de ubicación, horarios y configuración reutilizable centralizados.
- Código organizado por páginas y datos en `src/data/`, sin una carpeta adicional de utilidades compartidas.
- Interfaz con paleta azul marino, naranja y crema, superficies claras, navegación simplificada y encabezado adaptable a móviles.

## Archivos y áreas principales

- `index.html`: idioma y título del sitio.
- `src/App.jsx` y `src/App.css`: composición de vistas, navegación, estado compartido y estilos generales.
- `src/index.css`: estilos globales.
- `src/pages/`: páginas, componentes y estilos organizados por sección.
- `src/pages/catalogo/`: componentes y estilos del catálogo.
- `src/pages/inicio/`: Inicio y las secciones de Contacto, Promociones y Servicios, con sus estilos.
- `src/data/`: catálogo, servicios, temporadas, contacto, ubicación, horarios, mapas, fotos de tienda y configuración reutilizable.
- `public/marcas/`: fotografías de la tienda y productos.

## Validación registrada

- Durante los Sprints 2 y 3 se ejecutó `npm run build`.
- Durante la revisión y organización del Sprint 4 se ejecutaron `npm run lint` y `npm run build`; también se verificaron datos repetidos, IDs, horarios y referencias a imágenes.
- En los cambios visuales del Sprint 5 se volvieron a ejecutar `npm run lint` y `npm run build`.
- Para las mejoras de catálogo del Sprint 6 se confirmó la compilación con `npm run build`.
- En la revisión actual `npm run lint`, `npm run build` y `git diff --check` finalizaron correctamente; además, se comprobaron las rutas de imágenes de los 20 productos.
- Para corregir el desbordamiento del encabezado en teléfonos, `npm run lint`, `npm run build` y `git diff --check` finalizaron correctamente.
- Para actualizar el logo y la paleta, se revisaron las vistas de tienda, Historia y Catálogo completo en anchos de 320 px y 1280 px: los encabezados caben, no hay desbordamiento horizontal y el logo carga en todas. No se detectaron errores de consola ni errores de ejecución en el navegador; `npm run lint`, `npm run build` y `git diff --check` finalizaron correctamente.
- No se añadieron pruebas automatizadas; las verificaciones registradas fueron principalmente lint, compilación y comprobaciones puntuales de datos y rutas.

## Pruebas funcionales realizadas como usuario

**Fecha:** 26 de noviembre de 2026. **Entorno:** aplicación local en `http://localhost:5173/`; pruebas interactivas en escritorio y con viewport móvil de 390 × 844. Se verificaron los flujos principales de la interfaz, sin enviar mensajes ni completar acciones en servicios externos.

La tabla conserva pruebas interactivas de una versión anterior del catálogo. La validación actual de datos e imágenes se registra en la sección **Validación registrada**.

| Función | Prueba y resultado observado | Estado |
| --- | --- | --- |
| Inicio | Cargó el título del sitio, el hero, la promoción y las secciones principales. | Aprobada |
| Navegación y búsqueda general | El buscador mostró sugerencias; buscar `lapices` encontró **Lápices de grafito** aunque el nombre contiene acento. Enter llevó a los resultados filtrados. | Aprobada |
| Categorías de Productos | **Papelería Escolar** mostró cuadernos; al cambiar a **Oficina & Archivo**, los cuadernos dejaron de aparecer. | Aprobada |
| Carrusel | Mostró exactamente diez tarjetas de producto y la tarjeta final para abrir el catálogo completo. | Aprobada |
| Presentación del producto | En **Cuadernos Profesionales** se pudo cambiar de presentación; la opción **Cuadro grande** se conservó en el artículo agregado. | Aprobada |
| Carrito | Agregar, aumentar cantidad, quitar una unidad, vaciar el carrito y volver a cargar la página funcionaron. La cantidad persistió tras recargar y el carrito pudo regresar al estado vacío. | Aprobada |
| Preparar pedido | El enlace del carrito generó una URL de WhatsApp que incluía el producto. No se abrió WhatsApp ni se envió el pedido. | Aprobada con alcance limitado |
| Catálogo completo | La vista `?vista=catalogo` cargó. Buscar **Crayola** y filtrar **Mercería & Arte** devolvió el producto esperado; una búsqueda sin coincidencias mostró el aviso y el enlace de consulta por WhatsApp. | Aprobada |
| Historia | La vista `?vista=historia` presentó la historia y el enlace para volver a la tienda. | Aprobada |
| Servicios y temporadas | Se mostraron los servicios, las instrucciones de impresión y las secciones de temporada; sus enlaces generaron destinos de WhatsApp. | Aprobada |
| Promoción | La promoción y su botón de consulta aparecieron; el botón generó el enlace de WhatsApp esperado. No se simuló ni calculó un descuento en el carrito. | Aprobada con alcance limitado |
| Contacto | Se mostró la dirección **Cenegal 21**, los horarios, el estado **Abierto ahora** durante la prueba, y los enlaces de Maps y WhatsApp. El mapa incrustado tenía una URL de Google Maps configurada. | Aprobada en interfaz |
| Menú móvil | A 390 × 844 se desplegó el menú y permitió navegar a Contacto. | Aprobada |
| Lint y compilación | `npm run lint` y `npm run build` finalizaron correctamente desde la carpeta del proyecto. | Aprobada |

### Estado actual de imágenes de productos

La nota anterior de 77 productos ya no describe el catálogo actual. La revisión de `src/data/catalogo.js` encontró **20 productos**, todos con una ruta de imagen existente en `public/marcas/`; no quedan referencias a `/marcas/sin-imagen.jpeg`.

### Límites de estas pruebas

- Los enlaces de WhatsApp, Facebook y Google Maps se inspeccionaron en la interfaz; no se completó navegación externa, envío de mensajes ni interacción con cuentas reales.
- El estado de apertura se observó en el momento de la prueba, pero no se probaron todos los límites horarios ni cambios de zona horaria.
- El carrito cuenta artículos y prepara una solicitud; no procesa pagos, no calcula importes y no confirma existencias. La promoción es informativa y no se aplica automáticamente.
- No existe un comando de pruebas automatizadas en los scripts del proyecto. La validación funcional anterior fue interactiva y complementa el lint y la compilación, pero no sustituye pruebas unitarias o de integración.

## Registro de Git y estado de los cambios

- El historial del repositorio comienza el **29 de octubre de 2026** con la base del proyecto y registra los ajustes de la primera versión.
- El **25 de noviembre de 2026**, los cambios de ubicación y reorganización de contacto de los Sprints 2 y 3 se guardaron en el commit `a9f98a9`, con el mensaje: `Sprint 2 y 3, correccion de ubicacion y recomposicion de datos`.
- La organización del Sprint 4 y los cambios de interfaz y catálogo se guardaron el **26 de noviembre de 2026** en el commit `5ca4e89` (`Sprints 4-6: organización, interfaz y catálogo`).
- La configuración de publicación en Netlify se guardó ese mismo día en el commit `9a448b3` (`Add Netlify deployment configuration`).
- La actualización del logo institucional, la paleta azul marino/naranja/crema y las comprobaciones visuales de las vistas también se registran con fecha **26 de noviembre de 2026**.
- Este informe incluye la organización de datos, la asignación de fotografías, el campo de tema de Monografías, la corrección documentada del desbordamiento móvil y la nueva identidad visual.
