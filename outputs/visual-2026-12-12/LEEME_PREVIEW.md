# Propuesta visual VIAJES · v115 · 12/12/2026

Estado durante la revisión: preparada localmente, sin publicar. Dani aprobó
portada y V azul el12/12/2026 y autorizó publicar. Este informe y las capturas
conservan la evidencia de la revisión. Estado de entrega posterior:
../../PUBLICACION_V115_2026-12-12.md.

## Material para revisar

- propuesta-visual.html: documento autocontenido con vistas e iconos; se puede
  abrir sin servidor ni red. Incluye datos ficticios, sin sesiones o fotos privadas.
- portada-movil-390.png y portada-movil-320.png: capturas reales a esos anchos.
- portada-movil-abajo.png: el paisaje detrás de las partes inferiores de portada.
- portada-movil-claro.png y portada-escritorio.png: variantes claro y1280px.
- comparativa-iconos.png: azul recomendado y alternativa turquesa,128/64/48px.
- portada-frio-sin-servidor.png: arranque en proceso nuevo con servidor detenido.

Vista interactiva solo en este ordenador: http://127.0.0.1:18772/
Arranque manual desde la raíz: python3 -B outputs/visual-2026-12-12/servir_preview.py
El lanzador reconstruye una copia con viajes ficticios y conexión a nube
desactivada; CSP solo permite su propio origen. No sirve el árbol del repositorio.
No confundir localhost con un enlace accesible desde el iPhone.

## Decisiones

Paisaje reutilizado: img/portada-viajes.webp, imagen genérica generada en la
actuación anterior, no representa Jaca ni utiliza fotos privadas. Permanece en
56KB aproximadamente; no se añade una descarga externa. Fondo fijo de todo el
viewport con velo azul; fallback sólido y paneles opacos. No animación/paralaje.

Paleta: azul profundo#0B314D, panel#103C58, turquesa#67E5D7, amarillo#FFD166,
texto#F4FBFF y secundario#BED9E8. Crear va primero y en amarillo. Selección de
filtros/acciones en turquesa, sin alterar semántica. Fuente de sistema ya
existente: legibilidad nativa y disponibilidad sin red, sin fuentes externas.
Modo claro conservado, con paneles#F5FBFF y texto#0B314D. Tarjetas terminadas
conservan su estado sin bajar opacidad hasta perder contraste.

Icono recomendado: V blanca vectorial sobre azul#1464D2. Alternativa turquesa
solo para comparación. PNG opacos180/192/512, sin esquinas horneadas. El enlace
apple-touch-icon usa180; manifiesto mantiene192/512 y no cambia id/scope/start_url.
Fuentes y límites de las guías Apple/Chrome: LEEME_ICONOS.md. La apariencia del
icono actual en un iPhone no se ha probado ni cambiado.

## Evidencia

- Suite de partida:788 comprobaciones, código0, suite-base.log.
- Suite final:794 comprobaciones, código0, suite-final.log.
- Iconos:109 comprobaciones/15PNG en verificacion-iconos.json; inspección visual
  V reconocible48/64/128. Se observó fallar el control sobre icono anterior.
- Navegador de escritorio de usuario no disponible por CUA: inventario vacío.
  Se usó Chrome headless159 aislado, perfil nuevo y datos ficticios, sin sesiones
  del usuario ni acceso a datos reales. Driver reproducible comprobar-portada.mjs,
  Node20 con WebSocket experimental incorporado, sin nueva dependencia productiva.
- Capturas y mediciones:320/390/1280 de ancho, sin scroll horizontal. Fondo fijo
  visible al bajar, claro/oscuro revisados. Seis pares de texto/panel en claro
  medidos entre6,30:1 y9,75:1; no se afirma una auditoría integral de accesibilidad.
- Preparar sin cobertura recibe confirmación de tres SW, controlador e
  itinerarios. Filtros responden; confirmación de borrado ficticio se cancela sin
  modificar viajes. Cero excepciones de JavaScript. verificacion-caliente.json.
- Proceso completo de Chrome cerrado y servidor detenido; nuevo proceso con
  mismo perfil abre portada/imagen y viaje ficticio con alojamiento/17:00.
  Icono Apple180 servido sin servidor. verificacion-frio.json. Primer lanzamiento
  del ensayo frío falló al reutilizar un puerto CDP obsoleto; se corrigió el
  driver para retirar DevToolsActivePort antes de arrancar y se repitió correcto.
  No se atribuye ese fallo al producto. No se apagó NAS.

No se modificaron viajes, permisos, sesiones o reservas reales. No se han
publicado recursos. Solo se alteró presentación, iconos, referencias/cachés y
comprobaciones de dichos recursos; funciones de negocio se conservan.

## Skills y pendientes

Se aplicaron Enrutador (resolución proporcionada, apoyo acotado para iconos) y
frontend-design instalado (paleta, jerarquía, propuesta/critica). No fue necesaria
una búsqueda en Find Skills ni instalación. CodeGraph disponible: índice31JS;
consulta de contexto no cubría el CSS inline, por lo que se leyó ese CSS literal.

Acción de revisión completada: Dani aprobó portada y V azul. Siguiente acción
tras publicar: comprobar icono y arranque en cada
iPhone; prueba Chrome no sustituye dispositivos físicos. No borrar datos/iconos
por suposición. NASv2: no consta vínculo task_id/scope legítimo para esta
actuación; comunicar bloqueo al coordinador, sin inventar ficha/evento/recibo.
