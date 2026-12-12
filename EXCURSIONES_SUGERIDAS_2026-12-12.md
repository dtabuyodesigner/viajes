# Excursiones sugeridas · candidata v116 · 12/12/2026

## Resultado preparado

Nuevo apartado opcional en Info de los viajes propios. Cada sugerencia se
despliega por su título y no se asigna a un día. En el editor se puede modificar
el texto completo mediante el campo «Ideas y recorridos opcionales». La edición
guarda el mismo id, conserva los días y usa la sincronización existente.

`excursionesSugeridas` es texto, separado por bloques con línea vacía. Se escapan
título y detalle; no se interpreta HTML ni se crean enlaces desde texto no
verificado. Los viajes que no tienen sugerencias no muestran una sección vacía.
El campo se conserva dentro de `extra` y del JSON de viaje; no se cambian esquema,
permisos, autenticación ni llamadas de red.

## Archivos

- crear/index.html: campo accesible, lectura y edición; área con desplazamiento.
- viaje/index.html: seis o tantas opciones como bloques haya, plegadas.
- crear/sw.js: editor-v22; viaje/sw.js: generico-v24.
- index.html: versión v116; sw.js: portada-v29.
- tests/excursiones-sugeridas.js, integración en tests/probar.js.
- README.md, USO.md y PENDIENTE.md: datos y recorrido de uso.

No se mueve código común ni se añaden archivos requeridos en ejecución; no
cambian los workers de los viajes fijos. Los datos personales preparados para
una ficha autorizada permanecen fuera del repositorio.

## Comprobaciones realizadas

- Base: 794 comprobaciones correctas, antes de editar.
- Regresiones nuevas: 13 correctas. Edición/guardado local, misma identidad,
  días y alojamiento intactos, recuperación sin red, apertura de fichas, texto
  escapado y ausencia de bloque vacío.
- Inyección deliberada: se anuló temporalmente la asignación del campo. Fallaron
  guardado y relectura, como debía; se restauró el código antes de la suite.
- Suite completa: 807 correctas, tres bloques aislados, salida 0. Evidencia en
  outputs/excursiones-2026-12-12/suite.log.
- Navegador real aislado en localhost, con datos ficticios y cloud desactivada:
  seis sugerencias, desplegar, editar, guardar y preparar copia local con los
  tres controladores activos. Se apagó únicamente el servidor de prueba; se
  recargó portada, abrió visor y recuperó el cambio. Después se cerró la pestaña
  y se abrió una nueva con el servidor aún apagado: conservaba las seis opciones
  y el cambio. Sin errores de consola en la relectura.
- Vista estrecha efectiva: 235 px, contenido 226 px. Escritorio efectivo: 964 px,
  contenido 955 px. Sin desbordamiento horizontal en las lecturas medidas. La
  herramienta solicitó 390/1600 px, pero la página informó los tamaños anteriores;
  se documenta lo observado. No se certifican dimensiones físicas de iPhone.
- Ajuste posterior de presentación: área de edición con overflow:auto para
  evitar que el estilo global esconda la parte final del texto largo.
- git diff --check correcto. No hay refactor que requiera rehacer fotografías.

## Estado y límites

Preparado en dev; pendiente integración/publicación. El sitio habitual sigue
en v115 y el viaje real no se ha importado ni modificado en esta actuación.
La vista de prueba es una copia local sin sincronización; la frase automática
«se subirá» no constituye evidencia de subida en esa copia aislada.

Falta publicar con autorización, editar solo el campo de sugerencias de la
ficha existente por el recorrido normal, releerlo desde la app y comprobar
recepción en los dispositivos físicos. El ensayo del navegador no certifica
ninguno de los iPhone ni una sincronización real. Sin fecha confirmada.

No consta vínculo NAS v2 legítimo para esta actuación. No se ha creado evento
ni se declara recibo aplicado/proyectado.
