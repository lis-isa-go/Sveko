# Sveko · Mejoras de pronunciación sueca
Actualización: 3 de diciembre de 2026.

## Qué se ha cambiado
- Antes: `SpeechSynthesisUtterance` usaba la voz predeterminada del navegador con velocidad 0,82 para palabras y 0,76 para frases.
- Ahora: el motor `audio-engine.js` consulta `speechSynthesis.getVoices()`, filtra por idioma **sv / sv-SE** y prioriza las voces que el navegador describe como **natural**, **neural**, **premium** o **enhanced**. Si no existen, elige otra voz sueca.
- En **Ajustes → Voz y pronunciación** hay selector y botón de prueba, y velocidades **0,85×, 1× y 1,1×**. Por defecto, 1×.
- La voz elegida y la velocidad se recuerdan **solo en ese navegador/dispositivo**, porque la voz que hay en un PC con Windows no necesariamente existe en el iPad o móvil.
- `voiceschanged` vuelve a cargar la lista cuando el navegador la descubre después de abrir la aplicación.
- Los audios existentes de palabras y frases usan el mismo motor. En **Gramática · Huecos**, **Ordenar** y **Combinado** se añadió un botón **Escuchar frase** tras resolver la tarjeta para evitar que el sonido revele el hueco.
- Toda la síntesis usa `sv-SE`, `volume=1`, `pitch=1` y la velocidad configurada. La calidad y volumen físico dependen del navegador y del sistema operativo; no se puede amplificar por encima del máximo de la API.
- No se envían palabras, progresos, correo ni datos de pago a una API nueva desde Sveko. Las voces de la plataforma pueden requerir Internet si el proveedor de esa voz lo necesita.
- Ningún perfil cambia sus registros de repetición espaciada por escuchar un audio.
- Si falta una voz sueca, se muestra una advertencia y el navegador puede intentar sintetizar con `lang='sv-SE'`; no se garantiza pronunciación nativa.
- En Edge pueden existir voces neuronales si el navegador las expone a Web Speech API; en otros navegadores se emplean las voces suecas que realmente aparezcan en `getVoices()`.

## Cómo probarlo
1. Abrir Sveko y elegir Lis o Carla.
2. Ir a **Ajustes → Voz y pronunciación**.
3. Dejar **Automática · mejor voz disponible** y velocidad **Natural · 1×**.
4. Pulsar **Probar voz**; escuchar si suena natural.
5. Si hay varias, seleccionarlas y compararlas con el mismo ejemplo.
6. Si no hay voces suecas, probar Edge en Windows o habilitar/instalar sueco en las voces del sistema.
7. Abrir una tarjeta en A1/A2 y probar **Escuchar** o **Pronunciación**.
8. En iPad/iPhone, abrir Ajustes y elegir una voz disponible allí: no reutiliza la selección del PC.

## Limitaciones verificables
La comprobación automatizada prueba selección de voces, idioma, velocidad, guardado local, recuperación ante cambios en la lista, las cuatro combinaciones Lis/Carla × A1/A2 y la aparición de botones tras responder. No puede evaluar en persona el timbre real de iOS, Android, Chrome o Edge ni asegurar que una voz del sistema sea gratuita/permanente.
