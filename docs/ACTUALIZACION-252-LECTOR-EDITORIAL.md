# v252 · Estructura editorial de los libros sanitarios privados

Corrección de la presentación de v251: el OCR había mezclado líneas, columnas de vocabulario, títulos, índices y listas de ejercicios. Se añade un formato de bloques semánticos (párrafo, título, subtítulo, viñeta, pregunta, entrada de glosario, índice, línea y fila de tabla), sin HTML procedente de los usuarios. El lector conserva la consulta contextual de palabras y expresiones, tamaño de letra, navegación y las claves de progreso. Compatible con importaciones anteriores sin bloques.

Se procesaron 384 páginas de cuatro archivos (127 + 116 + 136 + 5), con posiciones del OCR sueco o texto del PDF y su geometría. Se cotejaron visualmente las páginas 2, 3, 4 y 6 de Yrkessvenska, incluidas las capturas del problema: índice por apartados, introducción y glosario de 10 términos. Las otras páginas tienen estructuración automática, no corrección lingüística visual completa. Se coordinan los textos de tablas giradas de Medicinsk svenska y se conserva la separación de columnas de FACIT. Las imágenes/diagramas sin texto extraíble no se reconstruyen ni se inventan. Los ejercicios y las lecturas originales de Sveko no cambian. Las páginas OCR pueden contener errores residuales; la geometría no basta para certificar cada palabra.

En Supabase se actualizan únicamente los ocho registros privados ya existentes, con condición de coincidencia exacta del texto original, número y método de cada página. Se conservan esos campos en todos los registros junto con los nuevos bloques. No se toca ninguna tabla de progreso, rachas, identidad ni vocabulario. No se suben PDF ni textos de los libros a GitHub. Sin servicios de pago. La auditoría editorial pública y el catálogo de vocabulario se regeneran sin extraer material privado.

Pruebas: esquema antiguo y nuevo, tipos de bloques, escape de HTML, glosario, tabla, títulos, índice, carga automática por cuenta, vocabulario, racha y contexto.

Verificado: 2 registros por título, cada uno con todas sus páginas estructuradas (768 copias de página entre las dos cuentas). Tamaño BD medido: 19.781.299 B, tabla privada con índices 1.261.568 B; Storage 3.127.838 B sin cambios.
