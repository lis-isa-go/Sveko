# Sveko · Auditoría completa de género sustantivo A1/A2
Fecha: 2026-12-03

## Fuente y alcance
- Lista original: **Swedish Kelly**, Språkbanken / Universidad de Gotemburgo, distribuida en `codesue/kelly/sv.csv` (CC BY 4.0).
- Identificación por **ID de Kelly**; no por la palabra escrita ni por su traducción, para distinguir homógrafos.
- Se consideran género seguro las etiquetas `noun-en` y `noun-ett`. La categoría genérica `noun` no permite deducir género sin otro respaldo.
- A1 contiene 1.404 entradas, A2 contiene 1.404 entradas.

## Resultado
| Nivel | Género en | Género ett | Total aptas para En/ett | Sustantivos sin género identificado |
|---|---:|---:|---:|---:|
| A1 | 384 | 142 | 526 | 21 |
| A2 | 506 | 194 | 700 | 4 |
| TOTAL | 890 | 336 | 1.226 | 25 |

El diccionario A1 anterior tenía solo 31 lemas mapeados; se ha sustituido por `a1-articles.js`, con 526 etiquetas por ID. En A2 se han completado los campos `marker` de 100 registros clasificados previamente como `noun-en` o `noun-ett`, sin modificar ID, texto, traducciones ni registros de progreso.

## Reglas de color
- Modo En/ett individual o dentro de la sesión mixta.
- **Antes de responder:** ninguna señal cromática del género.
- **Después de responder (acierto o fallo):** `ett` activa la paleta naranja pastel; `en` conserva la apariencia verde.
- En la siguiente ficha, el tema se restablece y deja de ser naranja hasta responder.
- El color indica el género real de la palabra, no cuál fue el botón que seleccionó la persona.

## Sustantivos no clasificables automáticamente con esta fuente
**A1 (21):** nordost, syd, sydväst, sydöst, december, januari, november, oktober, februari, september, juni, maj, april, mars, internet, augusti, juli, styck, herr, kläder, skull.

**A2 (4):** fokus, vänster, väst, data.

No se incluyen en el test de género hasta comprobar sus usos y artículo por acepción. Especialmente, varios suelen emplearse sin artículo singular en usos frecuentes (meses, orientaciones, plurales, expresiones fijas), por lo que forzar en/ett sería un ejercicio engañoso. No se eliminan del vocabulario ni de los demás modos.

## Validación automatizada
- 22.784 aserciones exitosas en perfiles Lis/Carla y niveles A1/A2.
- Para cada sustantivo clasificado se comprueba su género, elegibilidad en el repaso mixto, ausencia del naranja antes de contestar, representación de la ficha y naranja solo para `ett` después de contestar.
- Se comprobaron también todas las entradas no clasificadas, para impedir que verbos, pronombres y otras categorías aparezcan erróneamente en En/ett.
- Pruebas sobre código de la web; no sustituyen la comprobación visual en el iPad o la red real de Supabase.

## Archivos
- `a1-articles.js`: etiqueta segura A1 + inventario de excepciones.
- `a2.js`: artículo definido por marcador y por categoría.
- `index.html`: selección de sustantivos y clase CSS naranja después de la respuesta.
- `sw.js`: nueva versión de caché para que las tabletas carguen las mejoras.
