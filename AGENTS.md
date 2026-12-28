# Sveko: instrucciones de mantenimiento

En **todas** las actualizaciones, incluso si afectan solo a diseño, gramática o lecturas:

1. Sigue [docs/PROTOCOLO-VOCABULARIO.md](docs/PROTOCOLO-VOCABULARIO.md).
2. Consulta las peticiones pendientes de ambos perfiles en Supabase y los resultados de las tareas privadas (no publiques nombres, contextos ni progreso). Revisa las palabras nuevas guardadas en Libros y los candidatos de `vocab-open-source-candidates.json`.
3. Integra fichas completas con ejemplos propios y traducción, sin duplicar lemas/categoría ni alterar IDs. No marques como verificado algo que no hayas consultado. Respeta las condiciones de svenska.se; no extraer su contenido. Usa fuentes abiertas con licencia para el contraste automatizado.
4. Si queda algo ambiguo o no disponible, conservarlo en la cola y comunicarlo. Nunca sustituir a2.js por la salida automática del generador. No modificar `sveko_progress`.
5. Ejecuta `python scripts/review_vocabulary.py` y revisa el resultado; comprueba el workflow, la publicación y las ejecuciones en Supabase. Si falla una fuente, indicar que no se pudo consultar. El workflow automático no exime de la revisión editorial.

## Control de costes (Sveko y Englo)
Antes y después de cada actualización, comprobar el plan gratuito y los consumos reales de ambos proyectos Supabase, el tamaño del árbol publicado y artefactos activos de Sveko en GitHub y el archivo de versión de Englo en ChatGPT Sites. Consultar tráfico, caché y facturación cuando exista acceso autorizado; distinguir los datos no disponibles de cero. Avisar al 70% y priorizar optimización al 90%. No contratar, ampliar planes, introducir APIs de pago ni borrar progreso. Comparar mediciones fechadas antes de predecir saturación. El control semanal de ChatGPT es adicional al de cada actualización, no un bloqueo de facturación.
