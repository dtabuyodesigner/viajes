# Apertura en frío sin cobertura · v113

La lectura de un viaje abierto y el arranque en frío de la app son comprobaciones
diferentes. Los cinco service workers usaban primero la red y solo recurrían al
almacén al recibir un rechazo. Una petición atascada podía impedir llegar a la
copia disponible y dejar una pantalla en blanco. La causa observada en un móvil
no se puede atribuir exclusivamente a este mecanismo sin instrumentar ese móvil.

Ahora cada SW sirve primero los archivos de su versión instalada, ignorando solo
la parte de consulta para reutilizar la estructura del visor con distintos IDs.
Si falta el archivo, la red tiene un tope de4segundos y se cancela al agotarlo.
Un documento no preparado muestra instrucciones para conectarse. Un script
ausente recibe504 y nunca el HTML de la app. Cada nueva versión sigue entrando
mediante instalación del SW y cambio de caché, con skipWaiting.

Veinte regresiones sobre los cinco SW simulan una red que nunca responde. Los
15 casos originales se observaron fallar antes del cambio y pasar después; cinco
casos adicionales comprueban las instrucciones cuando falta la app. Comprueban HTML con ID, código local y archivo
ausente con tope e instrucciones cuando falta la app. Versiones y cinco cachés incrementadas. No se apaga el NAS ni
se cambian cuentas o permisos. La prueba física debe repetirse en cada móvil
tras descargar la nueva versión y su viaje dentro del mismo icono/navegador.


Ensayo de navegador con datos ficticios: portada/visor/editor descargados; pestaña
cerrada y servidor local detenido; pestaña nueva en la portada abre correctamente,
con tarjeta y foto. El visor relee alojamiento y17:00. El editor permite cambiar
el nombre, guardar y recuperar tras recarga sin servidor. La copia de seguridad
se descarga desde la app con el cambio y la foto (0,2MB). No es un iPhone físico
ni una prueba de sincronización de nube: el ensayo bloquea la red externa.

El primer intento no instaló el SW porque la CSP del servidor de ensayo impedía
incluso sus lecturas locales. Tras permitir solo conexiones al propio origen y
comprobar la copia desde el indicador, se repitió el cierre/apertura con servidor
detenido y funcionó. Ese primer intento no se atribuye a un fallo de producción.
