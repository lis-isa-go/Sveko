# Protocolo de capacidad y coste cero
Aplicable a Sveko y Englo. Revisar antes y después de cada cambio, incluso de diseño. Mantener el plan gratuito.
- Supabase: medir `pg_database_size(current_database())`, archivos con `sum(metadata->>'size')` de `storage.objects`; confirmar plan y uso de egress en el panel autorizado. Los bytes SQL no equivalen necesariamente a las métricas de facturación.
- GitHub (Sveko): sumar tamaños de los blobs del árbol main y medir artefactos activos con la API. Distinguir repositorio/historial, árbol publicado, archivo comprimido y tráfico. Confirmar caché y presupuesto en panel autorizado. 
- Englo: sitio alojado en ChatGPT Sites, no aplicar directamente los límites de GitHub Pages; medir archivo de versión y comprobar otros límites en su plataforma.
- 70% aviso preventivo, 90% urgente. Registro fechado y predicción solo con series comparables (si no hay tendencia, no inventar fecha). Los límites pueden cambiar; comprobar fuentes oficiales.
- Prohibido contratar servicios de pago o borrar datos de aprendizaje. No asumir un presupuesto cero configurado si no se ha verificado. 
- Control adicional semanal mediante una tarea de ChatGPT para las métricas accesibles por conectores. No sustituye a alertas nativas de facturación.
