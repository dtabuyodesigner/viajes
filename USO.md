# Cómo se usa

## Entrega vigente · v111

La portada tiene una panorámica de montaña y tres accesos: **Crear un viaje**,
**Por viajar** (futuros, en curso y sin fecha) y **Viajes pasados** (terminados).
Oscuro es la opción inicial si no habías guardado otra preferencia; puedes
seguir eligiendo claro o automático. La foto queda guardada sin conexión.

Para recibir esta entrega publicada, abre la portada y pulsa **Buscar
actualización** o el aviso de versión nueva. Los apartados siguientes de
preparación en dev conservan la historia previa a esta entrega.

## Portada preparada en dev · 11/12/2026

«Crear un viaje» aparece primero y después los viajes guardados, conservando
sus fechas y estados. En cada viaje propio hay un botón **Eliminar** separado
del enlace de apertura. Pide confirmar el nombre; **Cancelar** conserva el viaje.
Las dos fichas incorporadas no ofrecen borrado desde la portada.

Al confirmar, primero debe poder guardarse el borrado en este móvil. Después se
envía a la nube: el aviso distingue confirmación de servidor o borrado pendiente.
Las fotos y el diario no se eliminan con esta acción. Este cambio sigue local;
todavía no aparece en la portada pública v106.

## Cambios locales preparados · 11/12/2026

Pendientes de publicación: actualizar una parte de la app conserva las copias
sin cobertura de las demás. Si el móvil no deja guardar, importar o eliminar
se detiene con un aviso antes de cambiar nada en la nube.
Estas correcciones están en `dev`; aún no están disponibles en la web pública.

También queda preparado un detalle más preciso para viajar sin cobertura:
comprueba las páginas y el código de la app, enumera los itinerarios propios
guardados y distingue si están preparados el visor y el editor. Fotos,
documentos y mapas se explican aparte: abrir la portada no descarga todo.

El circuito compartido actual usa la web y Supabase; el NAS no tiene que estar
encendido para releer un viaje ya guardado en el teléfono. En cada iPhone hay
que entrar en VIAJES con la cuenta existente de Gastos compartidos y abrir el
viaje en el mismo navegador o icono que se usará después. El estado de una app
instalada no se deduce del estado de Safari. La comprobación física con ambos
iPhone y la recuperación de sesión siguen pendientes.

Guía corta para Dani y Pilar. No hace falta saber nada de programación.

---

## Las direcciones

| | |
|---|---|
| **Portada** | `dtabuyodesigner.github.io/viajes/` |
| Eslovenia | `…/viajes/eslovenia/` |
| Asturias | `…/viajes/asturias/` |

Desde la portada se llega a todo. Cada una se puede añadir a la pantalla de
inicio por separado: en Safari, Compartir → **Añadir a pantalla de inicio**.

---

## Actualizar

Cuando algo cambie: **portada → Buscar actualización**. Eso limpia lo guardado y
recarga las tres a la vez.

Para saber si tienes lo último, mira la versión en la portada, debajo de los
viajes.

Desde el icono de la pantalla de inicio **no se puede recargar tirando hacia
abajo**: iOS no lo permite en modo pantalla completa. Por eso está el botón.

---

## Lo que puedes hacer en un viaje

**Lo primero que ves** es un recuadro con lo que importa de hoy: si va a llover
y cuál era el plan B, lo que hay que reservar o llevar, y por la tarde lo que
queda por hacer. Por la mañana te recuerda lo que apuntaste ayer, y al releer un
día pasado te devuelve lo que escribiste. Si no hay nada que avisar, no aparece.

**El mapa del día**, debajo, con dos pestañas: *Este día* con las
paradas numeradas y por dónde habéis ido, o *El viaje entero*. El enlace
*situarme* añade un punto azul con tu posición.

**Hoy** se abre solo en el día que toca. Arriba, el tiempo del sitio donde
duermes y, si tienes una parada a menos de 5 km, un aviso.

**Los botones de navegación** van numerados en el orden del día. El grande abre
Waze; el pequeño de al lado, **map**, abre Google Maps por si Waze falla.

**Modo conducción.** En Hoy, en su propio bloque separado por una línea, debajo
de los botones de navegación. Abre una
pantalla a tamaño grande con una sola parada: la primera que no hayáis tachado.
Sale la hora si la tiene, el nombre de la parada, la nota, y un botón **Ir** que
ocupa media pantalla. Debajo, *Siguiente* para pasar a la parada de después y
*Salir del modo conducción* para volver.

Está pensado para mirarlo de reojo en un cruce, así que hace poco a propósito:
no pide la ubicación, no reordena las paradas por cercanía, y *Siguiente* no
tacha nada — el diario se queda como estaba. Si una parada no tiene a dónde ir
—un check-in, una cena, un tramo de carretera— lo dice: «Esta parada no tiene
ubicación», y no ofrece un botón que llevaría a cualquier sitio. Cuando se
acaban, pone «No quedan más paradas para hoy». Funciona sin cobertura: lo único
que necesita red es Waze o Maps, y eso ya es cosa suya.

Se cierra con el botón, con la tecla Escape y con el botón Atrás del navegador.

**Marcar y anotar.** El círculo de cada parada la tacha. Abajo de cada día hay
un campo para escribir. Todo se sincroniza con el otro móvil.

**Las tarjetas de embarque.** En Reservas, debajo de cada vuelo: *Añadir* para
cogerlas del carrete —puedes elegir varias a la vez, una por persona— o *Hacer
foto* si las tienes en papel. Se guardan en el
móvil y se ven sin cobertura. En el aeropuerto, *Ver a pantalla completa*: sale
sobre fondo blanco para que el lector pueda con el código, y se pasa de una
tarjeta a otra con las flechas. Sube el brillo.

**Dónde dormís.** Si el viaje trae alojamiento, en el día sale con botones para
ir, verlo en el mapa, su web propia si se conoce, y «Ficha
y fotos», que abre la tarjeta de Google con fotos, teléfono y opiniones sin
pedir fechas.

**Qué ver por aquí.** En la pestaña Guía. Das la ubicación y eliges: monumentos,
miradores, museos, naturaleza, iglesias o plazas. Te saca lo que merece la pena
alrededor, lo más interesante primero, y los que tienen artículo en Wikipedia
llevan un botón «Qué es». Sirve en cualquier sitio, esté o no en el viaje.

**Si una búsqueda tarda, puedes pararla.** Mientras busca sale un botón
**Cancelar**. Y aunque no lo toques, ninguna búsqueda se alarga más de medio
minuto: antes podía tenerte esperando hasta minuto y medio sin decir nada.
Cancelar no es un error: puedes volver a intentarlo cuando quieras.

**Comer, gasolina, tiendas.** Botón en el día, o pestaña Guía. Da la ubicación y
elige qué buscas. Dos formas de buscar: **Cerca de aquí**, con el radio que
quieras, o **De camino hoy**, que busca en el tramo que te queda por delante —hasta unos
60 km— y ordena por lo pronto que lo pillas. Te lo ordena por **tiempo en coche**, no en línea
recta.

**Fotos.** Al final de cada día: *Hacer una foto* abre la cámara, *Del carrete*
deja elegir varias. La estrella de una miniatura la pone como portada del día.
Se comparten con el otro móvil.

**Dónde dormimos.** *Dormimos aquí* guarda el sitio exacto de la noche, con su
nombre puesto solo. Luego lo clasificas —furgo, camping, hotel, área— y lo
valoras: repetiría, correcto, no volvería. Puedes apuntar por qué. Meses después,
el botón *Volver aquí* te lleva al punto exacto.

**Por dónde hemos pasado.** *Estoy aquí* guarda el punto donde estés y le pone
nombre solo, preguntándoselo a OpenStreetMap. Si ya te has ido del sitio, usa
*Añadir un sitio* y búscalo por el nombre: se coloca en su hora dentro de ese día.
El nombre de cada punto se puede tocar para buscarlo en Google y ver qué es.

**Modo de color.** Arriba a la derecha: ◐ automático, ☀ claro, ☾ oscuro. El
claro es para cuando da el sol en la pantalla.

---

## Cambiar Eslovenia o Asturias

En el viaje, pestaña **Información** → **Editar este viaje** → *Abrir en el
editor*. Desde ahí puedes cambiar el nombre y las fechas, añadir o quitar días,
reordenar las paradas, ponerles hora, escribir notas, apuntar dónde dormís, y
marcar lo imprescindible y el plan B si llueve.

**La guía y las reservas no se pierden.** Aunque el editor todavía no enseñe las
fichas de lugares, los vuelos ni los seguros, siguen ahí. Puedes abrir el viaje,
guardarlo sin tocar nada, y sale exactamente igual que estaba.

**Lo que cambies manda desde ese momento.** La dirección `…/eslovenia/` sigue
siendo la misma, pero a partir de la primera edición enseña tu versión.

**Se puede deshacer.** En la misma pestaña aparece **Volver al viaje original**
en cuanto hayas editado algo. Devuelve el viaje tal y como venía de fábrica. Las
marcas, las notas, las fotos y los sitios donde habéis dormido van aparte y no se
tocan. Si lo haces sin cobertura, el borrado queda apuntado y se aplica cuando
vuelva la línea: el viaje no reaparece luego por su cuenta.

### Si sale «El editor no ha recibido el viaje»

Puede pasar **desde el icono de la pantalla de inicio**, no desde Safari.

iPhone guarda cada app de la pantalla de inicio en su propio cajón. Si al abrir
el editor iOS se sale de la app de Eslovenia, el editor mira en otro cajón y no
encuentra nada. La app se da cuenta y te lo dice en vez de abrirte un viaje en
blanco haciéndolo pasar por el tuyo.

Cuando pase, la pestaña Información te ofrece **Copiar el viaje**. Cópialo, abre
el editor y pulsa **Importar**. Pero ten en cuenta una cosa importante: lo que
edites allí **se queda allí**. Para que vuelva al viaje hace falta haber entrado
con la cuenta y tener cobertura, porque el único camino de vuelta es la nube.

Si te pasa, lo más cómodo es **editar desde Safari**, no desde el icono: en
Safari las dos páginas comparten cajón y funciona sin más.

---

## Crear un viaje

Portada → **Crear un viaje**.

La forma rápida es no escribirlo: en el editor, arriba, **Que te lo monte una
IA**. Rellenas dónde, cuántos días, cómo viajáis y qué os interesa, copias la
petición, la pegas en Claude o ChatGPT, y traes la respuesta a **Importar**.

Si tenéis vuelos o coche reservado, ponlo en «Lo que ya está cerrado»: eso manda
sobre el resto del itinerario.

Los localizadores y teléfonos van en **Reservas**, abajo del todo.

---

## Sincronizar con el otro móvil

Hace falta iniciar sesión **una vez en cada teléfono**: portada → *entrar*, con
la cuenta existente autorizada de cada persona. Si ya la usáis en Gastos, cada
persona utiliza la suya; no es necesario compartir una contraseña ni registrar
otra cuenta. Las cuentas autorizadas del grupo tienen acceso a los mismos viajes.

En iOS cada app de la pantalla de inicio guarda su sesión aparte, así que
entrar en Gastos no vale para Viajes.

Una vez dentro, los viajes que crees y lo que marquéis o escribáis aparece en el
otro móvil solo. Sin cobertura se guarda en el tuyo y sube cuando vuelva.

---

## Sin cobertura

Todo funciona menos lo que obviamente necesita red: el tiempo, los servicios
cercanos, los tiempos por carretera y la sincronización. El itinerario, las
notas, el marcado y la navegación van igual.

**Abre cada app una vez con wifi antes de salir.** Así se guarda entera en el
móvil.

Para tener también el mapa sin cobertura, descarga la zona en **Organic Maps**:
es gratuita, usa los datos de OpenStreetMap y trae caminos de montaña que Google
no tiene.

---

## Copia de seguridad

En la portada, abajo del todo, en su propio recuadro. Dos botones.

**Descargar copia.** Antes de bajar nada te enseña qué lleva: cuántos viajes,
cuántas entradas de diario, cuántas fotos, cuántos documentos, qué queda por
subir y cuánto ocupa el archivo. Si te cuadra, *Guardar el archivo* baja un
único `.json` con la fecha en el nombre, del tipo
`viajes-copia-2026-08-24.json`. Funciona sin cobertura: todo sale de este móvil.

Dentro va lo que has ido creando: los viajes, el diario entero —paradas
tachadas, notas, sitios apuntados y dónde dormisteis—, las fotos y los
documentos tal cual están, sin recomprimir, lo que quedaba por subir y los
viajes borrados que aún no se han aplicado en la nube. También los ajustes que
cuestan de volver a poner, como el día de salida de Asturias.

**Lo que no lleva, a propósito:** la sesión de la nube, la contraseña guardada
de Eslovenia y el traspaso al editor. Quien tuviera el archivo no puede entrar
en vuestra cuenta con él. Para volver a la nube hay que entrar otra vez.

Guárdalo donde quieras: Archivos, Drive, el correo. Es un archivo normal.

**Restaurar copia.** Elige el archivo y **no toca nada todavía**: primero lo
comprueba y luego te dice exactamente qué va a pasar — cuántos viajes nuevos
entran, cuántos se actualizan, cuántos se quedan como están, cuántas fotos
faltan. Solo entonces aparece el botón de *Restaurar*.

**Funde, no sustituye.** Lo que ya hay en este móvil no se borra:

- Un viaje que está en los dos sitios se queda con la versión más reciente. Si
  empatan, gana la de este móvil.
- El diario se funde marca a marca y nota a nota, igual que cuando se
  sincronizan dos móviles: gana lo más nuevo de cada cosa, no se pierde ninguna.
- Las fotos y los documentos que ya están no se tocan. Restaurar dos veces la
  misma copia no duplica nada.
- Los ajustes solo se rellenan si aquí no los tienes puestos.
- **Un viaje que borraste no vuelve** porque salga en la copia. Y al revés: un
  viaje que tienes vivo aquí no se borra porque la copia diga que estaba
  borrado.

Si el archivo no es un JSON, no es de esta app, es de otro formato o le falta
algo, se rechaza y te dice por qué **sin haber cambiado ni un dato**.

Si el móvil se queda sin sitio a mitad de escribir, se deshace lo escrito y se
vuelve a como estaba. Si por lo que sea no se pudiera deshacer del todo, la app
lo dice claramente en vez de dejarlo a medias en silencio.

Cuando termina hay que recargar para verlo, y hay un botón para hacerlo.

---

## Saber cómo va todo

En la portada, debajo de la versión, hay una línea que lo dice: **«Viajes y fotos
al día»** cuando no queda nada por subir, o qué falta cuando sí. Tócala y se abre
el detalle: qué hay guardado en este móvil, qué queda por subir, cómo está el
diario, cómo está la nube y si podréis abrirlo todo sin cobertura.

La misma línea está en el editor y en la pestaña **Información** de cada viaje.

Cuatro cosas que conviene saber:

**Del diario no se puede confirmar nada.** Las notas, las marcas, los sitios
donde habéis parado y dónde habéis dormido se guardan siempre en vuestro móvil,
y se intentan subir en el momento. Pero si esa subida falla, la app no se entera:
no queda constancia. Por eso la línea nunca dice «todo a salvo» a secas — dice
**viajes y fotos**, que es de lo único que puede responder. El diario tiene su
propia fila en el detalle diciendo exactamente esto.

**«Sin cobertura» no es un problema.** Es lo normal en la montaña. Lo que
escribas se guarda en el móvil y sube solo en cuanto vuelva la línea. No hace
falta esperar mirando la pantalla.

**Si dice «Abre con wifi antes de salir»**, hazlo: te dirá qué viaje falta. Con
abrirlo una vez con datos es suficiente.

**No verás una hora de última sincronización.** No la ponemos porque no la
sabemos de verdad: el reloj sería el de vuestro móvil, no el de la nube, y
podría engañar.

---

## Si algo va raro

**Un botón se queda pensando** → ya no puede quedarse para siempre. Todo lo que
va por red tiene un límite; si se pasa, el botón te dice qué ha fallado y vuelve
a estar listo para intentarlo otra vez. Mientras trabaja, se apaga: si lo tocas
dos veces no se hace dos veces.

**«Guardado» no es lo mismo que «Guardado y sincronizado»** → el primero quiere
decir que está a salvo en este móvil. El segundo, que el otro móvil ya lo ve. Sin
cobertura verás el primero, y subirá solo cuando vuelva la línea.


**Sale un botón «Versión nueva · tocar para usarla»** → tócalo. Es la forma
rápida y segura de actualizar.

**La app parece antigua o algo no aparece** → portada → Buscar actualización.
Eso limpia las cinco apps, no solo la portada. Si aun así sigue igual, cierra la
app deslizándola fuera del selector y vuelve a abrirla.

**Un botón no hace nada** → prueba el de al lado. Waze tiene *map*, park4night
tiene *web*. Si tampoco, será que no hay cobertura.

**Dice «Sin sesión»** → toca *entrar* y pon el correo y la contraseña de Gastos.

**Sigue sin ir** → en Safari, abre la dirección con `?v=1` al final. Eso salta
cualquier copia guardada.


## Comprobar un viaje concreto sin cobertura

En Información, abre la línea de estado. «Este viaje listo para leer» comprueba
el visor y los datos del ID que estás consultando. Otros borradores incompletos
no invalidan ese resultado. El estado global de la portada sigue separando el
inventario completo; fotos, documentos y mapas tienen sus propias condiciones.

La descarga debe hacerse en el mismo icono o navegador del iPhone que se usará
sin red. Con conexión, abre el viaje y comprueba sus días. Después, modo avión y
wifi apagado: reabre desde ese mismo contenedor y comprueba el itinerario. Una
prueba en un teléfono no confirma la descarga en el otro.


### Acceso a la cuenta desde la portada (v113)

En el detalle del estado, «Entrar con tu cuenta» tiene el mismo tamaño y aspecto
que las acciones principales. Al tocarlo se abre el formulario y el foco pasa al
correo, llevando el acceso a la vista. Los campos llevan etiquetas visibles.
Volver a tocar el acceso o refrescar el estado sin sesión conserva el formulario
y lo escrito. Cada persona usa su cuenta autorizada habitual; la sesión se
inicia dentro del mismo icono/navegador que se vaya a usar sin conexión.


### Fichas y fotos de portada (v113)

Asturias occidental deja de aparecer en portada; su aplicación y material original
se conservan. Los viajes propios mantienen «Eliminar» con confirmación y borrado
sincronizado. Las fichas incorporadas ofrecen «Quitar de la portada»: solo se
ocultan en ese navegador y no se modifica la nube. Esa preferencia local no forma
parte de la copia exportada de viajes. La primera foto de día incluida en el viaje
se muestra también en su tarjeta, sin pedir otra descarga de imagen.


### Abrir después de cerrar la app sin cobertura (v113)

La versión instalada abre primero su copia guardada. Si un archivo no está en el
navegador y tampoco llega la red, no espera indefinidamente: pide abrirlo con
conexión. Tras actualizar, abrir portada y viaje con red antes de probar modo
avión. Cerrar y volver a abrir desde el mismo icono; comprobar alojamiento, días
de llegada/salida y la foto de portada. La prueba debe repetirse en cada iPhone.


La foto de la tarjeta se elige en Crear/Editar → «Foto de portada», separada de
las fotos de los días. Se puede añadir su crédito. Quitarla afecta solo a la
portada. La copia comprimida viaja con el itinerario y se guarda en el navegador;
no depende de descargar una imagen externa al abrir sin cobertura.


### Preparar el icono del iPhone (v114)

Con conexión, abrir el mismo icono de VIAJES que se usará de viaje, entrar en la
cuenta autorizada y comprobar que aparece el viaje. En portada, pulsar «Preparar
sin cobertura» y mantener la app abierta hasta que termine. El botón descarga y
comprueba portada, visor y editor; además comprueba que haya itinerarios guardados.
Si algo falla, muestra qué parte no respondió o está incompleta. No borra viajes
ni sesiones. «Buscar actualización» tampoco borra las copias que ya funcionaban.

«Copia local comprobada» significa que los tres controladores contestaron, tienen
sus archivos y esta ventana tiene controlador local. El mensaje conserva explícita
la prueba pendiente: modo avión, wifi apagado, cerrar desde el selector y volver
a abrir el mismo icono. Comprobar portada, viaje, alojamiento y llegada/salida.
No borrar el icono ni los datos del navegador para repetir esta prueba. Si falla,
volver a conexión y comunicar el mensaje de preparación y la versión; la prueba
de otro navegador no certifica el arranque del iPhone.

El crédito de la foto ya no ocupa la tarjeta. Se consulta dentro del viaje en
Info → Crédito de la foto, plegado inicialmente. La fuente/licencia se conservan.


### Propuesta visual local v115 (12/12/2026)

El paisaje pasa de la cabecera al fondo completo. La acción Crear un viaje
destaca en amarillo; selección y acciones principales usan turquesa. Los paneles
protegen los textos tanto en claro como en oscuro. No cambian los recorridos de
cuenta, preparación sin cobertura ni viajes. El icono propuesto cambia a una V
blanca sobre azul. Esta versión está preparada para revisión y no publicada.

Para revisar sin tocar tu cuenta: abrir
outputs/visual-2026-12-12/propuesta-visual.html. Contiene capturas con datos
ficticios y no necesita conexión. La vista interactiva usa solo datos ficticios
en localhost18772; no sincroniza ni modifica viajes reales.


### Excursiones sugeridas (preparado en dev v116)

En cada viaje, Info → Excursiones sugeridas reúne opciones sin día asignado.
Toca el título para desplegar cada una. Se editan en Info → Editar → Ideas
y recorridos opcionales: título en primera línea, descripción debajo y una línea
en blanco antes de la siguiente. Guardar usa el mismo viaje y la sincronización
habitual; no requiere importarlo otra vez. El texto se consulta sin cobertura
tras descargarlo; los enlaces y servicios externos siguen necesitando conexión.
Esta entrega todavía requiere integración/publicación para aparecer en el sitio.
