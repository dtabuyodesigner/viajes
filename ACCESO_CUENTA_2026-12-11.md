# Acceso a la cuenta desde la portada · v113

El acceso situado al final del detalle tenía el estilo genérico del navegador.
Al pulsarlo, el formulario aparecía más abajo sin trasladar el foco; podía
parecer que el botón no respondía. Además, repintar el estado sin sesión vaciaba
el contenedor de cuenta, y un segundo toque reconstruía los campos.

La portada aplica el estilo de acción principal al botón, enfoca el correo al
abrir y añade etiquetas visibles. Conserva el formulario abierto al refrescar
el estado sin sesión y al volver a tocar el acceso. No se modifican credenciales,
cuentas, permisos ni datos de viajes.

Cinco regresiones nuevas reproducen el estilo, foco, etiquetas y conservación de
la entrada. Las cinco fallan sobre el código anterior; después del cambio pasan.
La versión de portada y su caché se incrementan; el código común no cambia.


También se retira de la portada la ficha incorporada de Asturias occidental,
conservando su aplicación y su ID para evitar duplicados. Las fichas fijas
restantes se pueden quitar localmente desde un botón fuera del enlace, con
confirmación y explicación del alcance; nunca envían borrados a la nube. Los
viajes propios mantienen su flujo de eliminación. La tarjeta utiliza una foto de portada independiente (JPEG/PNG/WebP data),
con validación y escape del src; se elige en el editor sin ponerla dentro de días.
Pruebas nuevas con datos ficticios:16 comprobaciones de ocultamiento, persistencia,
fallo de almacenamiento, ausencia de escrituras remotas e imágenes manipuladas.


El editor permite elegir/quitar esa foto y escribir su crédito, con compresión
y guardado/sincronización en el itinerario. No cambia las fotos de los días.
Las pruebas del editor añaden13 comprobaciones de guardado, reapertura, peso,
formato, error y separación de portada/días.


Validación final conjunta: node tests/probar.js termina código0 con727
comprobaciones. Incluye los20 casos de SW. Login y confirmación de fichas
verificados por recorrido visible en navegador de escritorio y vista estrecha
(medida235px, no iPhone físico). El foco queda en correo dentro del viewport.
