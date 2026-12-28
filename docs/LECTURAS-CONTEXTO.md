# Lecturas: reconocimiento contextual (v244, 28-12-2026)

- El lector conserva el texto, cada token y el marcador individual. Primero reconoce la expresión completa más larga, sin atravesar puntuación ni líneas. Se reconocen variantes flexionadas y verbos reflexivos con sujeto intercalado: se exige correspondencia entre pronombre sujeto y reflexivo. La regla también se aplica al lector de prácticas, no solo al lector principal.
- En formas homónimas, las pistas sintácticas locales eligen lema/categoría si son suficientemente claras (åt→äta, var→vara, såg→se, får→få; también hem, hela y rädda). Si hay incertidumbre, se muestran los candidatos coincidentes por lema o flexión; no se fuerza el primero. El usuario puede elegir otras acepciones y acceder por separado a cada palabra de la expresión.
- mygg se incorpora como sustantivo colectivo de uso plural, relacionado con mygga pero con ficha y formas propias. No se pregunta un artículo singular inexistente en la ficha. Tänk om y lägga sig conservan las fichas anteriores.
- Solicitudes pendientes consultadas: buller, examen, ryggsäck, PS. Se añadieron las flexiones de las dos primeras y las dos fichas restantes; referencias contrastadas: Cambridge Swedish–English (buller), Wiktionary sueco (examen), Wiktionary inglés (ryggsäck), Språkrådet Frågelådan 21606 (PS). Mygg: Svenska Akademiens grammatik, vol. 2 §60 y Svensk-Dansk Ordbog. La redacción y ejemplos son propios; no se extrajo el diccionario de svenska.se ni se afirma haber verificado sus entradas. El enlace ⓘ es de consulta, no certificación.
- Se mantuvieron todos los IDs; nuevos Folk 20587–20589. Se deja el cierre de solicitudes a la tarea privada del protocolo; no se escribe en sveko_progress ni se publican textos de lecturas, solicitudes personales o datos individuales.
- Auditoría de las seis filas JSON de lecturas de Supabase en modo de solo lectura (incluye las cinco colecciones narrativas y las prácticas; no hay una colección A1 separada en el menú actual). Los 40 registros restantes eran imágenes base64, no texto procesable por este lector. Se comprobó conservación exacta del texto y un token pulsable por palabra en todos los párrafos. Se examinó ambigüedad con el índice público: es un indicador parcial, no una revisión humana de todas las traducciones. Los homógrafos que comparten lema y las flexiones no incluidas en ese índice pueden aumentar el número real.
- Pruebas automáticas: node scripts/test_reading_context.cjs (24 casos contextuales, 6 negativos, renderizado y selección ambigua); se ejecutan en el workflow existente, sin servicios adicionales. El corpus privado solo se usó en memoria/archivo temporal para esta revisión y no se incluye en el repositorio. 

## Recuento de la auditoría automática

| Colección | Secciones | Párrafos | Tokens | Expresiones | Pistas de sentido | Ambiguos sin pista (parcial) |
|---|---:|---:|---:|---:|---:|---:|
| emma | 15 | 254 | 4071 | 41 | 15 | 74 |
| frost | 41 | 318 | 9043 | 85 | 47 | 101 |
| practice | 12 | 46 | 858 | 12 | 2 | 10 |
| text | 30 | 278 | 4704 | 35 | 35 | 46 |
| utv | 18 | 343 | 7158 | 73 | 58 | 71 |
| valda | 9 | 315 | 6627 | 56 | 83 | 60 |
| Total | 125 | 1554 | 32461 | 302 | 240 | 362 |

Formas restantes frecuentes para revisión manual: hem, svårt, hela, hårt, nära, högt, svenska, gott, riktigt, helt. No se marcaron automáticamente como correctas.
