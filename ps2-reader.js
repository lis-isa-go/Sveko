/* På svenska! 2 companion: opens the user's PDF locally, never uploads it.
   Index is bibliographic metadata from the supplied edition (2017). */
const PS2_INDEX=[
 ['Språk',[[8,'Hur lär du dig ett nytt språk?'],[10,'Farmor och engelska språket'],[12,'Lär dig ett nytt språk!'],[14,'Lite om svenska språket'],[15,'Daniels dilemma']]],
 ['Familj',[[16,'Ingen gör någonting'],[17,'Dagens fråga: Stress'],[18,'Bröllopsbesvär'],[20,'Familjeliv'],[22,'Vad är en familj?'],[23,'Två ungdomar / Åsas dilemma']]],
 ['Historia',[[24,'Vikingarna'],[25,'Runor – nordbornas skrivtecken'],[26,'En vecka som viking'],[28,'Lite om nordisk mytologi'],[30,'Daniels farfars farfars far'],[32,'Daniels farfar'],[33,'En dag i familjen Lindströms liv'],[34,'Åsas släktträd']]],
 ['Geografi',[[35,'Några turistmål'],[38,'Jag tror att vi känner varandra'],[39,'En äventyrlig resa'],[40,'Snö, is och kyla'],[42,'Den röda stugan med vita knutar'],[43,'Drömhuset']]],
 ['Motgångar och svårigheter',[[44,'Det är farligt att vara polis!'],[45,'Vad hände sedan?'],[46,'Semester med förhinder'],[48,'Två årstider'],[49,'Tro inte på allt du hör!'],[50,'Daniel minns']]],
 ['Mode och livsstil',[[51,'Modernt eller tidlöst?'],[52,'Bärnsten'],[53,'Om mode'],[54,'Om utseende'],[55,'Vad ska jag ta på mig?'],[56,'Åsa minns']]],
 ['Tekniska framsteg',[[57,'Hallå, var är du?'],[58,'Daniels nya dator'],[60,'Nödvändiga prylar?'],[61,'Vad lägger vi våra pengar på?'],[62,'Alfred Nobel'],[64,'Den viktigaste uppfinningen'],[65,'Köpsugen']]],
 ['Fritid och framgångar',[[66,'Om jag vann en miljon'],[68,'Dagens fråga: Kärlek'],[69,'Att välja yrke'],[71,'Utbildning, yrke och lön'],[72,'Skratt – rena hälsokuren'],[73,'Vad gör dig lycklig?'],[74,'Att skaffa husdjur']]],
 ['Mat och dryck',[[75,'Två bullar med traditioner'],[76,'Två svenska favoriter'],[78,'Från brännvinsbord till smörgåsbord'],[80,'Vem har rätt?'],[81,'Dagens fråga: Dryck'],[82,'Mästerkocken']]],
 ['Miljö',[[83,'Hur ska man få plats?'],[84,'Massturismen – hot mot miljön'],[85,'Export och import till och från Sverige'],[86,'Dagens fråga: Resvanor'],[88,'Vad gör du för klimatet?'],[89,'Att längta bort']]],
 ['Appendix',[[90,'Miniporträtt'],[108,'Texter till hörövningarna']]]
];
const PS2_SECTIONS=PS2_INDEX.flatMap(([chapter,items],i)=>items.map(([start,title])=>({chapter,i,start,title})));
const PS2_PRACTICE=[
 ['Explica qué métodos de aprendizaje funcionan y por qué.','Jag läser svenska varje dag ___ jag vill bo i Sverige.',['eftersom','trots','utan'],0,'eftersom introduce una causa.'],
 ['Resume un problema familiar y una posible solución.','Jag känner ingen ___ bor här.',['som','vem','vad'],0,'som introduce una oración de relativo.'],
 ['Resume dos hechos históricos y sitúalos en el tiempo.','Vet du ___ som skrev brevet?',['vem','vilken','var'],0,'vem som se usa en esta pregunta indirecta.'],
 ['Describe un lugar y compáralo con otro.','Vi bor i ett ___ hus.',['röd','rött','röda'],1,'Con ett, röd pasa a rött.'],
 ['Explica qué ocurrió y cómo se resolvió el problema.','Dörren är ___.',['stängd','stängt','stängda'],0,'Dörren es en-ord: stängd.'],
 ['Describe una prenda y explica cuándo la utilizarías.','Boken ___ i Sverige.',['trycker','trycks','trycka'],1,'trycks es la pasiva en -s.'],
 ['Explica qué invento te parece útil y por qué.','Många datorer ___ varje år.',['säljs','säljer','sålde'],0,'säljs expresa una acción pasiva.'],
 ['Explica qué cambiarías en tu vida si pudieras.','Om jag hade tid ___ jag resa mer.',['ska','skulle','har'],1,'skulle expresa la consecuencia hipotética.'],
 ['Describe una tradición y explica cómo se prepara un plato.','Vi äter middag ___ kvällen.',['på','till','från'],0,'på kvällen indica la parte del día.'],
 ['Resume un problema medioambiental y propone una solución.','Vi måste ___ mängden avfall.',['minskar','minska','minskat'],1,'Tras måste se usa el infinitivo sin att.']
];
const PS2_KEY='ps2-reading-v1';
let ps2Owner='',ps2PDF=null,ps2URL='',ps2Epoch=0,ps2Pages=new Map(),ps2Busy=false,ps2Error='',ps2Translations=new Map();
function ps2Account(){return (typeof authUser!=='undefined'&&authUser?.id||'')+':'+(typeof activeProfile!=='undefined'?activeProfile:'')}
function ps2Release(){ps2Epoch++;if(ps2PDF){void ps2PDF.destroy().catch(()=>{});ps2PDF=null}if(ps2URL)URL.revokeObjectURL(ps2URL);ps2URL='';ps2Pages=new Map();ps2Translations=new Map();ps2Busy=false;ps2Error=''}
function ps2Scope(){const owner=ps2Account();if(owner!==ps2Owner){ps2Release();ps2Owner=owner}}
function ps2State(){const s=db.settings[PS2_KEY];return s&&typeof s==='object'?{page:Math.max(8,Math.min(114,Number(s.page)||8)),read:Array.isArray(s.read)?s.read:[],answers:s.answers||{},font:Math.max(17,Math.min(31,Number(s.font)||21))}:{page:8,read:[],answers:{},font:21}}
function ps2Section(n){return PS2_SECTIONS.filter(s=>s.start<=n).at(-1)||PS2_SECTIONS[0]}
function ps2Update(s){db.settings[PS2_KEY]=s;bkSave()}
function ps2Tile(){const s=ps2State();return '<button class="bstile bbook" data-bk="ps2-open"><span>Folkuniversitetet<i>→</i></span><strong>B1 · På svenska! 2</strong><span>'+s.read.filter(n=>n>=8&&n<=89).length+' / 82 páginas leídas</span></button>'}
function ps2CleanText(items){
 const lines=[];let line='',previous=null;
 for(const t of items){
  if(typeof t.str!=='string')continue;
  const x=t.transform?.[4],y=t.transform?.[5];
  if(line&&previous&&Number.isFinite(y)&&Math.abs(y-previous.y)>3){lines.push(line);line=''}
  if(line&&t.str&&!/^\s|^[,.;:!?)]/.test(t.str)&&!/[\s(-]$/.test(line))line+=' ';
  line+=t.str;previous={x,y};
  if(t.hasEOL&&line.trim()){lines.push(line);line='';previous=null}
 }
 if(line.trim())lines.push(line);
 return lines.map(s=>s.replace(/\u00ad/g,'').trim()).filter(s=>s&&!/^PÅ SVENSKA!\s*2(?:\s*\d+)?$/i.test(s)&&!/^Telegram\s*:/i.test(s));
}
async function ps2OpenFile(file){
 ps2Scope();if(!file)return;ps2Release();const epoch=ps2Epoch;ps2Busy=true;render();
 try{
  if(file.size>100*1024*1024)throw Error('El PDF pesa más de 100 MB.');
  const mod=await import('./vendor/pdfjs/pdf.min.mjs');
  mod.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdfjs/pdf.worker.min.mjs',location.href).href;
  const pdf=await mod.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useWasm:false,disableFontFace:true,enableXfa:false}).promise;
  if(epoch!==ps2Epoch){await pdf.destroy();return}
  if(pdf.numPages!==136){await pdf.destroy();throw Error('Selecciona el Lärobok de På svenska! 2 de 136 páginas (edición 2017).')}
  const p=await pdf.getPage(1),title=(await p.getTextContent()).items.map(x=>x.str||'').join(' ');
  if(epoch!==ps2Epoch){await pdf.destroy();return}
  if(!/svenska/i.test(title)||!/lärobok/i.test(title)||!/\bB1\b/i.test(title)){await pdf.destroy();throw Error('No parece el Lärobok de På svenska! 2.')}
  ps2PDF=pdf;ps2URL=URL.createObjectURL(file);
 }catch(e){if(epoch===ps2Epoch)ps2Error=e.message||'No se pudo abrir el PDF.'}
 finally{if(epoch===ps2Epoch){ps2Busy=false;if(page==='books'&&bookScreen==='ps2')render()}}
}
function ps2GetPage(n){
 if(!ps2PDF)return null;
 if(!ps2Pages.has(n)){
  const epoch=ps2Epoch,pdf=ps2PDF;ps2Pages.set(n,null);
  Promise.resolve().then(async()=>{try{const p=await pdf.getPage(n);const lines=ps2CleanText((await p.getTextContent()).items);if(epoch===ps2Epoch)ps2Pages.set(n,lines)}catch{if(epoch===ps2Epoch)ps2Pages.set(n,false)}
   if(epoch===ps2Epoch&&page==='books'&&bookScreen==='ps2'&&ps2State().page===n)render()});
 }
 return ps2Pages.get(n)
}
async function ps2Translate(){
 const n=ps2State().page,lines=ps2Pages.get(n),epoch=ps2Epoch;
 if(!Array.isArray(lines)||!lines.length)return;
 if(!globalThis.Translator){toast('Este navegador no dispone de traducción local. Pulsa una palabra para consultar el diccionario.');return}
 try{
  const opts={sourceLanguage:'sv',targetLanguage:'es'};
  if(await Translator.availability(opts)==='unavailable'){toast('El navegador no admite la traducción local sueco–español.');return}
  const el=document.getElementById('ps2-translate-status');if(el)el.textContent='Preparando el traductor local…';
  const translator=await Translator.create(opts);
  try{const translated=await translator.translate(lines.join('\n'));if(epoch===ps2Epoch){ps2Translations.set(n,translated);if(page==='books'&&bookScreen==='ps2')render()}}finally{translator.destroy()}
 }catch(e){toast('No se pudo traducir localmente. Usa el diccionario pulsando las palabras.')}
}
function ps2View(){
 ps2Scope();const st=ps2State(),n=st.page,sec=ps2Section(n),lines=ps2GetPage(n),practice=PS2_PRACTICE[sec.i];
 const done=st.read.includes(n);
 const index=PS2_INDEX.map(([chapter,items],i)=>'<optgroup label="'+bkE((i<10?i+1+' · ':'')+chapter)+'">'+items.map(([p,t])=>'<option value="'+p+'" '+(sec.start===p?'selected':'')+'>'+p+' · '+bkE(t)+'</option>').join('')+'</optgroup>').join('');
 const text=ps2PDF?(lines===null?'<p role="status">Abriendo página…</p>':lines===false?'<p>No se pudo extraer el texto. Abre la página original.</p>':!lines?.length?'<p>No hay texto seleccionable en esta página. Abre la página original.</p>':'<article lang="sv" style="font-size:'+st.font+'px">'+lines.map(readingParagraphMarkup).join('')+'</article>'):'<p class="muted">Selecciona tu PDF original del Lärobok. Se abre aquí, sin subirlo a Sveko ni a Supabase. El progreso sí se sincroniza con tu cuenta.</p>';
 const audio=sec.i<10?'<a class="btn btn-sm btn-soft" href="https://pasvenska123.se/pa-svenska-2/ljud/avsnitt-'+(sec.i+1)+'/" target="_blank" rel="noopener">♫ Audio oficial · capítulo '+(sec.i+1)+'</a>':'<a class="btn btn-sm btn-soft" href="https://pasvenska123.se/pa-svenska-2/ljud/" target="_blank" rel="noopener">♫ Audios oficiales</a>';
 return topbar()+'<style>.ps2-reader{max-width:814px;margin:12px auto;padding:clamp(16px,5vw,48px)}.ps2-reader .ps2-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.ps2-reader select{width:100%;padding:12px;border:1px solid #d5e6db;border-radius:12px;background:var(--card,#fff);color:inherit;font:inherit}.ps2-reader article{font:21px/1.76 Georgia,serif;overflow-wrap:anywhere;max-width:61ch;margin:26px auto}.ps2-reader article p{margin:0 0 .65em}.ps2-reader [data-dn]{cursor:pointer}.ps2-reader [data-dn]:hover{background:#e2f1e8;color:#184c40}.ps2-reader .reading-dialogue b{color:#30816e;margin-right:8px}.ps2-reader details{margin:16px 0}.ps2-reader summary{cursor:pointer;font-weight:700}.ps2-reader .ps2-progress{height:5px;border-radius:4px;background:#e8efeb;margin:16px 0}.ps2-reader .ps2-progress div{height:100%;background:#32836f;border-radius:4px}.ps2-reader textarea{width:100%;font:inherit;padding:12px;border:1px solid #dae6df;border-radius:12px}</style><section class="card dn ps2-reader"><div class="ps2-row">'+bkBtn('levels','‹ Libros')+'<span style="margin-left:auto">B1 · På svenska! 2</span></div><details><summary>Índice</summary><select id="ps2-index" aria-label="Elegir lectura">'+index+'</select></details><div class="ps2-progress"><div style="width:'+Math.min(100,st.read.filter(p=>p>=8&&p<=89).length/82*100)+'%"></div></div><h1 lang="sv">'+bkE(sec.title)+'</h1><p class="muted">Página '+n+' · '+bkE(sec.chapter)+'</p><div class="ps2-row">'+audio+'<label class="btn btn-sm btn-soft" style="cursor:pointer">'+(ps2PDF?'Cambiar PDF':'Abrir PDF privado')+'<input id="ps2-file" type="file" accept="application/pdf,.pdf" hidden></label>'+(ps2PDF?'<a class="btn btn-sm btn-plain" href="'+bkE(ps2URL)+'#page='+n+'" target="_blank" rel="noopener">Página original ↗</a>'+bkBtn('ps2-close','Cerrar PDF'):'')+bkBtn('ps2-smaller','A−')+bkBtn('ps2-larger','A+')+'</div>'+(ps2Busy?'<p role="status">Abriendo PDF…</p>':'')+(ps2Error?'<p role="alert">'+bkE(ps2Error)+'</p>':'')+text+(Array.isArray(lines)&&lines.length?'<details><summary>Traducción al español</summary>'+(ps2Translations.has(n)?'<p style="white-space:pre-wrap">'+bkE(ps2Translations.get(n))+'</p><small>Traducción automática local, no revisada.</small>':bkBtn('ps2-translate','Traducir en este navegador')+'<p class="muted small" id="ps2-translate-status">Solo si el dispositivo admite traducción local. Las palabras se pueden consultar pulsándolas en el texto.</p>')+'</details>':'')+(practice?'<details><summary>Practicar comprensión y gramática</summary><p>'+bkE(practice[0])+'</p><p lang="sv"><b>'+bkE(practice[1])+'</b></p>'+practice[2].map((opt,i)=>bkBtn('ps2-answer-'+i,bkE(opt),st.answers[sec.i]===i?'btn-primary':'btn-soft')).join(' ')+(Number.isInteger(st.answers[sec.i])?'<p role="status">'+(st.answers[sec.i]===practice[3]?'✓ Correcto. ':'Inténtalo de nuevo. ')+bkE(practice[4])+'</p>':'')+'</details>':'')+'<div class="ps2-row">'+(n>8?bkBtn('ps2-prev','← Anterior'):'')+bkBtn('ps2-mark',done?'✓ Leído':'Marcar como leído',done?'btn-soft':'btn-primary')+(n<114?bkBtn('ps2-next','Siguiente →'):'')+'</div></section>'
}
function ps2Action(action){
 if(action==='ps2-open'){ps2Scope();bookScreen='ps2';render();window.scrollTo(0,0);return true}
 if(bookScreen!=='ps2'||!action?.startsWith('ps2-'))return false;
 const s=ps2State(),sec=ps2Section(s.page);
 if(action==='ps2-close'){ps2Release();render();return true}
 if(action==='ps2-translate'){void ps2Translate();return true}
 if(action==='ps2-prev'||action==='ps2-next')s.page=Math.max(8,Math.min(114,s.page+(action==='ps2-next'?1:-1)));
 else if(action==='ps2-mark'){if(s.read.includes(s.page))s.read=s.read.filter(n=>n!==s.page);else s.read=[...s.read,s.page];if(typeof markLearningDay==='function')markLearningDay()}
 else if(action==='ps2-smaller'||action==='ps2-larger')s.font=Math.max(17,Math.min(31,s.font+(action==='ps2-larger'?2:-2)));
 else if(/^ps2-answer-[0-2]$/.test(action)){s.answers={...s.answers,[sec.i]:Number(action.at(-1))};if(typeof markLearningDay==='function')markLearningDay()}
 else return false;
 ps2Update(s);if(action==='ps2-prev'||action==='ps2-next')window.scrollTo(0,0);return true
}
document.addEventListener('change',ev=>{
 if(page!=='books'||bookScreen!=='ps2')return;
 if(ev.target.id==='ps2-file'){const file=ev.target.files?.[0];void ps2OpenFile(file)}
 if(ev.target.id==='ps2-index'){const s=ps2State(),n=Number(ev.target.value);if(PS2_SECTIONS.some(x=>x.start===n)){s.page=n;ps2Update(s);window.scrollTo(0,0)}}
});
