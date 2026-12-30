# Protocolo permanente de vocabulario (28-12-2026)

**Cada actualización de main**, aunque sea de diseño o gramática: el workflow `review_vocabulary.yml` ejecuta `scripts/review_vocabulary.py`. Genera el índice público de fichas/lemas/formas y un inventario de morfología pendiente por ID. No incluye usuarios, solicitudes privadas ni contextos. La tarea privada de Supabase consulta el índice de GitHub cada 15 minutos, cruza solicitudes de ambos perfiles y palabras guardadas de Libros sincronizadas, e identifica coincidencias. Una actualización editorial explícita del fichero `vocabulary-editorial.json` puede cerrar solicitudes sin contexto; las ambiguas o incompletas permanecen pendientes. Nunca confundir una coincidencia gráfica con una revisión lingüística.

## Revisión editorial
1. Consultar la cola privada `sveko_vocabulary_requests`, incluidas las incorporaciones de Libros. Revisar contexto y variantes flexionadas.
2. Buscar el lema y categoría en el banco de A1, A2, Folkuniversitetet y verbos; no duplicar un lema/categoría existente. No fusionar homógrafos distintos. Conservar IDs, favoritos, rachas y registros; no escribir en `sveko_progress`.
3. Redactar significado español y ejemplo propio, formas de sustantivos/adjetivos o conjugación cuando corresponda, antónimos cuando sean útiles y realmente equivalentes. No inventar formas ausentes o dudosas: distinguir faltantes de inexistentes.
4. Fuente de consulta: [svenska.se](https://svenska.se/) (SAOL para ortografía y flexión, SO para uso, SAOB para historia). [Condiciones](https://svenska.se/om/om-webbplatsen/): no reutilizar ni automatizar extracción de sus contenidos sin autorización escrita. Enlaces de consulta, no copia. Para datos reutilizables usar [SALDO morfología](https://sprakbanken.se/en/resources/saldom), Språkbanken (2017), CC BY 4.0, DOI 10.23695/agcm-ny22; registrar fecha, procedencia y licencia si se usa. La fuente externa no se considera consultada por generar un enlace. No se descargó SALDO en esta actualización. En cada push `review_open_dictionary.py` descarga el conjunto abierto UniMorph Swedish (CC BY-SA 3.0, UniMorph y colaboradores de Wiktionary), compara los lemas públicos y escribe `vocab-open-source-candidates.json` con candidatos, no hallados, estado de acceso y huella de la descarga. No se promociona automáticamente ningún paradigma ambiguo. En la primera consulta hubo 49 coincidencias de 498 lemas examinados; no significa 49 fichas completas.
5. Marcar en el registro editorial `incorporated` solo cuando existe ficha suficientemente completa, y `incomplete` si falta morfología. El campo source debe decir qué se verificó realmente. Para contexto no vacío, resolver manualmente tras comprobar su sentido. No cerrar una solicitud por semejanza ortográfica.
6. Ejecutar python scripts/review_vocabulary.py, comprobar los IDs y datos, publicar y verificar el registro privado de ejecuciones `sveko_maintenance.vocabulary_runs`. La auditoría no sustituye al editor; nuevas fichas y contrastes necesitan revisión lingüística.

## Auditoría inicial
- Antes: A1 535/717 tablas, 182 pendientes; A2 636/924, 288 pendientes. Total 470 pendientes, coincidente con la auditoría histórica.
- En esta entrega: fönster (A2 id 481) completado por redacción propia; quedan 469 (182 + 287), sin atribuirles validación lexicográfica.
- Se agregaron 25 fichas con identificadores nuevos (20562–20586) y ampliaron söt y färsk conservando IDs y favoritos antiguos. El contraste externo sigue pendiente, igual que las formas de buller y examen.
- Las fichas son de elaboración propia, no extraídas de svenska.se. La cola de solicitudes es privada y la auditoría de tablas públicas queda en vocab-morphology-pending.json.

## Protección de A2
El generador antiguo solo se ejecuta manualmente y entrega un artefacto candidato; jamás sustituye automáticamente a2.js ni las traducciones revisadas.

## Contraste privado automático
La segunda tarea `sveko-open-dictionary-review` consulta UniMorph cada vez que cambia la revisión del banco o el conjunto de solicitudes (y refresca como máximo a diario si no cambia nada). Descarga el archivo público; compara términos de los perfiles dentro de la base de datos, sin transmitírselos a la fuente externa. Los candidatos se conservan en `sveko_maintenance.request_source_matches`; los resultados y errores en `source_checks`. No certifica traducciones ni resuelve solicitudes por sí sola. Primera ejecución real: 44 solicitudes examinadas, 18 con al menos un candidato. Las dos tareas tienen RLS sin acceso de los perfiles y no modifican el progreso.

## Libros de Folkuniversitetet (30-12-2026)
- Las fichas existentes sin `folkBooks` son del libro A2. Para nuevas capturas de På svenska! 2, usar `folkBooks: ["B1"]` (y `sourcePage` correspondiente). Si un lema y categoría ya existen en el libro A2 y aparecen también en B1, conservar la ficha/ID y marcar `folkBooks: ["A2","B1"]`; no duplicar ni reiniciar progreso. Si la ficha proviene de Kelly, conservar su referencia y el protocolo de transferencia. La pertenencia al libro no es el nivel Kelly.
- El filtro A2/B1/Todos es por perfil, local al dispositivo, y controla la lista y los repasos de Folkuniversitetet; la sesión mixta A2 mantiene su clave histórica. SFI y Kelly no cambian. Korsord temático sigue siendo el del libro A2.
