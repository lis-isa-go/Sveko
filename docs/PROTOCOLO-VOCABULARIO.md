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
- Las fichas existentes sin `folkBooks` son del libro A2. Para nuevas capturas de På svenska! 2, usar `folkBooks: ["B1"]` (y `sourcePage` correspondiente). Si un lema y categoría ya existen en el libro A2 y aparecen también en B1, trasladar la ficha al libro B1 (`folkBooks: ["B1"]`), conservando el ID, progreso, favoritos y procedencia anterior; no duplicar ni reiniciar progreso. Si ya hay una ficha en ambos filtros, dejarla solo en B1 cuando se revise una captura B1. Si la ficha proviene de Kelly, conservar su referencia y el protocolo de transferencia. La pertenencia al libro no es el nivel Kelly.
- El filtro A2/B1/Todos es por perfil, local al dispositivo, y controla la lista y los repasos de Folkuniversitetet; la sesión mixta A2 mantiene su clave histórica. SFI y Kelly no cambian. Korsord temático sigue siendo el del libro A2.

### Disparador de traducciones de capturas B1 (instrucción permanente de Lis)
Cada vez que Lis aporte capturas del libro Folkuniversitetet y solicite traducciones, interpretar que se trata de B1 (På svenska! 2), salvo indicación contraria. La respuesta en el chat y la incorporación a Sveko forman parte de la misma tarea; no pedir confirmación adicional para aplicar este protocolo.
1. Identificar y traducir las palabras subrayadas, lematizarlas y conservar página y libro. Si no se distingue el término o su sentido, dejarlo pendiente y consultarlo.
2. Buscar primero en Folkuniversitetet, luego en Kelly A1/A2/B1 (incluido el inventario editorial B1 si todavía no está publicado) y en otros bancos pertinentes. Una coincidencia de lema, categoría y sentido en Folk A2 se traslada a Folk B1, no se duplica. Si ya está en B1, completar la misma ficha; si está en Kelly, aplicar el mecanismo de traslado a Folk B1 conservando referencia y progreso; si no existe, crear ficha nueva con ID libre. No fusionar homógrafos de distinto sentido/categoría. Si se desconoce el mecanismo de migración de un ID, no borrar progreso: dejarlo pendiente.
3. Cada ficha debe incluir traducción española, categoría, ejemplo original sueco con traducción española, pronunciación con el sistema existente, y morfología aplicable (sustantivos: cuatro formas; adjetivos: en/ett/plural/definido; verbos: infinitivo, imperativo, presente, pretérito, supino; otras clases: información pertinente). Contrastar manualmente con svenska.se respetando sus condiciones y consultar recursos abiertos para contraste automatizado. No marcar verificado sin consulta ni inventar formas ausentes.
4. Registrar fuente, libro y página B1 sin perder referencias anteriores. Verificar cambios, deduplicación, integridad de IDs y el progreso de Lis y Carla; no escribir directamente en sveko_progress ni introducir gastos. Informar al final de las fichas nuevas, trasladadas, ya existentes y pendientes.

### Traslado efectivo Kelly → Folkuniversitetet (v268)
Cuando una entrada Kelly A1/A2 se integra en Folkuniversitetet, conservar la entrada original y su ID, marcar `duplicateOf` con el ID de Folk y mantener la referencia `kelly` en Folk con `kellyTransfer: true`. La ficha visible se estudia desde Folk y utiliza la clave de progreso histórica de Kelly, independientemente del nivel seleccionado. Si ya existía una ficha Folk con progreso propio, `legacyFolkProgress: true` conserva esa clave cuando exista; ambos registros históricos quedan intactos. Conservar favoritos antiguos y no confundir homógrafos. Para el borrador Kelly B1 aún no publicado, usar `kellyB1Id` para cruzar la entrada al integrar ese nivel más adelante. Los ejemplos son originales; si en las capturas no se ve el número de página, usar `sourcePage: 0` en fichas nuevas y `folkBookSources` con capítulo e imagen, sin inventar páginas.


## Kelly B1 (v270)
- Inventario completo: IDs Kelly 2809–4212 (1.404 entradas), en `b1.js`. IDs locales 1–1.404, prefijo de progreso `b1:`. El banco B1 es un único nivel, sin subniveles.
- 63 coincidencias con Folkuniversitetet conservan la ficha Folk y su progreso histórico; su `kellyB1Ref` identifica la fila Kelly. Una coincidencia con A1 (`minut`, Kelly 4047, A1 834) permanece en A1. Las 1.340 restantes se estudian en B1. SFI es un banco independiente, no se reescriben sus fichas.
- Las traducciones y ejemplos son elaboración propia o ejemplos bilingües reutilizados del banco existente. UniMorph Swedish (CC BY-SA 3.0) aporta paradigmas; la revisión manual de svenska.se está limitada a las consultas registradas. No se declaran verificadas todas las tablas. `docs/kelly-b1-audit.json` registra los recuentos, referencias de duplicados y formas parciales.
- Para transferencias futuras de Kelly B1 a Folk, el progreso se conserva mediante `kelly: {level: "B1", id: idLocal}`, `kellyTransfer: true`, `legacyFolkProgress` cuando corresponda y `duplicateOf` en la fila B1. No confundir el ID Kelly de origen con el ID local: `idLocal = kellyId - 2808`.
- Al recibir futuras capturas B1, enviar primero a Lis las traducciones en el chat y después continuar la actualización. Mantener el protocolo de ejemplos, contraste y no duplicación.


## Ejemplos bilingües: orden didáctico y presentación (v272)
- En todas las fichas y modos de repaso, dar prioridad a las frases ya estudiadas de Folkuniversitetet (material autorizado), incluso si son más largas que un ejemplo original.
- Solo si no hay una frase de Folkuniversitetet, reutilizar un ejemplo fácil, natural y breve; si falta, redactar uno original de nivel A1/A2. Conservar los ejemplos avanzados como material adicional. No sustituir ni inventar citas del material original.
- Mantener la procedencia internamente, pero no mostrar etiquetas como «Lectura», «Ejemplo original», títulos ni páginas junto a los ejemplos de vocabulario. Mostrar únicamente frase sueca y traducción española.
- Registrar las nuevas frases originales en easyExample cuando ya existan otros contextos. No modificar IDs, claves de progreso, favoritos ni las tablas morfológicas por este cambio.

## Aclaraciones e ilustraciones (v274)
- Las ilustraciones de acepciones deben ser dibujos vectoriales originales y coherentes con Sveko (paleta suave, formas sencillas), nunca emojis de sistema como sustituto. Las acepciones deben quedar en una misma fila y adaptarse al ancho; verificar que todas las claves tienen dibujo.
- Los ejemplos de una ficha deben explicar directamente el significado concreto que se presenta. Si una locución tiene traducción propia, distinguirla del lema y explicarla como expresión aparte (p. ej. tag / få tag på / en i taget). No eliminar los ejemplos originales de los bancos ni confundir su traducción con el significado literal.
- Las aclaraciones deben aportar diferencias de uso, errores frecuentes, construcciones o locuciones útiles; evitar repetir una traducción o tabla sin aportar nada. No mostrar referencias bibliográficas en el título de la aclaración; conservarlas internamente. Mantener el enlace a Grammatik si es pertinente.
- El repaso mixto comparte la barra compacta de Folkuniversitetet y SFI. Mantener los modos, sesiones, claves de progreso y favoritos.


## Prioridad de Folkuniversitetet (v275, 01-01-2027)
- La procedencia de Folkuniversitetet tiene prioridad sobre la longitud o el nivel de dificultad cuando la frase corresponde al lema y acepción.
- Si no hay una frase de la Folk, mostrar primero una frase fácil existente; redactar una nueva únicamente cuando falte una adecuada, sin reescribir en bloque las fichas.
- Los ejemplos adicionales quedan accesibles en «Más ejemplos»; no mostrar referencias de procedencia en la ficha. Conservar traducciones, ejemplos, IDs y progreso histórico.
