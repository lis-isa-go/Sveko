/* På svenska! 2: authorized private readings, served only to the same accounts as A2.
   Book text and reading glosses are stored in Supabase, never in the public repository. */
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
let ps2Owner='',ps2Data=null,ps2Busy=false,ps2Error='',ps2Epoch=0,ps2Translations=new Map();
function ps2Account(){return (typeof authUser!=='undefined'&&authUser?.id||'')+':'+(typeof activeProfile!=='undefined'?activeProfile:'')}
function ps2Release(){ps2Epoch++;ps2Data=null;ps2Busy=false;ps2Error='';ps2Translations=new Map()}
function ps2Scope(){const owner=ps2Account();if(owner!==ps2Owner){ps2Release();ps2Owner=owner}}
function ps2Load(){
 if(ps2Data||ps2Busy||ps2Error)return;
 if(typeof authUser==='undefined'||!authUser?.id||typeof cloud==='undefined'||!cloud){ps2Error='Inicia sesión para abrir las lecturas.';return}
 const owner=ps2Owner,epoch=ps2Epoch;ps2Busy=true;
 Promise.resolve().then(async()=>{try{const {data,error}=await cloud.from('sveko_readings').select('body').eq('id','ps2-text-v1').single();if(error||!data?.body)throw Error('No se pudo cargar el libro.');const parsed=JSON.parse(data.body);if(parsed.version!==1||!parsed.pages||!parsed.glosses||!Array.isArray(parsed.phrases)||Object.keys(parsed.pages).length!==107)throw Error('La edición del libro no es válida.');parsed.phrases.sort((a,b)=>b[0].length-a[0].length);if(epoch===ps2Epoch&&owner===ps2Owner)ps2Data=parsed}catch(e){if(epoch===ps2Epoch&&owner===ps2Owner)ps2Error=e.message||'No se pudo cargar el libro.'}finally{if(epoch===ps2Epoch&&owner===ps2Owner){ps2Busy=false;if(page==='books'&&bookScreen==='ps2')render()}}});
}
function ps2State(){const s=db.settings[PS2_KEY];return s&&typeof s==='object'?{page:Math.max(8,Math.min(114,Number(s.page)||8)),read:Array.isArray(s.read)?s.read:[],answers:s.answers||{},quizzes:s.quizzes||{},font:Math.max(17,Math.min(31,Number(s.font)||21))}:{page:8,read:[],answers:{},quizzes:{},font:21}}
function ps2Section(n){return PS2_SECTIONS.filter(s=>s.start<=n).at(-1)||PS2_SECTIONS[0]}
function ps2Update(s){db.settings[PS2_KEY]=s;bkSave()}
function ps2Tile(){const s=ps2State();return '<button class="bstile bbook" data-bk="ps2-open"><span>Folkuniversitetet<i>→</i></span><strong>B1 · På svenska! 2</strong><span>'+s.read.filter(n=>n>=8&&n<=89).length+' / 82 páginas leídas</span></button>'}
function ps2ReadingPages(n){const sec=ps2Section(n),idx=PS2_SECTIONS.indexOf(sec);return sec.i>=10?[n]:Array.from({length:PS2_SECTIONS[idx+1].start-sec.start},(_,i)=>sec.start+i)}
function ps2GetPage(n){return ps2Data?.pages?.[n]||[]}
function ps2WordContext(raw,start,token,existing){
 const norm=raw.toLocaleLowerCase('sv-SE');
 const phrases=ps2Data?.phrases||[];
 for(const [surface,base,meaning] of phrases){const k=surface.toLocaleLowerCase('sv-SE'),at=norm.lastIndexOf(k,start);if(at>=0&&start+token.length<=at+k.length&&!/[\p{L}\p{N}]/u.test(norm[at-1]||'')&&!/[\p{L}\p{N}]/u.test(norm[at+k.length]||''))return {kind:surface.includes(' ')?'phrase':'sense',surface:raw.slice(at,at+k.length),base,meaning};}
 if(existing)return existing;
 const word=token.toLocaleLowerCase('sv-SE'),g=ps2Data?.glosses?.[word];
 return g?{kind:'sense',surface:token,base:g[0],meaning:g[1]}:null;
}
function ps2Words(raw){return readingTokens(raw,(token,start,existing)=>{const context=ps2WordContext(raw,start,token,existing);return '<span data-dn="'+bkE(token)+'"'+(context?' data-phrase="'+bkE(JSON.stringify(context))+'"':'')+'>'+bkE(token)+'</span>'})}
function ps2ParagraphMarkup(raw){const m=readingDialogueParts(raw);return m?'<p lang="sv" class="dn-line reading-dialogue"><b>'+bkE(m.speaker)+'</b><span>'+ps2Words(m.text)+'</span></p>':'<p lang="sv">'+ps2Words(raw)+'</p>'}
async function ps2Translate(){
 const n=ps2State().page,lines=ps2ReadingPages(n).flatMap(ps2GetPage),epoch=ps2Epoch;
 if(!Array.isArray(lines)||!lines.length)return;
 if(!globalThis.Translator){toast('Este navegador no dispone de traducción local. Pulsa una palabra para consultar el diccionario.');return}
 try{
  const opts={sourceLanguage:'sv',targetLanguage:'es'};
  if(await Translator.availability(opts)==='unavailable'){toast('El navegador no admite la traducción local sueco–español.');return}
  const el=document.getElementById('ps2-translate-status');if(el)el.textContent='Preparando el traductor local…';
  const translator=await Translator.create(opts);
  try{const translated=await translator.translate(lines.join('\n'));if(epoch===ps2Epoch){ps2Translations.set(n,translated);if(page==='books'&&bookScreen==='ps2')render()}}finally{translator.destroy()}
 }catch(e){toast('No se pudo traducir localmente. Consulta las palabras pulsando sobre ellas.')}
}
function ps2Quiz(sec,st){const qs=PS2_QUIZZES[sec.start];if(!qs)return '';const ans=st.quizzes[sec.start]||{},score=qs.filter((q,i)=>ans[i]===q[2]).length,complete=qs.every((q,i)=>Number.isInteger(ans[i]));return '<details style="border-top:1px solid #e8efeb;padding:14px 0" '+(Object.keys(ans).length?'open':'')+'><summary style="cursor:pointer">Test de comprensión</summary><div style="margin-top:12px;padding:14px;border-radius:12px;background:#edf5ef">'+(complete?'<div class="dn-row"><b>'+score+' / '+qs.length+' correctas</b>'+bkBtn('ps2-quiz-reset','Repetir')+'</div>':'')+qs.map((q,i)=>'<div style="margin:12px 0"><b lang="sv">'+bkE(q[0])+'</b>'+(complete?'<div lang="sv">'+(ans[i]===q[2]?'✓ ':'✗ ')+bkE(q[1][q[2]])+'</div>':q[1].map((v,j)=>'<button class="dn-opt" data-bk="ps2-quiz-'+i+'-'+j+'" style="background:'+(ans[i]===j?'#d8ebe1':'white')+'">'+bkE(v)+'</button>').join(''))+'</div>').join('')+'</div></details>'}
function ps2View(){
 ps2Scope();ps2Load();const st=ps2State(),n=st.page,sec=ps2Section(n),pages=ps2ReadingPages(n),idx=PS2_SECTIONS.indexOf(sec),practice=PS2_PRACTICE[sec.i];
 const results=ps2Data?pages.map(ps2GetPage):[],loading=ps2Busy,lines=results.flatMap(x=>Array.isArray(x)?x:[]).filter(x=>x.trim().toLowerCase()!==sec.title.toLowerCase());
 const done=pages.every(p=>st.read.includes(p));
 const index=PS2_INDEX.map(([chapter,items],i)=>'<optgroup label="'+bkE((i<10?i+1+' · ':'')+chapter)+'">'+items.map(([p,t])=>'<option value="'+p+'" '+(sec.start===p?'selected':'')+'>'+p+' · '+bkE(t)+'</option>').join('')+'</optgroup>').join('');
 const text=ps2Data?(lines.length?'<article lang="sv" style="--dn-size:'+st.font+'px">'+lines.map(ps2ParagraphMarkup).join('')+'</article>':'<p>No hay texto de lectura en esta página.</p>'):(ps2Busy?'<p role="status">Cargando lectura…</p>':'<p role="alert">'+bkE(ps2Error||'No se ha podido abrir la lectura.')+'</p>'+bkBtn('ps2-retry','Reintentar'));
 const track=PS2_AUDIO[sec.start],audio=track?'<audio id="dn-track" controls preload="none" style="width:min(100%,320px);height:40px" aria-label="Pista '+track[0]+'" src="'+track[1]+'"></audio><a class="btn btn-sm btn-soft" href="https://pasvenska123.se/pa-svenska-2/ljud/avsnitt-'+(sec.i+1)+'/" target="_blank" rel="noopener">Pista '+track[0]+' ↗</a>':'';
 const nav='<div class="dn-row">'+(n>8?bkBtn('ps2-prev','← Anterior'):'')+'<small style="margin:auto">'+(idx+1)+' / '+PS2_SECTIONS.length+'</small>'+(n<114?bkBtn('ps2-next','Siguiente →','btn-primary'):bkBtn('ps2-mark',done?'✓ Leído':'Terminar','btn-primary'))+'</div>';
 return topbar()+`<style>
 .ps2-info{position:relative}.dn.card{max-width:814px;margin:12px auto;padding:clamp(16px,5vw,60px);border-radius:24px}
 .dn .dn-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 .dn select{flex:1;min-width:120px;max-width:100%;border:0;border-radius:12px;background:#edf5ef;color:#194c40;padding:12px;font:inherit;font-size:15px}
 .dn h1{font-size:clamp(29px,4vw,40px);margin:7px 0 16px;line-height:1.15}
 .dn article{font:var(--dn-size)/1.76 Georgia,serif;color:inherit;overflow-wrap:anywhere;user-select:text;margin:30px auto;max-width:61ch}
 .dn article p{margin:0 0 .95em}.dn .dn-opt{background:white;border:1px solid #d5e6db;border-radius:11px;width:100%;text-align:left;color:#19483e;padding:12px 14px;margin:4px 0;font:inherit;cursor:pointer}.dn [data-dn]{cursor:pointer;border-radius:4px}.dn [data-dn]:hover{background:#e2f1e8;color:#184c40}
 .dn .dn-line{display:grid;grid-template-columns:minmax(5em,7em) minmax(0,1fr);gap:8px}.dn-line b{font:700 .77em/1.6 system-ui;color:#30816e;overflow-wrap:anywhere}
 .dn a{text-decoration:none}.dn small{font-size:13px;opacity:.83}.dn .dn-bar{height:4px;background:#e8efeb;margin:18px 0 28px;border-radius:5px}.dn-bar div{background:#32836f;height:100%;border-radius:5px}
 @media(max-width:570px){.dn .dn-line{display:block}.dn-line b{display:block;line-height:1.6}}
 </style><section class="card dn ps2-reader"><div class="dn-row">${bkBtn('levels','‹ B1')}<details style="margin-left:auto;max-width:72%"><summary style="cursor:pointer">Índice</summary><select id="ps2-index" aria-label="Elegir lectura">${index}</select>${sec.i>=10?'<p class="muted small">Página '+n+'</p>':''}</details><details class="ps2-info"><summary aria-label="Bibliografía" title="Bibliografía" style="cursor:pointer;list-style:none;background:#edf5ef;border-radius:50%;width:30px;height:30px;display:grid;place-items:center;font-weight:700">i</summary><div style="position:absolute;right:0;top:36px;width:min(280px,80vw);padding:14px;background:white;border:1px solid #d5e6db;border-radius:12px;box-shadow:0 6px 20px #0001;z-index:10"><b>På svenska! 2 · Lärobok</b><p class="small">Ulla Göransson, Annika Helander y Mai Parada. Folkuniversitetets förlag. Segunda edición (2017), segunda impresión (2018). ISBN 978-91-7434-762-3 (e-book).</p><a href="https://pasvenska123.se/pa-svenska-2/ljud/" target="_blank" rel="noopener">Audios oficiales ↗</a></div></details></div>
 <div class="dn-bar"><div style="width:${100*(idx+1)/PS2_SECTIONS.length}%"></div></div><h1 lang="sv">${bkE(sec.title)}</h1>
 <div class="dn-row">${audio}<span style="flex:1"></span>${bkBtn('ps2-smaller','A−')}${bkBtn('ps2-larger','A+')}</div>
 ${text}
 ${lines.length&&!loading?'<details style="margin:16px 0"><summary style="cursor:pointer">Traducción al español</summary>'+(ps2Translations.has(n)?'<p style="white-space:pre-wrap">'+bkE(ps2Translations.get(n))+'</p>':bkBtn('ps2-translate','Traducir')+'<p class="muted small" id="ps2-translate-status"></p>')+'</details>':''}
 ${ps2Data&&!loading?ps2Quiz(sec,st):''}
 ${ps2Data&&!loading&&practice?'<details style="border-top:1px solid #e8efeb;padding:12px 0"><summary style="cursor:pointer">Practicar comprensión y gramática</summary><p>'+bkE(practice[0])+'</p><p lang="sv"><b>'+bkE(practice[1])+'</b></p>'+practice[2].map((opt,i)=>bkBtn('ps2-answer-'+i,bkE(opt),st.answers[sec.i]===i?'btn-primary':'btn-soft')).join(' ')+(Number.isInteger(st.answers[sec.i])?'<p role="status">'+(st.answers[sec.i]===practice[3]?'✓ Correcto. ':'Inténtalo de nuevo. ')+bkE(practice[4])+'</p>':'')+'</details>':''}
 ${ps2Data&&!loading?nav:''}</section>`
}
function ps2Action(action){
 if(action==='ps2-open'){ps2Scope();bookScreen='ps2';render();window.scrollTo(0,0);return true}
 if(bookScreen!=='ps2'||!action?.startsWith('ps2-'))return false;
 const s=ps2State(),sec=ps2Section(s.page);
 if(action==='ps2-retry'){ps2Error='';ps2Load();render();return true}
 if(action==='ps2-translate'){void ps2Translate();return true}
 if(action==='ps2-prev'||action==='ps2-next'){const pages=ps2ReadingPages(s.page),idx=PS2_SECTIONS.indexOf(sec);if(action==='ps2-next'&&ps2Data){s.read=[...new Set([...s.read,...pages])];if(typeof markLearningDay==='function')markLearningDay()}s.page=action==='ps2-next'?Math.min(114,pages.at(-1)+1):sec.i>=10&&s.page>sec.start?s.page-1:PS2_SECTIONS[Math.max(0,idx-1)].start;}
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
 if(ev.target.id==='ps2-index'){const s=ps2State(),n=Number(ev.target.value);if(PS2_SECTIONS.some(x=>x.start===n)){s.page=n;ps2Update(s);window.scrollTo(0,0)}}
});
