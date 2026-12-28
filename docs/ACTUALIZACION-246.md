# v246 — 28 de diciembre de 2026

## Morfología y referencias

Se contrastaron las 439 fichas anteriormente no verificadas y las 3 parciales con SALDOs morfologi (Språkbanken, 2017, DOI [10.23695/agcm-ny22](https://doi.org/10.23695/agcm-ny22), CC BY 4.0). XML oficial, SHA-256 y lemgram por ficha constan en `vocab-morphology-editorial-audit.json`. Descarga y análisis local de 128.036 entradas (254.107.385 bytes); no se publica el XML. Reproducción del extracto: `python scripts/inspect_saldo.py /ruta/saldom.xml /tmp/saldo-extract.json`. Se coteja un paradigma por sentido, sin mezclar homónimos; se registran casos derivados y referencias adicionales consultadas. No se afirma haber consultado svenska.se cuando no se ha hecho. El acceso desde la ficha sigue siendo una referencia de consulta, no evidencia automática.

De las 442 pendientes de contraste: 314 con las cuatro formas verificadas, 83 con las formas aplicables verificadas, 45 parciales (variantes, diferencias de uso o fuentes insuficientes); ninguna sin algún contraste. Las rayas expresan una restricción pedagógica o ausencia en el paradigma seleccionado, no ausencia universal. En las 469 fichas originales: 340 completas, 83 completas aplicables, 45 parciales y una (öl) con contraste anterior UniMorph y discrepancia de género en SALDO. 18 correcciones de formas, detalladas en el informe. No se modifica la identidad de las fichas. Una tabla de cuatro casillas no implica verificación externa.

## Lecturas

Se procesó localmente el corpus privado A1/A2 (125 secciones, 1.554 párrafos, 32.461 tokens); no se publican textos, PDF ni frases extraídas del corpus privado. Reglas de contexto ampliadas y pruebas de regresión sintéticas (84 casos positivos, 6 controles negativos y comprobación de renderizado y selección). En el índice anterior: 312 → 169 ocurrencias sin regla específica; 143 dejaron de aparecer como ambiguas según esta métrica. Con el índice ampliado y fichas nuevas: 172 pendientes, 774 asignaciones contextuales y 302 coincidencias de expresiones. Es una auditoría automatizada de candidatos distintos por lema, no una validación lingüística manual exhaustiva ni una medición de precisión. Se conservan las alternativas ante la duda.

## Solicitudes y capacidad

Consultada la cola privada, 2 términos distintos pendientes, incorporados como fichas propias con IDs nuevos, sin publicar identidad, progreso o contexto personal. Se registra contraste exacto de lösenord y parcial de möbelaffär (cabeza affär y singular documentado). La publicación del índice habilita reconciliación de solicitudes explícitamente aprobadas sin eliminar registros ni modificar progreso o rachas. Se mantiene la revisión de Supabase a los 15 minutos y la auditoría con cada push a main, incluida la prueba de consistencia del informe de fuentes. No se ejecutan descargas de 254 MB en CI.

Medición previa por SQL: Sveko DB 18.781.875 B (18,78 MB) y Storage 3.127.838 B (3,13 MB); Englo DB 11.810.483 B (11,81 MB), Storage 0 B. Medición previa GitHub: árbol 2.612.908 B, 11 artefactos 6.891.769 B, último Pages 643.479 B. Las cuotas son independientes por producto y las medidas son instantáneas, no pronósticos. No se accede a facturación, no se contratan servicios. No se alteran datos de progreso ni se suben PDFs.
