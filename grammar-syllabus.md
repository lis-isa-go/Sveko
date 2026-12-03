# Sveko · Gramática con huecos A1/A2
Fecha de integración: 2026-12-03

## Objetivo
Repasar **gramática aplicada en frases útiles** sin convertir el ejercicio en una prueba de traducción de vocabulario. Completar exactamente un hueco, comprobar la respuesta, leer una explicación breve cuando se revela y seguir a otra frase. La repetición de una frase difícil se programa para más tarde, no dentro de la misma sesión.

## Materiales de referencia

| Archivo / obra | Uso en el banco |
|---|---|
| `Grammatik.docx` (apuntes personales) | Estructura didáctica: tiempos, V2, imperativo, auxiliares, determinación, plurales, adjetivos, posesivos, pronombres, BIFF, rumsadverb, conectores |
| `Rivstart A1/A2 Textbok` | Secuencia A1/A2 de contenidos y contextos comunicativos |
| `Rivstart A1/A2 Övningsbok` | Método de huecos, alternar conjugaciones, orden, determinación, preposiciones y preguntas, **sin copiar ejercicios literales** |
| `Verblista – Rivstart A1/A2` | Confirmación de paradigmas irregulares (imperativ, infinitiv, presens, preteritum, supinum) |
| `På svenska! 1 Lärobok` | Gramática contextualizada en situaciones cotidianas del curso A1/A2 |
| `På svenska! 1 Övningsbok` (Folkuniversitetets förlag) | Inspiración principal para ejercicios breves y graduados |
| `På svenska! 1 Studiebok` | Consulta de reglas gramaticales, conjugación y declinación A1/A2 |
| `Form i fokus A` | Singular / plural, definitud, pronombres y presente en etapa inicial |
| `Form i fokus B` | Plurales, orden de palabras, verbos, pronombres y estructuras algo más complejas |
| `Form i fokus C` | **Se reserva para futuros niveles** y no se introducen ejercicios avanzados en A1/A2 |

### Alcance de la revisión
Se han inspeccionado índices, reglas y ejercicios representativos de los materiales suministrados. Los PDF escaneados de `Form i fokus` y `På svenska! Lärobok` no contienen texto extraíble en todas sus páginas, por lo que **no se ha hecho una auditoría página por página de todo su contenido**. El Word sí permite revisar sus contenidos textuales. Las frases del banco son **originales** y no transcripciones de ejercicios comerciales.

## Cobertura aplicada

### A1 · 86 ejercicios
- Presente regular e irregular, pronombres sujeto.
- Preguntas con palabra interrogativa, preguntas de sí/no, orden V2 en oración principal, negación.
- Artículos `en/ett`, singular definido, plural indefinido y excepciones frecuentes.
- Adjetivos `en/ett/plural/definido`, concordancia predicativa.
- Auxiliares + infinitivo, futuro con `ska`, imperativo.
- Posesivos, preposiciones corrientes, `var/vart`, `hem/hemma`, horas y rutinas.

### A2 · 120 ejercicios
- Pretérito y perfecto con verbos regulares e irregulares.
- Singular y plural definidos, doble determinación, demostrativos.
- Concordancia adjetival con posesivos/demostrativos, comparativo y superlativo.
- Orden V2, subordinadas causales y temporales, negación en subordinadas (**BIFF**), relativo `som`.
- Pronombres objeto, reflexivos y posesivos reflexivos `sin/sitt/sina`.
- Indefinidos `någon/något/några`, negativos `ingen/inget/inga`, adverbios de lugar/dirección, preposiciones y conectores.
- Expresiones de tiempo, hábitos, comparación y reciprocidad.

## Experiencia de repaso
1. Elegir A1 o A2 mediante el selector actual de Sveko.
2. Abrir **Gramática · Huecos** desde inicio o Repasar.
3. Completar la frase. Hay una pista opcional, sin colorear la respuesta antes de tiempo.
4. Después de **Comprobar** se muestra la solución y su miniexplicación; los fallos pueden rectificarse con **Estoy en lo correcto**.
5. Cada ficha contestada se guarda al avanzar y se programa de forma independiente para el perfil Lis o Carla. Los aciertos se repiten al menos al día siguiente, los errores a partir de unos 20 minutos; ninguna ficha se repite obligatoriamente dentro de la sesión.
6. Si se cierra una sesión de diez frases antes de terminar, continúa desde la ficha pendiente.

## Protecciones
- Vocabulario y gramática tienen progresos separados: `records` y `activity` del vocabulario permanecen intactos.
- El nuevo estado se guarda en `grammarProgress` y `grammarSessions`, dentro del JSON del perfil, por lo que viaja con la sincronización de Supabase una vez conectada.
- Los perfiles y niveles son independientes, y las claves A1/A2 no se superponen.
- La comparación de progreso local/nube normaliza campos de gramática vacíos para no mostrar conflictos falsos con cuentas anteriores.
- La validación no ignora `å, ä, ö` y ofrece corrección manual cuando el usuario conoce la respuesta.
- B1, B2 y C1 **no están activados**; se seleccionarán más adelante.

## Próximas ampliaciones
Completar las reglas menos frecuentes, añadir bloques por tema opcionales y auditar con revisión humana las frases que presenten ambigüedades reales. Mantener el vocabulario Kelly y la lista de sustantivos sin cambios.
