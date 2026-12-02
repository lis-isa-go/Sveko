# Control de calidad del vocabulario A1–A2 de Sveko
**Fecha:** 2 de diciembre de 2026  
**Criterio fundamental:** conservar todas las entradas originales de Kelly, sus identificadores y diferencias de categoría gramatical.

## Inventario y conservación
- A1: **1.404 entradas presentes** (ID Kelly 1 a 1.404).
- A2: **1.404 entradas presentes** (ID Kelly 1.405 a 2.808).
- **2.808/2.808 entradas conservadas**; no se ha borrado ni renumerado ninguna.
- Los identificadores y la categoría gramatical de A2 coinciden con la lista de referencia (Swedish Kelly-list).
- Las 39 formas escritas comunes a A1 y A2 tienen distinta categoría gramatical según Kelly. No se eliminan por coincidencia gráfica.
- En A1, `krona` (ID 505) y `krona (förk. kr.)` (ID 1010) son dos entradas explícitas de Kelly. Ambas siguen presentes y se enseñan por separado: sentidos de «corona» y abreviatura `kr.`, respectivamente.
- Algunos sustantivos A2 carecen de artículo explícito en el campo `Marker` original. No se inventan artículos indiscriminadamente, dado que muchos sustantivos se usan sin artículo.

## Auditoría española
Se compararon las glosas españolas existentes con la categoría gramatical y el uso de cada palabra. Se corrigieron errores reales de traducción automática (como `blod` que figuraba como «rosas», o `lita` como «Rita»), errores de número, voces verbales, adjetivos y polisemia. También se normalizaron grafías en español.

**Resultado registrado desde la primera versión publicada de A2:** 
- **710 entradas A2** con cambios en la traducción española, incluidos **129 ajustes principalmente ortográficos/de presentación** y otros cambios semánticos.
- **8 entradas A1** modificadas o diferenciadas.
- El detalle completo, ordenado por nivel e ID, está en [auditoria_traducciones_2026-12-02.csv](./auditoria_traducciones_2026-12-02.csv).

Los datos de estudio se mantienen; no se cambia la clave numérica de las fichas ni se interviene sobre la base de datos de usuarios.

## Límites de la validación
La Kelly-list contiene lemas y categorías, pero **no certifica** cada traducción al español. Aunque se examinó el conjunto del listado, se corrigieron numerosas entradas y se contrastaron varias acepciones con recursos lexicográficos suecos, **no existe aún una doble validación independiente de cada acepción en los 2.808 registros**. Las expresiones polisémicas pueden requerir una frase contextual para distinguir sentidos.

Una revisión futura puede usar **Lexin sueco–español** y **Svenska Akademiens ordböcker**, comprobando las entradas dudosas sin eliminar ninguna palabra del corpus.

## Fuentes de referencia
- [Kelly / Språkbanken](https://www.sprakbanken.se/resurser/kelly)
- [Kelly-list, archivo de trabajo](https://github.com/codesue/kelly/blob/main/sv.csv)
- [Svenska Akademiens ordböcker](https://svenska.se/)
- [Lexin (Instituto de Lengua y Folclore de Suecia)](https://www.isof.se/flersprakighet/lexin)
