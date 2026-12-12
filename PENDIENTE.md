# Lo que falta

## Portada · cambio local posterior

Crear primero, borrado confirmado solo para viajes propios y protección de
fichas fijas: implementado localmente, sin publicar. Ver
[PORTADA_2026-12-11.md](PORTADA_2026-12-11.md) para vista previa y comprobaciones.

## Revisión actual · 11/12/2026

Ver [REVISION_2026-12-11.md](REVISION_2026-12-11.md) para evidencia y límites.
Balance de producto y ensayos sin servidor:
[BALANCE_VIAJES_2026-12-11.md](BALANCE_VIAJES_2026-12-11.md).
Se han reproducido en aislamiento tres defectos y corregido localmente en dev: los
service workers eliminan cachés de otras apps; eliminar en el editor usa `e`
sin declararla; importar continúa aunque no se haya podido guardar localmente.
También se propone asegurar la cola del diario, comprobar el ámbito real de
acceso a datos y facilitar importaciones con vista previa y sin duplicados.
La suite inicial pasó sus 615 comprobaciones. Con las 14 regresiones añadidas,
la suite completa del código corregido pasa sus 629 comprobaciones. No se han publicado
correcciones; los viajes personales quedan fuera
del repositorio público. Las estimaciones históricas de precio/esfuerzo de este
documento no han sido verificadas y no deben tomarse como presupuesto vigente.

Segunda actuación: indicador offline mejorado localmente, separando las páginas
y dependencias de la app de los datos reales del viaje; 13 regresiones nuevas y
reapertura/edición/exportación con un viaje ficticio y servidor detenido.
Se comprobó la recuperación al restaurarlo, sin sincronización real de cuenta.
Pendientes: recuperar la sesión existente de los dos iPhone, verificar el ámbito
compartido, cola persistente del diario, edición completa de alojamiento/horarios,
próximo viaje e importación con vista previa y detección de duplicados.

Ordenado por lo que más cambia las cosas, no por lo que más cuesta.

---

## 1 · Unificar el motor  ·  fases 1 y 2 hechas

**Fase 1 (v72–v98).** `assets/app.js` es el motor compartido: ubicación, mapas,
búsquedas, cámara, documentos, pernoctas, alojamiento y el vistazo del día.

**Fase 2, hecha.** Eslovenia y Asturias ya no llevan sus datos dentro del HTML:
están en `eslovenia/datos.js` y `asturias/datos.js`. El HTML pone la estructura,
`assets/app.js` el motor y `datos.js` el viaje.

- Eslovenia: 2.279 → 1.912 líneas de HTML + 381 de datos.
- Asturias: 1.831 → 1.563 líneas de HTML + 281 de datos.
- La guía se unificó dentro del viaje (`viaje.guia`); antes Eslovenia la tenía
  suelta y Asturias dentro. El motor la indexa con `indexaGuia()`.
- Todos los bloques que no comparten los dos viajes son opcionales de verdad:
  `guia`, `info`, `vuelos`, `acceso`, `coche`, `seguros`, `telefonos`,
  `alojamientos`. Un viaje sin ellos abre igual.

**Un viaje nuevo ya es un archivo de datos, no una app entera.**

---

### Cómo estaba antes, para no olvidar por qué se hizo

**Lo que pasaba.** Había cuatro apps con el mismo código copiado: portada, visor,
Eslovenia y Asturias. Cada arreglo hay que hacerlo cuatro veces y cada repetición
es una ocasión de romper algo.

**Cuánto duele ya.** En una sola tarde esto provocó, como mínimo: la pestaña de
Reservas en blanco, la barra inferior oscura en modo claro, textos invisibles al
sol, `navegarXY` usada sin definir, las fotos colándose en todos los días, y el
botón de situarme roto en el visor. Todos por lo mismo: tocar lo mismo en varios
sitios y que uno se quede atrás.

**Qué habría que hacer.** Sacar el motor a `assets/app.js` y que cada viaje sea
solo su archivo de datos. El service worker lo guarda una vez y sirve para todos,
así que el funcionamiento sin cobertura no se pierde.

**Cuidado con:** las apps a medida tienen bloques propios —Eslovenia tiene
vuelos, seguros y guía de 39 fichas; Asturias tiene park4night—. El motor debe
permitirlos sin obligar a que todos los viajes los tengan.

**Cuándo.** Ahora. Es lo que más riesgo quita y lo único que impide seguir
añadiendo con tranquilidad.

---

## 2 · Que Eslovenia y Asturias se puedan editar  ·  hecho

Pestaña Información → **Editar este viaje**. El viaje pasa a los viajes del móvil
con su id de siempre (`eslovenia`, `asturias`, obligatorio: `viaje_diario` y
`viaje_fotos` ya tienen filas con esas claves) y se abre en el editor.

`viajeEnUso()` decide cuál manda: la copia guardada si la hay, si no la del
archivo. Y solo la acepta si tiene días, para que un guardado a medias no deje
la app sin itinerario en carretera. **Volver al viaje original** deshace.

La guía y las reservas se conservan aunque el editor todavía no las enseñe: hay
una prueba que compara campo por campo tras abrir y guardar sin tocar nada.

**Lo que falta de esto**, sin prisa:

- El editor no tiene formularios para guía, vuelos, coche, seguros, teléfonos ni
  alojamientos. Se conservan, pero para cambiarlos hay que tocar `datos.js`.
- La fecha de salida de Asturias sigue en `PREF.salida`, en el `localStorage` de
  cada móvil, en vez de en `viaje.desde`. Moverla la haría sincronizable, pero
  **es un cambio de comportamiento**, no un refactor: hoy cada teléfono puede
  tener la suya. Decidirlo antes de tocarlo.
- `vistaInfo()` sigue escrita a mano en cada app, con sus claves (`conducir`,
  `perras`, `furgo`…). Convertir `info` en una lista de secciones recorrible la
  dejaría en un solo bucle. No corre prisa: es presentación de cada app, no del
  motor, y Asturias intercala park4night entre bloques.

---

## 3 · Mapas sin cobertura

**Por qué no está hecho, con honestidad.** Es lo más difícil de la lista: las
teselas pesan decenas de megas, iOS borra el almacenamiento de las webs que no se
usan en unas semanas, y OpenStreetMap prohíbe la descarga masiva en sus
condiciones de uso.

**Alternativa realista.** Que el usuario se descargue la zona en **Organic Maps**
y enlazar desde la app. Menos vistoso, funciona seguro.

---

## 4 · Enchufar Organic Maps

App de mapas offline con datos de OpenStreetMap: trae caminos de montaña,
fuentes y refugios que Google no tiene.

**Qué falta.** Comprobar en un iPhone si responde a `om://`. Si abre, añadir un
botón por parada. Si no, dejar el aviso de «descárgate la zona antes de salir».

---

## 5 · Que la app llame sola a la IA

Hoy el editor prepara la petición, la pegas en Claude o ChatGPT y traes la
respuesta a Importar. Funciona y no cuesta nada, pero son tres pasos manuales.

**Qué habría que hacer.** Una función en Supabase que guarde la clave y haga de
intermediaria.

**Coste real.** Con Sonnet, unos 3–5 céntimos por viaje generado.

**Cuidado con:** poner límite de gasto mensual en la consola antes de nada, y un
tope de peticiones por usuario en la propia función.

---

## 6 · Compartir con gente de fuera

Las políticas de Supabase dan acceso a todo a **cualquiera que inicie sesión** en
el proyecto. Mientras lo usen dos personas no hay problema, pero si se comparte
de verdad hay que cerrarlo: que cada cuenta vea solo lo suyo, o marcar qué viajes
son compartidos.

Es media hora de SQL. **Hacerlo antes de dar el enlace a nadie más.**

---

## 2b · Lo que hay que comprobar en un iPhone

**Esto es lo único del hito que no se puede dar por bueno sin probarlo.**

Editar Eslovenia o Asturias pasa el viaje al editor por el almacén del móvil.
En iOS, una app añadida a la pantalla de inicio tiene su propio almacén,
separado del de Safari: WebKit lo confirma como intencional en el bug 181849, y
**ningún** almacén del navegador escapa a esa partición (ni IndexedDB, ni Cache,
ni `sessionStorage`).

Lo que no se ha podido verificar con ninguna fuente: si `location.href` hacia
otra carpeta, **desde una app instalada sin manifest**, se queda dentro del
contenedor o sale a Safari. De eso depende todo, y solo se sabe probando.

Por eso el traspaso **no lo supone**: lleva acuse de recibo. Si el editor no
recibe el viaje, lo dice y ofrece copiar y pegar, en vez de abrir un viaje en
blanco haciéndolo pasar por el bueno.

**Cómo comprobarlo, Dani:**

1. Borra el icono de Eslovenia de la pantalla de inicio, si lo tienes.
2. Abre la web en Safari y añádela otra vez a la pantalla de inicio.
3. Cierra Safari del todo, desde el selector de apps.
4. Abre el icono de Eslovenia, ve a Información y pulsa «Abrir en el editor».
5. Mira si aparece la barra de Safari arriba, y si el editor enseña el viaje o
   dice «No he podido traer el viaje».
6. Cuéntalo. Según lo que salga:
   - **Enseña el viaje** → el camino funciona desde el icono, no hay nada que hacer.
   - **Dice que no lo ha recibido** → funciona desde Safari pero no desde el
     icono. Hay que decidir si se añade un manifest con `scope` (ver abajo) o si
     se deja el copiar y pegar como única vía desde el icono.

**Relacionado:** `index.html` enlaza `<link rel="manifest" href="manifest.json">`
y **ese archivo no existe**. Ninguna de las cinco apps tiene manifest de verdad;
todas van con el `<meta apple-mobile-web-app-capable>` de siempre. Un manifest
con `scope` podría hacer que la navegación se quede dentro de la app instalada,
pero cambia cómo se instalan y no se puede probar sin un iPhone. **Decidirlo
después del punto anterior, no antes.**

---

## 2c · Fiabilidad · A1 a A5 hechos

**A1, hecho en `feature/fiabilidad-usabilidad-diseno`:** esperas finitas, doble
pulsación y recuperación de botones.

- `conTope()` en todas las llamadas a Supabase. Había ocho sin tope, incluidas
  las de fotos. Una prueba vigila que no vuelva a colarse ninguna.
- `fetchConTope()`: aborta de verdad y dice el motivo en castellano.
- `trabajando()`: desactiva el botón, lo anuncia con `aria-busy` y lo devuelve a
  su texto también al fallar. **Antes `.disabled` no aparecía ni una sola vez en
  los siete archivos.**
- «Buscar actualización» ya no puede colgarse. Era el peor caso: el botón de
  auto-rescate quedándose él mismo en «Limpiando…».

**Lo que queda del bloque de fiabilidad:**

- **A2 · Centro de estado común. HECHO.** `comoEstaTodo()` y
  `resumenDeEstado()` en `sync.js`, que lo cargan las cinco. La portada enseña el
  detalle completo; el editor y los tres viajes, una línea que se abre. Con
  `aria-live`, glifo además del color, y `--ok-txt`/`--aviso-txt` por tema porque
  el verde de «todo bien» tenía **1,87 de contraste** sobre fondo claro: era el
  estado que más se mira y el que peor se leía al sol.

  **Lo que se decidió NO decir, y por qué:**
  - *Hora de la última sincronización*: no existe ninguna confirmada por el
    servidor. `actualizado` la pone siempre el propio móvil antes de mandar. Para
    tenerla haría falta leer de vuelta una columna generada en Postgres, y eso es
    cambio de esquema.
  - *Si el diario está subido*: cada gesto hace `subir().catch(()=>{})` y un
    fallo no deja rastro. **No hay cola de pendientes para el diario**, a
    diferencia de viajes y fotos.

    La primera versión de A2 decía «A salvo · lo ve el otro móvil» cuando la nube
    respondía y las colas conocidas estaban vacías. **Eso era una garantía
    universal que incluía el diario**, del que no se sabe nada: una nota podía no
    haber llegado y la pantalla afirmar que estaba todo bien. Corregido en la
    revisión del PR #3: el resumen verde dice «Viajes y fotos al día», el diario
    tiene su propia fila, y una prueba recorre el texto visible de las cinco apps
    buscando frases que prometan de más.

    Darle cola al diario sigue siendo trabajo aparte —cambia persistencia y
    sincronización— y es lo que haría falta para poder decir algo sobre él.
  - *Qué fotos concretas están guardadas para usar sin cobertura*: se comprueba
    que exista la caché de cada app y que dentro esté su página. Ir más allá
    exigiría derivar de `datos.js` la lista de todo lo que cada viaje usa y
    comprobarla una a una. Se documenta la limitación en vez de prometer de más.

  **El cierre de sesión, resuelto y con una corrección:** la nota anterior decía
  que el botón seguía esperando a `pintaNube()`. Era una lectura equivocada: esa
  llamada no llevaba `await`, así que el botón ya se soltaba a los ≤8 s. Lo que
  sí se ha hecho es quitar la sincronización completa que disparaba al salir —
  ahora repinta con lo que ya se sabe, sin volver a hablar con la nube.

- **A5 · Entrar y salir. HECHO.** «Entrar» no estaba envuelto en `trabajando()`:
  no se desactivaba y admitía doble pulsación durante hasta ~32 s en el peor caso
  encadenado. Ahora los dos van envueltos, con pruebas de servidor colgado y
  doble pulsación.

- **A3 · La espera de las búsquedas. HECHO.** Había **cuatro** implementaciones,
  no tres: el visor tiene la suya, con un solo servidor y hasta 58 s en un único
  intento. Peor caso de punta a punta, contando GPS y tiempos por carretera:
  entre 70 y 100 s según el flujo.

  Ahora hay **un plazo desde el toque** —30 s— que cubre GPS y servidores de
  mapas hasta los primeros resultados. Cambiar de servidor no reinicia el reloj,
  y tampoco lo reinicia caer de «de camino hoy» a «cerca de aquí». Los tiempos
  por carretera van después y aparte, con su propio límite corto.

  Se puede **cancelar**, y la cancelación cubre la operación entera: aborta las
  peticiones en vuelo, deja de esperar al GPS en el acto y descarta su respuesta
  si llega tarde. Cancelar no se presenta como fallo.

  Además del `AbortController` hay una **generación** de búsqueda. Hace falta
  porque el GPS no admite aborto y porque una respuesta vieja puede llegar
  cuando ya se pidió otra categoría: sin ella, una búsqueda vieja podía pisar
  los resultados de la nueva. Ese fallo existía y no lo veía nadie.

  **El visor entra en la misma política** con el mismo motor, pero mantiene su
  servidor único: darle los otros dos cambiaría proveedores y eso queda fuera de
  este bloque. Es una mejora fácil y pendiente.

  **Y se arregló un fallo que dejaba muerta una pestaña entera**: `modoBusca` se
  usaba ocho veces en el visor y no se declaraba en ninguna. Al pulsar «Usar mi
  ubicación» saltaba un `ReferenceError` que el `try/catch` se tragaba, así que
  los chips de categoría no llegaban a aparecer y «Qué hay cerca» no funcionaba.
  Venía de antes de este bloque.

  **Lo que queda pendiente de aquí:**
  - Darle al visor los tres servidores de Overpass, como las apps a medida.
  - En el visor, «De camino hoy» cambia la etiqueta pero busca igual que «Cerca
    de aquí»: no usa `buscarEnRuta`. O se implementa o se quita el botón.
  - `lanzarServicios` sigue duplicado casi letra por letra entre Eslovenia y
    Asturias. El motor común ya se llevó lo que importaba; el orquestador no.

- **A4 · Doble selección en cámara y documentos. HECHO.** `activaCamara` y
  `enganchaDoc` procesaban dos tandas a la vez si se elegían archivos dos veces
  seguidas, y guardaban lo mismo dos veces. Una bandera por control, activada al
  empezar a procesar —no al abrir el selector, para que cancelarlo no bloquee
  nada— y liberada en `finally`. El control se marca `aria-busy` mientras tanto.
---

## 6b · Cosas pequeñas encontradas y no arregladas

Ninguna bloquea. Anotadas para no volver a descubrirlas:

- **El diario no tiene cola de pendientes.** Viajes y fotos sí. Si una nota no
  sube, no queda rastro y nadie se entera. Es la pieza que falta para que el
  centro de estado pueda hablar del diario con honestidad.
- **Ids sin parte aleatoria.** `nuevoId()` del editor y los ids de `visitas` y
  `pernoctas` en `sync.js` son `Date.now().toString(36)` a secas. Los de fotos y
  documentos sí llevan azar, precisamente porque ya hubo colisiones. Dos viajes
  creados en el mismo milisegundo colisionarían. Riesgo bajo hoy.
- **El visor duplica la lectura de `viajes_propios`** en vez de usar
  `SYNC.locales()`.
- **El visor tiene `VIAJE_ID` e `ID`** para lo mismo, con distinto respaldo.
- **`distancia()` redondeaba a entero en Eslovenia y Asturias y no en el visor.**
  Mismo nombre, mismo algoritmo, resultado distinto. Sigue así: unificarlo
  cambiaría las distancias que ve una de las dos familias, y hay que decidir cuál
  gana antes de tocarlo.
- **El gradiente `id="g"` se repite en cada ilustración.** `CIELO` lo define y
  todas las ilustraciones lo llevan, así que en la pestaña Guía aparece muchas
  veces. `url(#g)` resuelve al primero, y como todos son idénticos no cambia
  nada: es marcado inválido, no un fallo. Arreglarlo mueve las fotografías sin
  que nadie note la diferencia, así que se deja para el hito visual. La prueba
  de ids repetidos deja fuera lo que va dentro de un `<svg>` por eso.
- **Áreas táctiles por debajo de 44 px.** Resuelto en las tres apps de viaje
  (v107): `.btn`, `.wz` y `.wz-alt` con `min-height:44px`, y el círculo de marcar
  estira su zona con un `::after`. La portada y el editor, en v106: botones
  grandes a 48 px, centro de estado a 44 y botones del editor a 44. **Siguen
  cortos**: `.quitar` de las miniaturas (23 px), `.estrella` de valorar una
  pernocta (24) y los `.btn.fino` del editor (40) — son los «Quitar» pegados a su
  fila, y subirlos descoloca la línea.
- **28 tamaños de letra y 15 radios de borde distintos** entre las cinco apps,
  y cada una nombra los mismos roles de color de forma distinta. Al mejorar las
  tres de viaje se comprobó que **entre ellas los números ya coinciden**: solo
  cambian los nombres de color. La dispersión está entre ese grupo, la portada y
  el editor. Unificarla de verdad pide variables compartidas, que es un cambio
  mayor que lo que este bloque permitía.
- **Mejoras visuales vistas y no hechas**, ninguna bloquea: la cabecera de las
  tres apps sigue a 27 px sin escalar con el ancho; los rótulos de sección son
  mono en mayúsculas, legibles pero decorativos; el mapa del día y la foto de
  portada compiten por el primer golpe de vista en Hoy; y el modo conducción
  usa esquinas de 14 px mientras el resto de la app usa píldoras.
- **El color de cada tarjeta de viaje sigue escrito a mano.** `VIAJES` lleva un
  `acento` por viaje (`#4FC3B8` Eslovenia, `#7FB069` Asturias, `#5BC8B4` los
  propios) y la portada lo pinta en `.viaje.curso .estado` y en la flecha. Sobre
  la tarjeta blanca del modo claro eso da **2,0:1**. No se ha tocado porque es un
  dato del viaje, no una variable de tema, y arreglarlo bien pide un color por
  tema para cada viaje. Son señales secundarias: el título y las fechas van a
  contraste completo.
- **Más mejoras vistas y no hechas en la portada y el editor:** el título de la
  portada va a 34 px y el del editor a 24, sin una escala común; los rótulos de
  sección siguen siendo mono en mayúsculas en las cinco apps; el editor no avisa
  de cambios sin guardar al salir; y la barra fija de «Guardar» puede tapar el
  último campo con el teclado abierto.
- **El acuse del traspaso (`traspaso_ok`) es por móvil, no por app.** Si un móvil
  usa a la vez Safari y el icono de inicio, el acuse que deja Safari no dice nada
  sobre lo que pasa desde el icono. Es conservador en la dirección buena (como
  mucho, avisa de un fallo que en Safari no ocurre), pero conviene saberlo.
- **Los cambios de un viaje editado llegan al abrir la portada**, que es donde se
  llama a `SYNC.sincronizar()`. Las apps de viaje solo sincronizan el diario.
- **`indiceHoy()` está escrito tres veces y de tres maneras.** Eslovenia mira la
  fecha fija de cada día, Asturias una preferencia local (`ast_salida`) y el
  visor un campo del viaje (`VIAJE.desde`). El modo conducción no lo tocó: pide
  el índice a la app y ya está. Unificarlo cambiaría qué día abre Asturias, así
  que hay que decidirlo antes, no de paso.
- **El diario vive en `DIARIO` en dos apps y en `P` en el visor.** Mismo formato
  de clave (`dia:parada`), mismo delegado (`DIARIO_SYNC`), distinto nombre y
  distinto prefijo de `localStorage` (`eslo_`, `astu_`, `vp_{id}_`).
  `marcasDeParadas()` mira cuál de los dos existe. Es una adaptación pequeña,
  pero el día que se unifique hay que migrar los tres prefijos.
- **`botonesRuta()` del visor no aplica la cascada `park.w || w || mapa`**, solo
  `p.mapa`. Eslovenia y Asturias sí. El modo conducción usa la cascada completa
  en las tres, porque en el visor sobra sin hacer daño: si no hay `park` ni `w`,
  cae en `mapa` igual. Los chips del visor siguen como estaban.
- **Nada en el proyecto usaba el historial del navegador.** El modo conducción es
  lo primero que llama a `history.pushState`, para que el botón Atrás lo cierre
  en vez de sacar de la app. Si algún día se añade otra pantalla superpuesta,
  conviene que use el mismo patrón y no dos historiales compitiendo.
- **La copia se hace en memoria de una vez.** Con muchas fotos, el archivo son
  decenas de MB y hay un momento en que están el JSON y el Blob a la vez. En un
  iPhone con poca memoria libre eso puede fallar. Se enseña el tamaño antes de
  descargar para que se vea venir, pero no se trocea. Si algún día pasa de verdad,
  la salida sería una copia por partes, no un archivo más listo.
- **La copia no lleva las fotos que solo están en la nube.** Se copia lo que hay
  en este móvil. Si una foto se subió desde el otro y aquí nunca se bajó, no
  entra. Es coherente con lo que promete —«todo lo de este móvil»— pero conviene
  no confundirlo con una copia de la cuenta entera.
- **`clavesDeCopia()` es una lista escrita a mano.** Es lo que impide que la
  sesión y la contraseña se cuelen, así que la lista es la parte buena. Pero si
  algún día se añade una preferencia nueva, hay que acordarse de meterla ahí o
  no se guardará. No hay prueba que lo cace: una clave nueva que nadie añada
  simplemente no sale en la copia, y eso no rompe nada visible.
- **Restaurar no avisa a la sincronización.** Los viajes restaurados no quedan
  marcados como pendientes de subir: solo lo estarán los que ya lo estuvieran en
  la copia. Al entrar en la nube, la sincronización normal los fundirá. Marcar
  todo lo restaurado como pendiente sería tocar el modelo de sincronización, que
  queda fuera de este bloque.

---

## 7 · Datos que faltan

- **Asturias:** las fechas de agosto y los sitios de park4night de cada noche.
- **Eslovenia:** teléfonos de los alojamientos.

Sin fechas, Asturias funciona con días numerados. En cuanto se pongan, la app
arranca sola en el día que toca.

---

## Lo que costó más de lo que parecía

Estas cuatro cosas parecían de cinco minutos y llevaron horas. Anotadas para que
no vuelvan a sorprender:

**Que una versión nueva llegue al móvil.** Tres fallos encadenados: el service
worker no conocía `assets/app.js`, el `?v=` hacía que la copia guardada no
coincidiera nunca, y `getRegistrations()` solo limpiaba una carpeta. Resuelto en
v79, v83 y v89.

**«De camino hoy».** Cuatro intentos: la consulta era demasiado pesada, luego la
posición estaba en otro formato, luego buscaba en todo el día en vez de por
delante, y al final la posición estaba caducada. v80 a v87.

**Dar mensajes útiles.** Mientras el error decía «no se pudo consultar», cada
diagnóstico eran varios intentos a ciegas. En cuanto mostró `x.split is not a
function`, se arregló en minutos.

**Un borrado de datos que nadie veía.** `subir()` no mandaba `reservas` ni
`normas`, y `_sincronizar()` sustituía el viaje local por el de la nube en vez de
fundirlos. Bastaba un móvil: al guardar quedaba `actualizado` = T0 en local y T1
en la nube, así que en la siguiente sincronización la nube ganaba siempre y se
llevaba por delante vuelos, localizadores, coche, teléfonos y normas. Llevaba
tiempo publicado y ninguna prueba lo miraba, porque todas comprobaban que las
apps pintaran, no que los datos sobrevivieran a un viaje de ida y vuelta.

**Los formatos que cada app usa por su cuenta.** Al unificar aparecieron tres:
`MIPOS` como lista y `miPos` como texto, `distancia` y `distKm`, `pedirUbicacion`
y `ubicacion`. Ninguno daba error de sintaxis; todos fallaban al usarlos.

---

## Ideas sin decidir


- **Preparativos antes de salir**, con cuenta atrás: antiparasitario, revisión de
  la furgo, viñeta, mapas descargados, taxi de madrugada.
- **El diario de vuelta:** convertir marcas, notas y fotos en un recuerdo
  compartible cuando acabe el viaje.
- **Presupuesto por viaje**, tirando de la app de gastos que ya existe.
- **Copiar un día a otro viaje.**
- **Foto del alojamiento** como slot propio, distinta de las del día.

---

## Ya está hecho

Para no volver a proponerlo:

| Qué | Versión |
|---|---|
| Editor de viajes propios | v34 |
| Sincronización de viajes con Supabase | v35 |
| Pedir el viaje a una IA e importar su respuesta | v44–v48 |
| Reservas con localizadores y teléfonos | v48 |
| Rama `dev`, pruebas automáticas y documentación | v49 |
| Modo claro, automático y oscuro en las cinco apps | v50–v55 |
| Aviso al estar cerca de una parada | v53 |
| Servicios de OpenStreetMap en las tres apps | v53–v58 |
| Tiempo real en coche por carretera | v56 |
| El tiempo dentro de la app | v57 |
| Cámara y fotos por día | v59 |
| Fotos compartidas entre móviles | v60 |
| «Estoy aquí» y recorrido real | v62 |
| Foto de portada del día | v62 |
| Nombre automático del sitio por GPS | v64 |
| Normas de circulación del país | v64 |
| Compartir la app | v64 |
| Añadir sitios por los que ya se pasó | v68 |
| Mapa en cada día | v69–v72 |
| Motor común, fase 1 | v72 · `dev` |
| Motor común, fase 2: los datos de cada viaje, aparte | esta rama |
| Eslovenia y Asturias, editables desde el móvil | esta rama |
| La nube deja de borrar reservas, normas y guía al sincronizar | esta rama |
| Prueba de que lo que carga una app está en su service worker | esta rama |
| El primer vistazo: lo que importa del día, al abrir | v73 |
| El vistazo recuerda tus notas de ayer y de días pasados | v73 |
| Servicios ordenados por tiempo real | v74 |
| Búsquedas en radios grandes sin atragantar al servidor | v75 |
| Dónde dormimos: guardar, clasificar y valorar la pernocta | v76 |
| Servicios: tres servidores y reintentos, hasta 20 resultados | v77 |
| El service worker guarda el motor común | v79 |
| Buscar «de camino hoy» además de «cerca de aquí» | v80 |
| Localizar de nuevo antes de cada búsqueda | v87 |
| «Qué ver por aquí»: monumentos, museos y miradores alrededor | v90 |
| Alojamiento con nombre, web propia y ficha de Google | v91, v95, v96 |
| El mapa se sitúa al momento sin esperar al GPS | v91 |
| Datos de las tarjetas de embarque en Reservas | v92 |
| Guardar las tarjetas de embarque en el móvil, varias por vuelo | v93, v94 |
| Los puntos de «por dónde hemos pasado», tocables | v96 |
| Alojamiento con web propia, Booking y búsqueda | v91 |
| Guardar las tarjetas de embarque en el móvil | v93 |
| El mapa se sitúa al momento, sin esperar al GPS | v91 |
| Modo conducción: una parada, letra grande y un botón | v106 |
| Copia de seguridad manual: un archivo y vuelta atrás fundiendo | v105 portada |
| Legibilidad y zonas pulsables en las tres apps de viaje | v107 |
| Cierre visual: portada y editor a la altura de las tres apps | v106 portada |

---

## Cosas que se probaron y no funcionan

| Idea | Por qué |
|---|---|
| Coordenadas en la URL de Wikiloc | Las ignora y abre el mapa del mundo |
| `wikiloc://map?q=` y variantes | El esquema ignora toda ruta |
| Compartir sesión entre apps del inicio | En iOS cada una tiene su almacén |
| `waze.com/ul?q=` desde una app instalada | Falla al saltar; hay que usar `waze://` |
| Bajar imágenes de bancos libres desde el asistente | La red del entorno no llega |
| Fotos de hoteles desde Booking | Son suyas: copiarlas sería infracción |

---

## Cómo unificar el motor, paso a paso

Es el punto 1 de esta lista y el que más riesgo quita. Así se hace sin romper
nada.

### La red de seguridad

```bash
node tests/foto.js guardar     # fotografía cómo se comporta ahora
# …mover código…
node tests/foto.js comparar    # ¿sale exactamente lo mismo?
```

`tests/foto.js` abre cada app, recorre todas las pestañas y todos los días, y
guarda el HTML que producen. Si después de mover código el HTML es idéntico, el
refactor no ha cambiado nada visible. Ignora comentarios y números de versión,
así que solo salta cuando cambia el comportamiento de verdad.

**Regla:** si `comparar` sale en verde, sigue. Si sale en rojo y no era lo que
querías, deshaz y mira qué se rompió: te dice la vista y el carácter exacto.

### Fase 1 · Lo que ya es idéntico

Todo esto está copiado **letra por letra** en tres o cuatro archivos. Moverlo es
mecánico y no cambia nada:

| Bloque | Dónde está hoy |
|---|---|
| `TEMA` (modo de color) | las cinco apps |
| Cámara, galería, portada del día | Eslovenia, Asturias, visor |
| «Estoy aquí», buscar y añadir sitios | Eslovenia, Asturias, visor |
| Mapa del día y mapa de cabecera | Eslovenia, Asturias, visor |
| `porCarretera`, `formatoTiempo` | Eslovenia, Asturias, visor |
| `elTiempo`, `pintaTiempo`, `TIEMPOS` | Eslovenia, Asturias, visor |
| Servicios de OpenStreetMap | Eslovenia, Asturias, visor |
| `esc`, `waze`, `mapa`, `navegar`… | las cinco |

Van a `assets/app.js`, que ya carga `sync.js` y por tanto se guarda igual sin
cobertura. **Mueve un bloque, compara, sigue.** Uno cada vez, nunca dos.

Solo con esta fase desaparece la mayor parte del dolor: son los bloques que se
han tocado más veces hoy y donde han salido casi todos los fallos.

### Fase 2 · Separar los datos

Cada viaje pasa a ser `eslovenia/datos.js` con su `VIAJE`, su `GUIA` y su `info`.
El HTML queda reducido a la estructura y a cargar el motor y los datos.

A partir de aquí, un viaje nuevo es un archivo de datos, no una app entera.

### Fase 3 · Lo que no es igual

Eslovenia tiene vuelos, seguros y una guía de 39 fichas. Asturias tiene
park4night. El visor tiene el editor detrás. Eso **no** se fuerza a ser común: el
motor debe permitir bloques propios sin obligar a nadie a tenerlos.

La señal de que te estás pasando: si para unificar tienes que meter un `if` con
el nombre del viaje dentro del motor, ese trozo no era común.

### Qué no hacer

- **No refactorizar y añadir a la vez.** Una cosa o la otra.
- **No hacerlo con alguien usando la app en carretera.** Trabaja en `dev` y
  mezcla a `main` cuando `probar` y `comparar` estén los dos en verde.
- **No mover cinco bloques y luego comparar.** Uno cada vez.


### Resultado del indicador offline y recuperación · 11/12/2026

El balance posterior registra 642 comprobaciones únicas correctas por bloques.
La ejecución larga fue terminada externamente (143); se completaron los bloques
pendientes con las funciones originales, sin acelerar los relojes. Antes de
publicar queda recoger el cierre de la suite monolítica en un entorno adecuado.
El viaje ficticio se reabrió en una pestaña nueva con el servidor de ensayo
parado, se editó/guardó/exportó y conservó la edición al restaurarlo.
Argos informó de acceso recuperado a la cuenta existente en su navegador;
privacidad del grupo y sincronización en los dos iPhone siguen sin verificar.
No se han subido datos personales por esa sesión ni se han cambiado permisos.


### Resultado de portada · posterior al balance

Portada local v109/cache portada-v21: Crear primero y borrado propio confirmado.
15 regresiones específicas y ensayo real con datos ficticios. Cobertura general:
657 comprobaciones únicas correctas por bloques; la ejecución monolítica sigue
pendiente de cierre en un entorno que permita su duración. No publicado ni
integrado en main. La vista previa se ejecuta manualmente en este ordenador.


## Entrega autorizada · portada v111

Crear, Por viajar y Viajes pasados, foto panorámica local (WebP, unos56KB),
oscuro inicial respetando preferencias y borrado confirmado de propios.
`node tests/probar.js` termina código0 con670 comprobaciones. El runner ejecuta
las mismas pruebas en tres procesos aislados paralelos, sin alterar sus relojes
ni aserciones; resuelve la interrupción de las ejecuciones largas de esta sesión.
La autorización de publicación es expresa. Integración por PR dev→main; se
comprueba el build y la web antes de darla por publicada. Datos y subida de
viajes personales quedan fuera de esta entrega. Los estados de fase anteriores
son históricos; ver ENTREGA_2026-12-11.md.


## Estado offline por viaje · v112

Corregido localmente el aviso que invalidaba un itinerario válido por existir
otros borradores incompletos. Información comprueba el ID actual; portada sigue
mostrando el inventario general. Prueba nueva falla antes y pasa después.
`node tests/probar.js`: código0,671 comprobaciones. Se prepara la publicación de
esta corrección; la prueba física en los teléfonos se registra privadamente y
no se sustituye por pruebas de escritorio.


- v113: acceso de cuenta de la portada con aspecto de acción principal, foco en
  correo y campos etiquetados. Se conserva el formulario si se repinta el estado
  o se vuelve a tocar el acceso. Cinco regresiones observadas fallar antes del
  cambio y pasar después; comprobación física de recepción/offline por dispositivo
  sigue siendo necesaria.

- v113: Asturias occidental retirada de portada conservando originales; fichas
  fijas con «Quitar de la portada» de alcance local y viajes propios con
  «Eliminar» sincronizado. Primera foto del itinerario en la tarjeta.

- v113: arranque de cinco apps desde la copia de su versión; red con tope de4s
  cuando falta archivo, sin HTML como respuesta a JavaScript. Repetir apertura
  física en frío sin red después de descargar actualización e itinerario.


- v114: manifiesto antes inexistente, entrada definida sin query, iconos locales,
  registro de SW inmediato en cinco apps y preparación explícita de portada/visor/
  editor con respuesta del propio SW. Buscar actualización sin borrar copias.
- v114: crédito retirado de tarjeta y conservado en Info, plegado.
- Pendiente real: repetir arranque físico del icono iPhone tras «Preparar sin
  cobertura». v113 no superó esa prueba, aunque el ensayo de navegador sí. No se
  da por resuelto el fallo del teléfono ni por verificados ambos dispositivos.


### Propuesta visual v115 · 12/12/2026

Preparada y probada localmente: fondo de conjunto, más color, contraste de
paneles, V sobre azul con alternativa turquesa, tamaños180/192/512 y cachés.
Dani debe revisar portada y color del icono antes de publicar; sin fecha
confirmada. El icono real instalado y arranque de esta propuesta en cada iPhone
quedan pendientes de publicación autorizada y comprobación física. La prueba
física de v114 en el iPhone de Dani permanece confirmada, sin atribuirla a v115;
la de Pilar sigue pendiente. No borrar iconos o datos para forzar una vista.


### Aprobación y publicación visual v115 · 12/12/2026

Dani aprueba la portada y elige V blanca sobre azul#1464D2. Publicación autorizada
por su encargo transmitido por Argos. Se reutilizan las794 comprobaciones y el
ensayo aislado de arranque en frío de la candidata4932471, sin cambios de lógica.
Pendiente comprobar después del despliegue el icono y reapertura de un viaje en
el iPhone físico de Dani. Conservar icono, copia y sesión; no forzar borrados.
No atribuir la prueba de v114 a esta nueva versión. Sin fecha confirmada para
el ensayo físico. Registro de entrega en PUBLICACION_V115_2026-12-12.md.


V115 publicada por PR15/main0e623a1; Pages48960115216 todo success. Relectura
pública, recursos/hash e iconos correctos; nuevo proceso con red bloqueada
abre app/viaje ficticio. Pendiente comprobar V azul y Jaca en el iPhone real
de Dani; sin fecha confirmada. Conservar icono/copia/sesión.


## Excursiones opcionales · 12/12/2026

Preparado en dev v116 un apartado editable de sugerencias en Info, sin alterar
el itinerario. Ver EXCURSIONES_SUGERIDAS_2026-12-12.md para comprobaciones y
estado de publicación. La incorporación a un viaje real debe editar el mismo
id por el flujo normal y comprobar recepción; no importar una segunda ficha.
