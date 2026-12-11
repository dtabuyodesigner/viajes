# Balance de VIAJES · 11/12/2026

## Qué ha cambiado en la aplicación

Todo lo siguiente está **aplicado solo en la copia local de dev**. No hay commit,
push, merge ni despliegue. La web pública comprobada durante el encargo seguía
en portada v106; la portada local es v108.

| Cambio | Resultado local |
|---|---|
| Cachés independientes | Actualizar un componente conserva la copia sin red de los demás. Solo elimina versiones antiguas de su prefijo. |
| Borrado seguro en el editor | Recibe el evento correctamente y se detiene si no puede guardar el borrado en el móvil. |
| Importación segura | Si el almacén local falla, avisa antes de subir o navegar. |
| Disponibilidad sin conexión | Comprueba HTML y dependencias, por separado del contenido real de los viajes guardados. |
| Detalle legible en móvil | Etiquetas y explicaciones apiladas; se corrigió un desbordamiento detectado en pantalla estrecha. |

El detalle distingue visor, editor, itinerarios propios, archivos y servicios de
red. Comprueba ID, nombre y días del viaje local, y no da por listo un ID ausente
porque haya otro viaje descargado. Un almacén inaccesible o corrupto se distingue
de uno vacío. La comprobación no carga las fotos completas para evitar leer
grandes cantidades de datos cada vez que se consulta el estado.

Versiones locales: portada v108, viajes incorporados v109; cachés portada-v20,
editor-v16, generico-v18, eslovenia26-v24 y asturias26-v23. Editor y visor no
declaran VERSION: su versión está en la caché. Los archivos comunes siguen sin
parámetro de versión en sus URL.

## Qué necesita el teléfono cuando el servidor no está

Son dos descargas diferentes:

1. **Aplicación:** página, motor y dependencias guardados por el service worker.
2. **Viaje:** datos completos en el localStorage de ese navegador/contenedor.
   Alojamiento y horarios viajan dentro del itinerario; no requieren consultar
   al servidor para releerlos una vez guardados.

La aplicación actual conecta **directamente con Supabase**. No se encontró un
canal NAS integrado en este recorrido. Por tanto, el circuito de verano
GitHub Pages + Supabase no exige que el NAS esté encendido. Si se incorpora un
canal NAS en el futuro, debe servir para sincronizar o respaldar, manteniendo
la lectura y edición locales independientes de su disponibilidad.

| Contenido | Condición para usarlo sin red |
|---|---|
| Itinerario, alojamiento y horarios | Viaje completo guardado en el mismo navegador o app instalada desde el que se abrirá. |
| Diario y cambios del plan | Guardados localmente. La subida posterior del diario no tiene una cola fiable todavía. |
| Fotos | Fotos descargadas o tomadas y guardadas en IndexedDB de ese navegador. No se descargan todas por abrir la portada. |
| Documentos y tarjetas | Archivos añadidos localmente. Actualmente no se comparten por la nube. |
| Mapas externos | La app no descarga una zona cartográfica. Necesitan red o una aplicación de mapas preparada aparte. |
| Tiempo, servicios y rutas por carretera | Necesitan red; no se incluyen en «itinerario listo». |

En iOS, Safari y cada app instalada pueden mantener almacenes distintos.
Prepararlo en Safari no acredita que el icono instalado tenga el viaje.
La comprobación se debe hacer dentro del contenedor que se usará en carretera.
El sistema también puede expulsar almacenamiento web: conservar copia manual.

## Ensayo real sin servidor

Se utilizó un viaje ficticio en un origen local de ensayo, separado del viaje
personal. Se visitaron portada, visor y editor con el servidor disponible.
Después se cerró la pestaña y **se detuvo exclusivamente el servidor de ensayo**.
El NAS no se apagó ni se reinició.

Con el servidor detenido se abrió una pestaña nueva del visor. Mostró itinerario,
alojamiento y horas ficticias. Se pasó al editor, se cambió el nombre, se guardó,
se recargó y se exportó el JSON desde la interfaz. Al restaurar el servidor, la
edición local continuó presente y no fue sustituida por el archivo inicial.

Este ensayo acredita reapertura en frío de pestaña y persistencia en ese
navegador, sin servidor. No acredita reinicio del proceso del navegador, iPhone
físico, sincronización entre dos teléfonos ni autenticación privada en servidor.
La edición de ensayo tiene la nube desactivada; no había un canal autenticado
autorizado/utilizable para probar una subida real. Las pruebas existentes de
cola de viajes y recuperación de red usan servidor simulado; se conserva esa
diferencia y no se atribuye al NAS una sincronización que no ocurrió.

## Verificaciones y artefactos

- Suite previa a este nuevo indicador: 629 comprobaciones correctas, ya registradas.
- Nuevo inventario: 13 comprobaciones específicas correctas. Inyectar datos
  inventados o dar por válidas dependencias ausentes vuelve a hacer fallar las
  pruebas (8 y 2 fallos respectivamente).
- Código final: **642 comprobaciones únicas correctas por bloques** (412 antes
  del modo conducción y 230 desde ese bloque hasta el final). La ejecución
  monolítica fue terminada externamente con código 143, sin fallos de aserción;
  el complemento terminó con código 0. No se afirma un cierre verde del comando
  completo en este entorno. Antes de publicar, completar esa ejecución en un
  entorno que permita su duración.
- Navegador: reapertura sin servidor, edición, recarga, exportación y restauración.
- Vista estrecha: el detalle desbordaba (scrollWidth 299 frente a innerWidth 235);
  tras apilar filas, scrollWidth 226 frente a innerWidth 235. No se presenta
  como ensayo exacto de un iPhone o de un ancho físico concreto.
- Artefacto exportado de prueba: JSON ficticio conservado fuera del repositorio,
  junto con el registro del ensayo y la salida de pruebas. Ningún itinerario
  personal, localizador o credencial se incorpora a este repositorio público.

## Prioridad de producto a partir de aquí

1. **Recuperar y verificar el circuito compartido de los dos iPhone.** Usar la
   cuenta existente de Gastos compartidos en VIAJES, sin registrar otra cuenta.
   Confirmar ámbito de acceso, descargar el viaje en cada contenedor y ensayar
   lectura sin red. No confundir sesión de Gastos con sesión de VIAJES.
2. **Cola persistente del diario.** Reintentos y confirmación de servidor para
   marcas, notas y pernoctas, con pruebas de conflictos entre dos móviles. Es la
   mejora de funcionamiento pendiente con mayor utilidad durante el viaje.
3. **Editar alojamiento y horarios con campos propios.** Hoy se conservan datos
   que el editor no permite cambiar cómodamente. Evitar confundir la oficina
   de llaves, el alojamiento y la noche del regreso.
4. **Próximo viaje primero.** Destacar el viaje en curso o el futuro más cercano,
   dejando los antiguos a un segundo nivel sin cambiar sus datos.
5. **Importar archivo con vista previa y detección de duplicados.** Mostrar
   nombre, fechas, días y qué se va a añadir o completar. El cuadro de pegado
   actual es incómodo y el navegador de esta prueba no soporta prompt().

No se añaden IA de pago, mapas propios ni otro backend antes de resolver estos
recorridos. La cola del diario y los permisos necesitan su validación específica;
no se introducen como un arreglo rápido dentro de la comprobación offline.

## Qué falta para usar los cambios en el iPhone

Las mejoras siguen locales y no están aún en el enlace público. Su publicación
necesita autorización independiente. Después hay que actualizar la app en el
teléfono, iniciar sesión con la cuenta existente en el contenedor elegido,
guardar el viaje y verificarlo físicamente sin conexión. No se requiere apagar
el NAS para probarlo: basta cortar la red del teléfono durante el ensayo.

Actualización del relé Argos durante el encargo: Dani recuperó el acceso con
la cuenta existente en su navegador. Argos informó de «La nube · Conectada» y
«Viajes y fotos al día», y de la aparición de viajes adicionales; el viaje
personal solicitado todavía no figuraba. Esto acredita lectura en ese navegador,
no sesión en este chat ni en los dos iPhone, ni políticas de privacidad.
La sesión no se exporta ni se pide otra entrada por rutina.

Sigue pendiente verificar las políticas actuales con acceso legítimo de solo
lectura al proyecto Supabase concreto o una evidencia equivalente. El SQL
versionado comparte acceso con cualquier usuario autenticado; el conector
consultado por Argos no tenía permisos sobre ese proyecto. No se usa un login
correcto como prueba de exclusividad ni se cambian permisos por suposición.

**Importar con sesión en la app pública no es una alternativa privada local:**
el importador llama automáticamente a SYNC.subir. Por tanto, no se incorporan
los datos personales del viaje por ese camino mientras su ámbito siga sin
comprobar. La edición privada local de escritorio permanece separada. No hay
una vía privada en los iPhone verificada en esta sesión; trasladar un JSON a
cada teléfono es un plan, no una sincronización automática ni una garantía de
privacidad dentro del importador actual.

Se devuelve el balance al relé Argos. No consta vínculo legítimo task_id/scope
para un retorno NAS v2 de este encargo: no se inventa una ficha ni se afirma
recepción aplicada/proyectada. El estado de la ficha personal se conserva en su
documentación privada, separado de este balance de producto.


## Cambio posterior de portada

Estado más reciente: [PORTADA_2026-12-11.md](PORTADA_2026-12-11.md).
Crear primero y borrado propio confirmado ya están aplicados localmente;
portada v109/cache portada-v21. 657 comprobaciones únicas correctas por bloques,
sin cierre monolítico verde en este entorno. Sigue sin publicar.
