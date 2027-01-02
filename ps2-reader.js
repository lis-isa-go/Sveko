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
const PS2_AUDIO={"8":[1,"https://media.pasvenska123.se/2017/03/01-Hur-lar-du-dig-ett-nytt-s-8.mp3"],"10":[2,"https://media.pasvenska123.se/2017/03/02-Farmor-och-engelska-s-10.mp3"],"12":[3,"https://media.pasvenska123.se/2017/03/03-Lar-dig-ett-nytt-sprak-s-12.mp3"],"14":[4,"https://media.pasvenska123.se/2017/03/04-Horovning-lite-om-sven-s-14.mp3"],"16":[5,"https://media.pasvenska123.se/2017/03/05-Ingen-gor-nagonting-s-16.mp3"],"17":[6,"https://media.pasvenska123.se/2017/03/06-Dagens-fraga-stress-s-17.mp3"],"18":[7,"https://media.pasvenska123.se/2017/03/07-Brollopsbesvar-s-18.mp3"],"20":[8,"https://media.pasvenska123.se/2017/03/08-Familjeliv-s-20.mp3"],"22":[9,"https://media.pasvenska123.se/2017/03/09-Horovning-vad-ar-en-fam-s-22.mp3"],"24":[10,"https://media.pasvenska123.se/2017/03/10-Vikingarna-s-24.mp3"],"28":[11,"https://media.pasvenska123.se/2017/03/11-Lite-om-nordisk-mytologi-s-28.mp3"],"30":[12,"https://media.pasvenska123.se/2017/03/12-Daniels-farfars-farfars-far-s-30.mp3"],"33":[13,"https://media.pasvenska123.se/2017/03/13-En-dag-i-familjen-s-33.mp3"],"35":[14,"https://media.pasvenska123.se/2017/03/14-Nagra-turistmal-s-35.mp3"],"38":[15,"https://media.pasvenska123.se/2017/03/15-Jag-tror-att-vi-kanner-s-38.mp3"],"39":[16,"https://media.pasvenska123.se/2017/03/16-En-aventyrlig-resa-s-39.mp3"],"40":[17,"https://media.pasvenska123.se/2017/03/17-Sno-is-och-kyla-s-40.mp3"],"42":[18,"https://media.pasvenska123.se/2017/03/18-Horforstaelse-den-roda-s-42.mp3"],"44":[19,"https://media.pasvenska123.se/2017/03/19-Det-ar-farligt-att-vara-s-44.mp3"],"46":[20,"https://media.pasvenska123.se/2017/03/20-Semester-med-forhinder-s-46.mp3"],"49":[21,"https://media.pasvenska123.se/2017/03/21-Tro-inte-pa-allt-du-hor-s-49.mp3"],"51":[22,"https://media.pasvenska123.se/2017/03/22-Modernt-eller-tidlost-s-51.mp3"],"52":[23,"https://media.pasvenska123.se/2017/03/23-Horovning-barnsten-s-52.mp3"],"53":[24,"https://media.pasvenska123.se/2017/03/24-Om-mode-s-53.mp3"],"54":[25,"https://media.pasvenska123.se/2017/03/25-Om-utseende-s-54.mp3"],"55":[26,"https://media.pasvenska123.se/2017/03/26-Horovning-vad-ska-jag-ta-s-55.mp3"],"57":[27,"https://media.pasvenska123.se/2017/03/27-Halla-var-ar-du-s-57.mp3"],"58":[28,"https://media.pasvenska123.se/2017/03/28-Daniels-nya-dator-s-58.mp3"],"60":[29,"https://media.pasvenska123.se/2017/03/29-Nodvandiga-prylar-s-60.mp3"],"62":[30,"https://media.pasvenska123.se/2017/03/30-Alfred-Nobel-s-62.mp3"],"66":[31,"https://media.pasvenska123.se/2017/03/31-Om-jag-vann-en-miljon-s-66.mp3"],"68":[32,"https://media.pasvenska123.se/2017/03/32-Dagens-fraga-karlek-s-68.mp3"],"69":[33,"https://media.pasvenska123.se/2017/03/33-Att-valja-yrke-s-69.mp3"],"72":[34,"https://media.pasvenska123.se/2017/03/34-Skratt-rena-halsokuren-s-72.mp3"],"73":[35,"https://media.pasvenska123.se/2017/03/35-Horovning-vad-gor-dig-s-73.mp3"],"75":[36,"https://media.pasvenska123.se/2017/03/36-Tva-bullar-med-traditioner-s-75.mp3"],"76":[37,"https://media.pasvenska123.se/2017/03/37-Tva-svenska-favoriter-s-76.mp3"],"78":[38,"https://media.pasvenska123.se/2017/03/38-Fran-brannvinsbord-till-s-78.mp3"],"80":[39,"https://media.pasvenska123.se/2017/03/39-Vem-har-ratt-s-80.mp3"],"81":[40,"https://media.pasvenska123.se/2017/03/40-Horovning-dagens-fraga-s-81.mp3"],"83":[41,"https://media.pasvenska123.se/2017/03/41-Hur-ska-man-fa-plats-s-83.mp3"],"84":[42,"https://media.pasvenska123.se/2017/03/42-Massturismen-ett-hot-mot-s-84.mp3"],"86":[43,"https://media.pasvenska123.se/2017/03/43-Dagens-fraga-resvanor-s-86.mp3"],"88":[44,"https://media.pasvenska123.se/2017/03/44-Horovning-vad-gor-du-for-s-88.mp3"]};
// Original comprehension checks for the first two readings; existing chapter practice is kept.
const PS2_QUIZZES={8:[['Var träffar Daniel sina kurskamrater?',['På ett kafé','På en tågstation','På en marknad'],0],['Vad gör Ingrid med sina ordlistor?',['Hon lägger dem i en låda','Hon viker papperet','Hon läser dem högt för Tom'],1],['Hur tränar Pavel sitt uttal?',['Han skriver uppsatser','Han läser grammatik','Han lyssnar på radio och härmar språket'],2]],10:[['Varför är Daniel hos sin farmor?',['För att hjälpa henne att flytta soffan','För att köpa en tv','För att laga mat'],0],['Varför är farmor missnöjd med platsannonsen?',['Den är för kort','Den innehåller engelska ord','Den handlar om en resa'],1],['Vad tycker farmor om engelska ord på förpackningar?',['Hon vill ha ännu mer engelska','Hon bryr sig inte','Hon tycker att det är onödigt'],2]]};
const PS2_KEY='ps2-reading-v1';
let ps2Owner='',ps2PDF=null,ps2URL='',ps2Epoch=0,ps2Pages=new Map(),ps2Busy=false,ps2Error='',ps2Translations=new Map(),ps2RestoreTried=false,ps2StorageNotice='';
function ps2Account(){return (typeof authUser!=='undefined'&&authUser?.id||'')+':'+(typeof activeProfile!=='undefined'?activeProfile:'')}
function ps2Release(){ps2Epoch++;if(ps2PDF){void ps2PDF.destroy().catch(()=>{});ps2PDF=null}if(ps2URL)URL.revokeObjectURL(ps2URL);ps2URL='';ps2Pages=new Map();ps2Translations=new Map();ps2Busy=false;ps2Error=''}
function ps2Scope(){const owner=ps2Account();if(owner!==ps2Owner){ps2Release();ps2Owner=owner;ps2RestoreTried=false;ps2StorageNotice=''}}
function ps2State(){const s=db.settings[PS2_KEY];return s&&typeof s==='object'?{page:Math.max(8,Math.min(114,Number(s.page)||8)),read:Array.isArray(s.read)?s.read:[],answers:s.answers||{},quizzes:s.quizzes||{},font:Math.max(17,Math.min(31,Number(s.font)||21))}:{page:8,read:[],answers:{},quizzes:{},font:21}}
function ps2Section(n){return PS2_SECTIONS.filter(s=>s.start<=n).at(-1)||PS2_SECTIONS[0]}
function ps2Update(s){db.settings[PS2_KEY]=s;bkSave()}
function ps2Tile(){const s=ps2State();return '<button class="bstile bbook" data-bk="ps2-open"><span>Folkuniversitetet<i>→</i></span><strong>B1 · På svenska! 2</strong><span>'+s.read.filter(n=>n>=8&&n<=89).length+' / 82 páginas leídas</span></button>'}
// The local PDF is stored independently of the cloud progress, scoped to this profile.
function ps2Storage(mode,operation){
 return new Promise((resolve,reject)=>{
  if(!globalThis.indexedDB){reject(Error('Almacenamiento local no disponible'));return}
  const req=indexedDB.open('sveko-ps2-private',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('books');req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Almacenamiento ocupado'));
  req.onsuccess=()=>{const d=req.result;let value;try{const tx=d.transaction('books',mode),r=operation(tx.objectStore('books'));r.onsuccess=()=>{value=r.result};tx.oncomplete=()=>{d.close();resolve(value)};tx.onabort=tx.onerror=()=>{d.close();reject(tx.error||r.error)}}catch(e){d.close();reject(e)}};
 })
}
function ps2Restore(){
 if(ps2RestoreTried||ps2PDF||ps2Busy)return;ps2RestoreTried=true;const owner=ps2Owner,epoch=ps2Epoch;ps2Busy=true;
 void ps2Storage('readonly',store=>store.get(owner)).then(file=>{if(owner!==ps2Owner||epoch!==ps2Epoch)return;ps2Busy=false;if(file)void ps2OpenFile(file,false);else if(page==='books'&&bookScreen==='ps2')render()}).catch(()=>{if(owner===ps2Owner&&epoch===ps2Epoch){ps2Busy=false;ps2StorageNotice='El navegador no ha permitido recuperar el PDF privado.';if(page==='books'&&bookScreen==='ps2')render()}})
}
function ps2CleanText(items){
 const rows=[];let row=null;
 for(const t of items){
  if(typeof t.str!=='string'||!t.str.trim())continue;
  const x=t.transform?.[4]||0,y=t.transform?.[5]||0,h=t.height||Math.abs(t.transform?.[3])||10,w=t.width||0;
  if(y<55&&h>0||y>645||/^Telegram\s*:/i.test(t.str)||/^PÅ SVENSKA!\s*2$/i.test(t.str)||/^AVSNITT\s*\d+$/i.test(t.str)||/^\.{5,}$/.test(t.str.trim())||(/^\d+$/.test(t.str.trim())&&(h>=20||y>600))||(/^\?$/.test(t.str.trim())&&h>=15)||t.str==='u'&&h>=18)continue;
  if(row&&Math.abs(y-row.y)<3&&x>=row.x-2&&x-row.end<35){const gap=x-row.end;row.text+=(gap>0.8&&!/\s$/.test(row.text)&&!/^\s|^[,.;:!?)-]/.test(t.str)?' ':'')+t.str;row.end=Math.max(row.end,x+w)}
  else{row={x,y,h,end:x+w,text:t.str};rows.push(row)}
  if(t.hasEOL)row=null;
 }
 const blocks=[];let b=null;
 const isSpeaker=r=>/^(?:\p{Lu}[\p{L}.-]+(?:[ -]\p{Lu}[\p{L}.-]+)?)(?:,\s*\d{1,3}(?:\s*år)?)?$/u.test(r.text.trim())&&r.end-r.x<100&&r.h<13;
 for(const r of rows){
  const speaker=isSpeaker(r),prev=b?.last,heading=r.h>13;
  const continuation=b&&prev&&!heading&&!b.heading&&prev.y-r.y>5&&prev.y-r.y<19&&Math.abs(r.x-b.x)<22&&!speaker&&!/^\p{Lu}[\p{L}.-]+:\s/u.test(r.text)&&!(r.x>b.x+7&&/[.!?]$/.test(b.text));
  if(continuation){const hyphen=/[\p{L}]-$/u.test(b.text)&&/^\p{Ll}/u.test(r.text);b.text=b.text.replace(/\u00ad/g,'');b.text=(hyphen?b.text.slice(0,-1):b.text+(b.speakerOnly?': ':' '))+r.text.trim();b.last=r;b.right=Math.max(b.right,r.end);b.speakerOnly=false}
  else{b={x:r.x,y:r.y,right:r.end,last:r,text:r.text.trim(),heading,speakerOnly:speaker};blocks.push(b)}
 }
 // Wide blocks and titles establish vertical zones; within each, preserve column reading order.
 const wide=blocks.filter(b=>b.heading&&b.x<275||b.x<275&&b.right>295).sort((a,b)=>b.y-a.y),result=[];
 const narrow=blocks.filter(b=>!wide.includes(b));let upper=Infinity;
 const addZone=lower=>{const zone=narrow.filter(b=>b.y<=upper&&b.y>lower),left=zone.filter(b=>b.x<275),right=zone.filter(b=>b.x>=275);const two=left.length&&right.length&&Math.min(...left.map(b=>b.last.y))<Math.max(...right.map(b=>b.y))&&Math.min(...right.map(b=>b.last.y))<Math.max(...left.map(b=>b.y));result.push(...(two?[...left.sort((a,b)=>b.y-a.y),...right.sort((a,b)=>b.y-a.y)]:zone.sort((a,b)=>b.y-a.y)))};
 for(const w of wide){addZone(w.y);result.push(w);upper=w.y}addZone(-Infinity);
 return result.map(b=>b.text.replace(/\u00ad/g,'').trim()).filter(Boolean);
}
async function ps2OpenFile(file,persist=true){
 ps2Scope();if(!file)return;ps2Release();ps2RestoreTried=true;const epoch=ps2Epoch,owner=ps2Owner;ps2Busy=true;render();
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
  if(persist){try{await ps2Storage('readwrite',store=>store.put(file,owner));if(epoch===ps2Epoch)ps2StorageNotice=''}catch{if(epoch===ps2Epoch)ps2StorageNotice='El PDF está abierto, pero el navegador no ha permitido guardarlo para otra sesión.'}}
 }catch(e){if(epoch===ps2Epoch)ps2Error=e.message||'No se pudo abrir el PDF.'}
 finally{if(epoch===ps2Epoch){ps2Busy=false;if(page==='books'&&bookScreen==='ps2')render()}}
}
function ps2ReadingPages(n){const sec=ps2Section(n),idx=PS2_SECTIONS.indexOf(sec);return sec.i>=10?[n]:Array.from({length:PS2_SECTIONS[idx+1].start-sec.start},(_,i)=>sec.start+i)}
function ps2GetPage(n){
 if(!ps2PDF)return null;
 if(!ps2Pages.has(n)){
  const epoch=ps2Epoch,pdf=ps2PDF;ps2Pages.set(n,null);
  Promise.resolve().then(async()=>{try{const p=await pdf.getPage(n);const lines=ps2CleanText((await p.getTextContent()).items);if(epoch===ps2Epoch)ps2Pages.set(n,lines)}catch{if(epoch===ps2Epoch)ps2Pages.set(n,false)}
   if(epoch===ps2Epoch&&page==='books'&&bookScreen==='ps2'&&ps2ReadingPages(ps2State().page).includes(n))render()});
 }
 return ps2Pages.get(n)
}
async function ps2Translate(){
 const n=ps2State().page,lines=ps2ReadingPages(n).flatMap(p=>ps2Pages.get(p)||[]),epoch=ps2Epoch;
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
function ps2Quiz(sec,st){const qs=PS2_QUIZZES[sec.start];if(!qs)return '';const ans=st.quizzes[sec.start]||{},score=qs.filter((q,i)=>ans[i]===q[2]).length,complete=qs.every((q,i)=>Number.isInteger(ans[i]));return '<details style="border-top:1px solid #e8efeb;padding:14px 0" '+(Object.keys(ans).length?'open':'')+'><summary style="cursor:pointer">Test de comprensión</summary><div style="margin-top:12px;padding:14px;border-radius:12px;background:#edf5ef">'+(complete?'<div class="dn-row"><b>'+score+' / '+qs.length+' correctas</b>'+bkBtn('ps2-quiz-reset','Repetir')+'</div>':'')+qs.map((q,i)=>'<div style="margin:12px 0"><b lang="sv">'+bkE(q[0])+'</b>'+(complete?'<div lang="sv">'+(ans[i]===q[2]?'✓ ':'✗ ')+bkE(q[1][q[2]])+'</div>':q[1].map((v,j)=>'<button class="dn-opt" data-bk="ps2-quiz-'+i+'-'+j+'" style="background:'+(ans[i]===j?'#d8ebe1':'white')+'">'+bkE(v)+'</button>').join(''))+'</div>').join('')+'</div></details>'}
function ps2View(){
 ps2Scope();ps2Restore();const st=ps2State(),n=st.page,sec=ps2Section(n),pages=ps2ReadingPages(n),idx=PS2_SECTIONS.indexOf(sec),practice=PS2_PRACTICE[sec.i];
 const results=ps2PDF?pages.map(ps2GetPage):[],loading=results.some(x=>x===null),lines=results.flatMap(x=>Array.isArray(x)?x:[]).filter(x=>x.trim().toLowerCase()!==sec.title.toLowerCase());
 const done=pages.every(p=>st.read.includes(p));
 const index=PS2_INDEX.map(([chapter,items],i)=>'<optgroup label="'+bkE((i<10?i+1+' · ':'')+chapter)+'">'+items.map(([p,t])=>'<option value="'+p+'" '+(sec.start===p?'selected':'')+'>'+p+' · '+bkE(t)+'</option>').join('')+'</optgroup>').join('');
 const file='<label class="btn btn-sm btn-soft" style="cursor:pointer">'+(ps2PDF?'Cambiar PDF':'Importar mi libro')+'<input id="ps2-file" type="file" accept="application/pdf,.pdf" hidden></label>';
 const text=ps2PDF?(loading?'<p role="status">Preparando lectura…</p>':!lines.length?'<p>No se pudo extraer el texto. Abre la página original.</p>':'<article lang="sv" style="--dn-size:'+st.font+'px">'+lines.map(readingParagraphMarkup).join('')+'</article>'):(ps2Busy?'<p role="status">Abriendo libro…</p>':'<div style="padding:16px 0"><p>Importa tu PDF una vez para leerlo directamente en Sveko desde este dispositivo.</p>'+file+'</div>');
 const track=PS2_AUDIO[sec.start],audio=track?'<audio id="dn-track" controls preload="none" style="width:min(100%,320px);height:40px" aria-label="Pista '+track[0]+'" src="'+track[1]+'"></audio><a class="btn btn-sm btn-soft" href="https://pasvenska123.se/pa-svenska-2/ljud/avsnitt-'+(sec.i+1)+'/" target="_blank" rel="noopener">Pista '+track[0]+' ↗</a>':'';
 const nav='<div class="dn-row">'+(n>8?bkBtn('ps2-prev','← Anterior'):'')+'<small style="margin:auto">'+(idx+1)+' / '+PS2_SECTIONS.length+'</small>'+(n<114?bkBtn('ps2-next','Siguiente →','btn-primary'):bkBtn('ps2-mark',done?'✓ Leído':'Terminar','btn-primary'))+'</div>';
 return topbar()+`<style>
 .dn.card{max-width:814px;margin:12px auto;padding:clamp(16px,5vw,60px);border-radius:24px}
 .dn .dn-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 .dn select{flex:1;min-width:120px;max-width:100%;border:0;border-radius:12px;background:#edf5ef;color:#194c40;padding:12px;font:inherit;font-size:15px}
 .dn h1{font-size:clamp(29px,4vw,40px);margin:7px 0 16px;line-height:1.15}
 .dn article{font:var(--dn-size)/1.76 Georgia,serif;color:inherit;overflow-wrap:anywhere;user-select:text;margin:30px auto;max-width:61ch}
 .dn article p{margin:0 0 .95em}.dn .dn-opt{background:white;border:1px solid #d5e6db;border-radius:11px;width:100%;text-align:left;color:#19483e;padding:12px 14px;margin:4px 0;font:inherit;cursor:pointer}.dn [data-dn]{cursor:pointer;border-radius:4px}.dn [data-dn]:hover{background:#e2f1e8;color:#184c40}
 .dn .dn-line{display:grid;grid-template-columns:minmax(5em,7em) minmax(0,1fr);gap:8px}.dn-line b{font:700 .77em/1.6 system-ui;color:#30816e;overflow-wrap:anywhere}
 .dn a{text-decoration:none}.dn small{font-size:13px;opacity:.83}.dn .dn-bar{height:4px;background:#e8efeb;margin:18px 0 28px;border-radius:5px}.dn-bar div{background:#32836f;height:100%;border-radius:5px}
 @media(max-width:570px){.dn .dn-line{display:block}.dn-line b{display:block;line-height:1.6}}
 </style><section class="card dn ps2-reader"><div class="dn-row">${bkBtn('levels','‹ B1')}<details style="margin-left:auto;max-width:72%"><summary style="cursor:pointer">Índice</summary><select id="ps2-index" aria-label="Elegir lectura">${index}</select>${sec.i>=10?'<p class="muted small">Página '+n+'</p>':''}</details></div>
 <div class="dn-bar"><div style="width:${100*(idx+1)/PS2_SECTIONS.length}%"></div></div><h1 lang="sv">${bkE(sec.title)}</h1>
 <div class="dn-row">${audio}<span style="flex:1"></span>${bkBtn('ps2-smaller','A−')}${bkBtn('ps2-larger','A+')}</div>
 ${ps2Error?'<p role="alert">'+bkE(ps2Error)+'</p>':''}${ps2StorageNotice?'<p class="muted small">'+bkE(ps2StorageNotice)+'</p>':''}${text}
 ${lines.length&&!loading?'<details style="margin:16px 0"><summary style="cursor:pointer">Traducción al español</summary>'+(ps2Translations.has(n)?'<p style="white-space:pre-wrap">'+bkE(ps2Translations.get(n))+'</p>':bkBtn('ps2-translate','Traducir')+'<p class="muted small" id="ps2-translate-status"></p>')+'</details>':''}
 ${ps2PDF&&!loading?ps2Quiz(sec,st):''}
 ${ps2PDF&&!loading&&practice?'<details style="border-top:1px solid #e8efeb;padding:12px 0"><summary style="cursor:pointer">Practicar comprensión y gramática</summary><p>'+bkE(practice[0])+'</p><p lang="sv"><b>'+bkE(practice[1])+'</b></p>'+practice[2].map((opt,i)=>bkBtn('ps2-answer-'+i,bkE(opt),st.answers[sec.i]===i?'btn-primary':'btn-soft')).join(' ')+(Number.isInteger(st.answers[sec.i])?'<p role="status">'+(st.answers[sec.i]===practice[3]?'✓ Correcto. ':'Inténtalo de nuevo. ')+bkE(practice[4])+'</p>':'')+'</details>':''}
 ${ps2PDF&&!loading&&results.some(x=>!Array.isArray(x)||!x.length)?'<p class="muted small">'+results.map((x,i)=>!Array.isArray(x)||!x.length?'<a href="'+bkE(ps2URL)+'#page='+pages[i]+'" target="_blank" rel="noopener">Ver página '+pages[i]+' original ↗</a>':'').filter(Boolean).join(' · ')+'</p>':''}${ps2PDF&&!loading?nav:''}${ps2PDF?'<details style="margin-top:24px"><summary class="muted small" style="cursor:pointer">Opciones del libro</summary><div class="dn-row" style="margin-top:10px">'+file+'<a class="btn btn-sm btn-soft" href="'+bkE(ps2URL)+'#page='+pages[0]+'" target="_blank" rel="noopener">Página original ↗</a>'+bkBtn('ps2-mark',done?'✓ Leído':'Marcar como leído')+bkBtn('ps2-close','Quitar PDF del dispositivo')+'</div></details>':''}</section>`
}
function ps2Action(action){
 if(action==='ps2-open'){ps2Scope();bookScreen='ps2';render();window.scrollTo(0,0);return true}
 if(bookScreen!=='ps2'||!action?.startsWith('ps2-'))return false;
 const s=ps2State(),sec=ps2Section(s.page);
 if(action==='ps2-close'){if(!window.confirm('¿Quitar el PDF privado de este dispositivo? Tu progreso se conserva.'))return true;const owner=ps2Owner;ps2Release();ps2RestoreTried=true;void ps2Storage('readwrite',store=>store.delete(owner)).catch(()=>{if(owner===ps2Owner){ps2StorageNotice='No se ha podido eliminar la copia local.';render()}});render();return true}
 if(action==='ps2-translate'){void ps2Translate();return true}
 if(action==='ps2-prev'||action==='ps2-next'){const pages=ps2ReadingPages(s.page),idx=PS2_SECTIONS.indexOf(sec);if(action==='ps2-next'&&ps2PDF){s.read=[...new Set([...s.read,...pages])];if(typeof markLearningDay==='function')markLearningDay()}s.page=action==='ps2-next'?Math.min(114,pages.at(-1)+1):sec.i>=10&&s.page>sec.start?s.page-1:PS2_SECTIONS[Math.max(0,idx-1)].start;}
 else if(action==='ps2-mark'){const pages=ps2ReadingPages(s.page);if(pages.every(n=>s.read.includes(n)))s.read=s.read.filter(n=>!pages.includes(n));else s.read=[...new Set([...s.read,...pages])];if(typeof markLearningDay==='function')markLearningDay()}
 else if(action==='ps2-smaller'||action==='ps2-larger')s.font=Math.max(17,Math.min(31,s.font+(action==='ps2-larger'?2:-2)));
 else if(action==='ps2-quiz-reset'){s.quizzes={...s.quizzes};delete s.quizzes[sec.start]}
 else if(/^ps2-quiz-[0-2]-[0-2]$/.test(action)&&PS2_QUIZZES[sec.start]){const [i,j]=action.split('-').slice(2).map(Number);s.quizzes={...s.quizzes,[sec.start]:{...s.quizzes[sec.start],[i]:j}};if(typeof markLearningDay==='function')markLearningDay()}
 else if(/^ps2-answer-[0-2]$/.test(action)){s.answers={...s.answers,[sec.i]:Number(action.at(-1))};if(typeof markLearningDay==='function')markLearningDay()}
 else return false;
 ps2Update(s);if(action==='ps2-prev'||action==='ps2-next')window.scrollTo(0,0);return true
}
document.addEventListener('change',ev=>{
 if(page!=='books'||bookScreen!=='ps2')return;
 if(ev.target.id==='ps2-file'){const file=ev.target.files?.[0];void ps2OpenFile(file)}
 if(ev.target.id==='ps2-index'){const s=ps2State(),n=Number(ev.target.value);if(PS2_SECTIONS.some(x=>x.start===n)){s.page=n;ps2Update(s);window.scrollTo(0,0)}}
});
