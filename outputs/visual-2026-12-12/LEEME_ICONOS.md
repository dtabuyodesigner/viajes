# Iconos VIAJES · vista previa del 12/12/2026

La variante recomendada usa una V blanca dibujada como trazado vectorial sobre azul #1464D2. La alternativa conserva exactamente la forma y cambia el fondo a turquesa #007A83. Ambos son cuadrados y opacos, sin máscara, sombras ni negro incorporados. La V no depende de una fuente instalada.

- `comparativa-iconos.png` y `.svg`: comparación a tamaño real en 128, 64 y 48 píxeles.
- `icono-viajes-azul.svg` y `icono-viajes-turquesa.svg`: maestros editables.
- PNG de ambas variantes: 48, 64, 128, 180, 192 y 512 píxeles.
- `../../img/icono-viajes.svg` y PNG de 180/192/512: propuesta azul de la aplicación.
- `../../manifest.json`: fondo y tema #0B314D; identidad, ámbito, URL de arranque, modo y dos entradas de icono conservados.

## Comprobaciones realizadas

`python3 outputs/visual-2026-12-12/comprobar-iconos.py`: 109 comprobaciones correctas, registradas en `verificacion-iconos.json`. Se revisaron formato, dimensiones, opacidad completa, fondo en todo el borde, ausencia de negro y puntos característicos de la V en 15 PNG. El icono anterior falla esta comprobación por transparencia. Pillow se usa únicamente en este ensayo local, sin dependencia nueva en producción.

Inspección visual de la comparativa: V reconocible a los tres tamaños, sin detalles de montañas. La valoración visual y la comprobación de archivos no equivalen a instalar o releer el icono en un iPhone. No se ha publicado ni probado físicamente en un teléfono.

## Fuentes oficiales consultadas

- [Apple: Configuring Web Applications](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html). Guía archivada de Safari: documenta PNG y el enlace `apple-touch-icon`, con un ejemplo explícito `sizes="180x180"`. Es documentación archivada, actualizada en 2016, y no acredita por sí sola el comportamiento de un iPhone actual.
- [Apple: App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons) ([contenido oficial en Markdown](https://developer.apple.com/design/human-interface-guidelines/app-icons.md)). Recomienda formas simples, contenido centrado y fondos completos y opacos. Explica que el sistema aplica las máscaras de las esquinas; la guía trata principalmente iconos de aplicaciones nativas, no demuestra una instalación Web Clip.
- [Google/Chrome: What does it take to be installable?](https://web.dev/articles/install-criteria). Los criterios de promoción de instalación de Chrome incluyen iconos de 192 y 512 píxeles en el manifiesto. Es un criterio de Chrome; no se presenta como regla universal de Safari.

Pendiente: revisión visual de Dani y, cuando se autorice publicar, comprobación del icono real en cada dispositivo. Esta carpeta contiene solo artefactos gráficos genéricos.
