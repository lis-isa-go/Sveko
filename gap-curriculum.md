# Sveko · Plan de Huecos por niveles (revisión 2026-12-03)

## Objetivo
Practicar vocabulario y estructuras **útiles y naturales** en sueco mediante oraciones con una palabra oculta, sin pistas visuales que revelen la respuesta. A1 y A2 tienen colecciones separadas. Lis y Carla usan el mismo temario con datos de aprendizaje independientes.

## Manuales revisados y selección temática

1. **Rivstart A1/A2 Textbok**: presentación, saludos, horarios, compras, comida, vivienda, familia, ocio, viajes, relaciones, trabajo y salud. A1 recibe estructuras breves y vocabulario frecuente; A2 amplía a pasado, futuro, comparaciones y frases subordinadas breves.
2. **Rivstart A1/A2 Övningsbok**: preguntas, orden de palabras, negación, verbos auxiliares, formas nominales, adjetivos, preposiciones y tiempos. Se usan como criterios para las frases originales, no como copia de ejercicios completos.
3. **På svenska! 1 Lärobok A1/A2**: el índice distingue el tramo A1 (presentarse, rutinas, horas, familia y hogar) del A2 (compras, restaurantes, viajes, relaciones y situaciones cotidianas). Revisión del índice y páginas representativas; el archivo es escaneado.
4. **På svenska! 1 Studiebok (inglés)**: referencia sobre pronunciación, sustantivos en/ett, conjugación y orden en oraciones principales y subordinadas.
5. **På svenska! 1 Övningsbok**: tareas de completar, preguntas, pronombres, tiempos, preposiciones y ejercicios de repaso. Sirve de inspiración metodológica, no de banco de citas.
6. **Svenska för sjukvårdspersonal**: escenas del ámbito hospitalario, cuerpo, tareas en el centro y conversaciones básicas. El PDF es escaneado; se han inspeccionado índice y páginas representativas. Se incorporan únicamente conceptos simples (llegar al hospital, pedir cita, dolor, paciente y trabajo).
7. **Yrkessvenska i vård och omsorg**: trabajo en equipo, atención, rutinas, cuidado de personas y salud. Documento en gran medida escaneado; los temas complejos, administrativos y clínicos quedan pospuestos.
8. **Medicinsk svenska**: conversación médico-paciente, anamnesis, síntomas, exploración, tratamientos, registros y comunicación clínica; el libro señala expresamente uso en formación **B2–C1**. Solo se trasladan a A2 expresiones generales de salud, y se reserva lo avanzado.

**Límite de revisión:** no se ha hecho una transcripción ni auditoría frase por frase de todas las páginas escaneadas. Se revisaron contenidos extraíbles completos, índices y páginas representativas; por rigor editorial, las nuevas frases son **originales**, no presentadas como citas literales de los manuales.

## Colecciones

- `gap-bank.js`: **155 frases originales A1** y **123 originales A2**. La aplicación conserva los **26 ejemplos básicos A1 anteriores** (en total 304 propuestas, contando los existentes).
- `gap-future-levels.json`: **16 propuestas B1**, **15 B2** y **14 C1**, todas con `enabled: false`, para revisión al crear los niveles.
- Solo se incluye una ficha cuando la palabra objetivo existe exactamente en el vocabulario de ese nivel y aparece una sola vez en la frase sueca.
- Las frases varían entre revisitas si hay más de una por palabra. El contenido en B1/B2/C1 **no se importa a la web**.

## Criterios por nivel

**A1**: 1–2 proposiciones breves, preguntas sencillas, presente, verbos modales + infinitivo, negación simple, artículos, rutinas, lugares, estudios, comida, cuerpo y salud básica.

**A2**: expresiones más extensas y contextualizadas, pretérito y perfecto, frecuencia, comparaciones, rutinas y planes, situaciones de viaje, peticiones, vivienda y atención sanitaria sencilla; conectores breves y explicaciones cotidianas.

**B1 (reservado)**: experiencias, opiniones justificadas, condicionales sencillas, frases indirectas, relato de incidentes y comunicación en el trabajo.

**B2 (reservado)**: comunicación clínica clara, anamnesis y síntomas, tratamiento y seguimiento, procedimientos de comunicación entre profesionales, argumentación.

**C1 (reservado)**: razonamiento clínico, precisión matizada, redacción de historias, evaluación de riesgos y beneficios, crítica de evidencia.

## Seguridad de los avances

No cambia el modelo de base de datos, ni los registros de Lis o Carla. Los ejemplos se vinculan a sus palabras en el vocabulario ya existente y usan la misma repetición espaciada; los niveles y las cuentas siguen separándose con las claves existentes.

## Próxima revisión recomendada
Revisar el corpus en uso y ampliar prioritariamente nuevas variantes para los lemas que más se repasen, sin sustituir o borrar entradas léxicas A1/A2. Validar todas las futuras frases B1/B2/C1 contra el vocabulario definitivo antes de habilitarlas.

> Este archivo es el **registro persistente del proyecto** para continuar en futuros chats. No equivale por sí mismo a una memoria permanente garantizada de ChatGPT.

## Auditoría de funcionamiento 2026-12-03
- El comprobador de escritura sueca distingue ahora **a, å y ä**, así como **o y ö**. La tolerancia a tildes españolas se mantiene en traducciones al español.
- Banco de Huecos asociado al **ID exacto** y no solo al texto sueco. Distingue homógrafos de A2 como `hälsa` (sustantivo/ verbo), `kort` (sustantivo/adverbio), `anställd` (sustantivo/adjetivo) y `annorlunda` (adjetivo/adverbio).
- Se preservan los datos locales de Lis y Carla y se excluyen ejemplos antiguos de A1 en las respuestas A2.
- Test automatizado de generación: **22.992 vistas de tarjetas sin errores**. Además, 5.616 comprobaciones con su palabra correcta y 1.132 verificaciones de Huecos; estas no equivalen a pruebas manuales en navegador, iPad o a verificar el servidor real de sincronización.
