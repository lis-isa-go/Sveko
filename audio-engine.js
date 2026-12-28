/* Sveko · Motor de voz sueca para navegador.
   Se usa Web Speech API; no hay claves privadas, cuota externa ni cuentas de terceros.
   Preferencias locales por dispositivo: voces distintas en Chrome, Edge, iOS y Android.
   El motor evita voces de otros idiomas cuando existe alguna voz sv.
*/
const SVEKO_AUDIO_KEY='sveko_voice_device_v1';
let svekoAudioPrefs={voice:'auto',pace:'normal'};
try{
 const raw=JSON.parse(localStorage.getItem(SVEKO_AUDIO_KEY)||'{}');
 if(raw&&typeof raw==='object'){
  if(typeof raw.voice==='string'&&raw.voice.length<300)svekoAudioPrefs.voice=raw.voice;
  if(['slow','normal','fast'].includes(raw.pace))svekoAudioPrefs.pace=raw.pace;
 }
}catch(e){}
let svekoAudioVoices=[],svekoAudioWarned=false;
function audioAvailable(){return !!(window.speechSynthesis&&typeof window.SpeechSynthesisUtterance==='function')}
function audioVoiceKey(v){return (v.voiceURI||v.name)+'::'+String(v.lang||'')}
function audioIsSwedish(v){return /^sv(?:-|$)/i.test(String(v?.lang||'').replace('_','-'))}
function audioScore(v){
 const name=String(v.name||''),lang=String(v.lang||'').replace('_','-').toLowerCase();
 return (lang==='sv-se'?40:0)+
  (/natural|neural|premium|enhanced/i.test(name)?70:0)+
  (/online/i.test(name)?12:0)+
  (/google/i.test(name)?9:0)+
  (/microsoft/i.test(name)?7:0)+
  (v.localService===false?3:0);
}
function audioGetVoices(){
 if(!audioAvailable())return [];
 try{svekoAudioVoices=window.speechSynthesis.getVoices()||[]}
 catch(e){svekoAudioVoices=[]}
 return svekoAudioVoices.filter(audioIsSwedish).sort((a,b)=>audioScore(b)-audioScore(a)||a.name.localeCompare(b.name));
}
function audioChooseVoice(){
 const choices=audioGetVoices();
 return (svekoAudioPrefs.voice!=='auto'&&choices.find(v=>audioVoiceKey(v)===svekoAudioPrefs.voice))||
  choices[0]||null;
}
function audioVoiceOptions(){
 if(!audioAvailable())return '<option value="auto">No compatible con este navegador</option>';
 const vs=audioGetVoices();
 if(!vs.length)return '<option value="auto">Automático · voz sueca del navegador</option>';
 return '<option value="auto"'+(svekoAudioPrefs.voice==='auto'?' selected':'')+'>Automática · mejor voz disponible</option>'+
  vs.map(v=>'<option value="'+escapeHTML(audioVoiceKey(v))+'"'+
  (svekoAudioPrefs.voice===audioVoiceKey(v)?' selected':'')+'>'+
  escapeHTML(v.name)+' ('+escapeHTML(v.lang)+')'+
  (/natural|neural/i.test(v.name)?' · natural':'')+
  '</option>').join('');
}
function audioSettingsHtml(){
 const available=audioAvailable(),voices=audioGetVoices(),chosen=audioChooseVoice();
 const summary=!available?'Este navegador no permite reproducir voz.':
  voices.length?'Voces suecas encontradas: '+voices.length+'. Voz actual: '+(chosen?.name||'automática')+'.':
  'No se ha detectado todavía una voz sueca. Comprueba las voces del dispositivo o vuelve a abrir Ajustes.';
 return '<div class="card audio-settings-card"><h2>🎧 Voz y pronunciación</h2>'+
  '<p class="muted small">Elige una voz sueca para escuchar las palabras y frases con más naturalidad.</p>'+
  '<div class="setting-row"><div><strong>Voz sueca</strong><p>Elige entre las voces disponibles en este dispositivo.</p></div>'+
  '<select class="field audio-select" id="svekoVoice" aria-label="Voz sueca"'+(available?'':' disabled')+'>'+audioVoiceOptions()+'</select></div>'+
  '<div class="setting-row"><div><strong>Velocidad</strong><p>«Normal» mantiene el ritmo natural; «Despacio» permite escuchar sonidos difíciles.</p></div>'+
  '<select class="field audio-select" id="svekoPace" aria-label="Velocidad del audio"'+(available?'':' disabled')+'>'+
  [['slow','Despacio · 0,85×'],['normal','Natural · 1×'],['fast','Ágil · 1,1×']].map(([value,label])=>
   '<option value="'+value+'"'+(svekoAudioPrefs.pace===value?' selected':'')+'>'+label+'</option>').join('')+'</select></div>'+
  '<div class="audio-settings-footer"><button class="btn btn-soft" type="button" data-action="audio-preview"'+(available?'':' disabled')+'>♫ Probar voz</button>'+
  '<p class="muted tiny" id="svekoVoiceStatus" role="status">'+escapeHTML(summary)+'</p></div>'+
  '<p class="muted tiny">Las voces dependen de Chrome, Edge, Safari y del sistema operativo. La calidad y el volumen máximo dependen del dispositivo. Esta opción no necesita suscripción ni comparte tus avances.</p></div>';
}
function audioRefreshSettings(){
 const selector=document.getElementById('svekoVoice'),status=document.getElementById('svekoVoiceStatus');
 if(selector){selector.innerHTML=audioVoiceOptions();selector.value=svekoAudioPrefs.voice;
  if(selector.selectedIndex<0)selector.value='auto'}
 if(status){const choices=audioGetVoices(),chosen=audioChooseVoice();
  status.textContent=choices.length?
   'Voces suecas encontradas: '+choices.length+'. Voz actual: '+(chosen?.name||'automática')+'.':
   'Todavía no hay voces suecas detectadas. Si no se oyen bien, prueba Edge o instala una voz sueca.'}
}
function audioSetVoice(value){
 svekoAudioPrefs.voice=value==='auto'||audioGetVoices().some(v=>audioVoiceKey(v)===value)?value:'auto';
 audioStorePrefs();audioRefreshSettings();
}
function audioSetPace(value){
 svekoAudioPrefs.pace=['slow','normal','fast'].includes(value)?value:'normal';
 audioStorePrefs();
}
function audioStorePrefs(){
 try{localStorage.setItem(SVEKO_AUDIO_KEY,JSON.stringify(svekoAudioPrefs))}catch(e){}
}
function audioSpeak(text,options={}){
 const phrase=String(text||'').trim();
 if(!phrase)return false;
 if(!audioAvailable()){toast('Este navegador no admite lectura en voz alta.');return false}
 const synth=window.speechSynthesis,voice=audioChooseVoice();
 try{
  // Mantener la velocidad cerca de la natural evita artefactos en voces de sistema.
  const utter=new window.SpeechSynthesisUtterance(phrase);
  utter.lang='sv-SE';if(voice)utter.voice=voice;
  utter.rate=options.slow?0.85:({slow:0.85,normal:1,fast:1.10}[svekoAudioPrefs.pace]||1);
  utter.pitch=1;utter.volume=1;
  utter.onerror=e=>{
   if(['canceled','interrupted'].includes(e.error))return;
   toast('No se pudo reproducir esta voz. Prueba otra en Ajustes o comprueba el sonido del dispositivo.');
  };
  if(synth.paused)synth.resume();
  synth.cancel();
  synth.speak(utter);
  if(typeof markLearningDay==='function'&&typeof page!=='undefined'&&page!=='settings')markLearningDay();
  if(!voice&&!svekoAudioWarned&&audioGetVoices().length===0){
   const all=synth.getVoices();
   if(all.length){svekoAudioWarned=true;toast('No hay voz sueca instalada. La pronunciación puede sonar artificial. Mira Ajustes → Voz.')}
  }
  return true;
 }catch(e){toast('No se ha podido reproducir el audio. Comprueba los permisos y las voces del dispositivo.');return false}
}
function audioPreview(){return audioSpeak('Hej! Jag heter Sveko. Vad roligt att du vill lära dig svenska!')}
function audioListenSentence(text){return audioSpeak(text)}
if(audioAvailable()){
 // Chrome puede cargar las voces después de mostrar la página; Safari puede
 // proporcionar una lista distinta tras una interacción de la persona usuaria.
 try{
  window.speechSynthesis.addEventListener('voiceschanged',audioRefreshSettings);
  audioGetVoices();
 }catch(e){}
}
