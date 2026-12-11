# Comprobación offline del viaje actual · v112

Al consultar Información de un viaje válido y guardado, un borrador incompleto
de otro viaje hacía que el indicador dijera que faltaba el visor o algún
itinerario. El visor y el viaje consultado podían estar preparados correctamente.

Ahora el resultado se calcula sobre el ID actual. Solo se afirma «Este viaje
listo para leer» si su itinerario válido y el visor completo están guardados en
ese navegador. Un ID ausente sigue sin darse por preparado. El inventario global
mantiene su comprobación de todos los viajes y no se amplían garantías sobre
fotos, documentos ni mapas.

Verificación: regresión específica con itinerario ficticio válido y otro
borrador incompleto, vista fallar antes del cambio y pasar después. La ejecución
`node tests/probar.js` termina código0 con671 comprobaciones. Versiones y cachés
de los componentes que guardan sync.js incrementadas; código común sin ?v=.

La descarga y comprobación física deben hacerse en cada contenedor de cada
móvil. Se evita confundir autorización de cuenta, recepción del viaje y
preparación offline del dispositivo. No se modifican viajes reales ni políticas
de base de datos en esta corrección. La comprobación de permisos y los resultados
de los teléfonos se documentan fuera del repositorio público.
