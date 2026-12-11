# Preparación y diagnóstico del icono · v114

El ensayo de reapertura en frío de v113 funcionó en el navegador de escritorio,
pero la prueba física de un icono iPhone seguía mostrando pantalla blanca. No
se atribuye el fallo a una causa única sin instrumentar ese teléfono. El usuario
confirmó que abría un icono sin barra de navegador y que el inventario aún pedía
abrir visor/editor con wifi.

Hallazgos comprobados: index.html enlazaba manifest.json inexistente (HTTP404
en producción); registro de SW dependía de load; Buscar actualización retiraba
registros y borraba cachés antes de reinstalar. El manifiesto ahora define id,
scope y start_url local sin consulta; sus iconos propios están en las cinco
cachés. La identidad y arranque siguen los conceptos documentados por MDN:
https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/start_url

Los registros se solicitan inmediatamente, con tope. Preparar sin cobertura
registra y espera activar portada, visor y editor; cada uno devuelve por canal
local su caché y archivos ausentes. Se comprueba también la descarga real de
itinerarios y el controlador de esta ventana. Los errores se explican sin
secretos. Ningún mensaje garantiza por sí solo el reinicio futuro de iOS.

Buscar actualización conserva las copias, tiene tope por app y distingue
comprobación, solicitud de aplicación y errores parciales. No recarga durante
preparación ni ante comprobación incompleta.

La tarjeta conserva la foto y oculta el texto largo de atribución. Info contiene
un bloque plegado con el crédito íntegro, escapado y adaptable. No se alteran
datos de viajes, reservas, cuentas ni permisos.

Validación: node tests/probar.js, código0,788 comprobaciones. Se observaron
regresiones fallar antes de los cambios en crédito, actualización y ausencia de
preparación. Nuevos casos comprueban sondeo inválido/incompleto, controlador
ausente, cero itinerarios, manifiesto/iconos y respuesta real de los cinco SW.
Recorrido visible ficticio: pulsar Preparar sin cobertura, recibir copia local
comprobada con tres versiones/control activo, cerrar pestaña, detener servidor y
abrir entrada index.html en otra pestaña; portada y viaje legibles con17:00 y
alojamiento. Crédito ausente en tarjeta y presente plegado en Info. Red externa
desactivada en el servidor de ensayo. No equivale a un icono iPhone.

Prueba física pendiente: con nueva versión y conexión, preparar desde el mismo
icono; después modo avión + wifi apagado, cierre completo y reapertura. Si
persiste, conservar datos e icono y obtener el resultado del diagnóstico antes
de considerar una nueva instalación. No se apaga el NAS ni se borra almacenamiento.
