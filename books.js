const bookGloss=Object.fromEntries(`
och y
stiger suben|stiga
upp arriba
tidigt temprano
på en
lördagsmorgonen la mañana del sábado|lördagsmorgon
de ellos
ska van a
träffa quedar con
kompisar amigos|kompis
för porque
segla navegar a vela
tillsammans juntos
under durante
helgen el fin de semana|helg
tänker tienen pensado|tänka
till a
en un/una
liten pequeña
ö isla
sova dormir
där allí
över durante
natten la noche|natt
det sujeto impersonal
är es|vara
fin bonito
segelbåt velero
men pero
bara solo
fyra cuatro
personer personas|person
kan pueden|kunna
i en
den él (el velero)
så así que
måste tienen que
ha tener
med con
tält tienda de campaña
också también
har han|ha
köpt comprado|köpa
drycker bebidas|dryck
grillkorv salchichas para asar
bröd pan
fixat preparado|fixa
annan otra
mat comida
packar meten|packa
in dentro
allt todo
båten el barco|båt
inklusive incluyendo
gitarr guitarra
pelles de Pelle|Pelle
grill barbacoa
sedan después
seglar navegan a vela|segla
solen el sol|sol
skiner brilla|skina
lagom justo el necesario
vind viento
18 dieciocho|arton
grader grados|grad
vattnet el agua|vatten
mitt en medio
dagen el día|dag
kastar echan|kasta
ankar ancla|ankare
vid junto a
badar se bañan|bada
solar toman el sol|sola
många muchos
båtar barcos|båt
ute fuera
havet el mar|hav
dag día
bli resultar
svårt difícil|svår
att marca de infinitivo
hitta encontrar
vill quieren|vilja
vara estar
ensamma solos|ensam
efter después de
några unas
timmar horas|timme
ropar grita|ropa
här aquí
perfekt perfecto
stannar nos quedamos|stanna
vi nosotros
absolut desde luego
säger dice|säga
tid momento
lite un poco de
jag yo
blir me pongo|bli
alltid siempre
hungrig hambriento
sjön el mar|sjö
tio diez
korvar salchichas|korv
typiskt típico de|typisk
andra demás
skrattar se ríen|skratta
tjejerna las chicas|tjej
bäddar preparan las camas|bädda
killarna los chicos|kille
sätter ponen|sätta
tältet la tienda de campaña|tält
tänder encienden|tända
grillen la barbacoa|grill
underbar maravillosa
kväll tarde-noche
klippa roca
äter comen|äta
dricker beben|dricka
sjunger cantan|sjunga
spelar toca|spela
innan antes de que
går va|gå
ner abajo
bakom detrás de
öarna las islas|ö
livet la vida|liv
`.trim().split('\n').map(l=>[l.split(' ')[0],l.slice(l.indexOf(' ')+1)]));
const bookPhrases={
'stiger upp':'se levantan|stiga upp','på lördagsmorgonen':'el sábado por la mañana|lördagsmorgon','över natten':'durante la noche|natt','ha med':'llevar consigo|ha med','packar in':'meten dentro|packa in','mitt på dagen':'al mediodía|mitt på dagen','kastar de ankar':'echan el ancla|kasta ankar','i dag':'hoy|i dag','på sjön':'en el mar|sjö','sätter upp':'montan|sätta upp','går ner':'se pone|gå ner','det här':'esto|det här','vill ha':'quiero|vilja ha','för lite mat':'para comer algo|mat','de andra':'los demás|andra','så hungrig':'tan hambriento|hungrig','på havet':'en el mar|hav','kan bli':'puede resultar|bli','det är många':'hay muchos|många','det är lagom vind':'hace el viento justo|lagom','vill vara':'quieren estar|vilja','har en underbar':'pasan una maravillosa|ha','säger de andra':'dicen los demás|säga','jonas kompisar':'los amigos de Jonas|kompis','jonas gitarr':'la guitarra de Jonas|gitarr'};
const bookQuiz=[
 ['Bara fyra personer kan sova i båten.',['Sant','Falskt'],0,'Solo hay sitio para dormir a bordo para cuatro personas.'],
 ['De vill dela ön med många andra.',['Sant','Falskt'],1,'Buscan una isla donde estar solos.'],
 ['Vem har med sig en gitarr?',['Pelle','Daniel','Jonas'],2,'Pelle lleva la barbacoa y Jonas la guitarra.'],
 ['¿Qué expresa «lagom» al hablar del viento?',['Demasiado','En su justa medida','Casi nada'],1,'El viento es adecuado para navegar.'],
 ['¿Qué hacen cuando «kastar ankar»?',['Echan el ancla','Montan la tienda','Despliegan la vela'],0,'Fondean junto a una isla.'],
 ['¿Qué significa «bäddar» aquí?',['Se bañan','Recogen la mesa','Preparan las camas'],2,'Bada es bañarse. Bädda es hacer la cama.'],
 ['Ordena los hechos',['De tänder grillen.','De packar båten.','Solen går ner.','De kastar ankar.'],'1302','Primero cargan el barco, después fondean, encienden la barbacoa y se pone el sol.']
];
const chapters=[["Jag heter Daniel", "9", "2", "Daniel bor i Lund.", "1", "Var bor du?", "¿Dónde vives?", "¿De dónde eres?", "Nombre", "País", "Idiomas", "Ciudad"], ["Daniels dag", "26", "17", "Daniel springer alltid på morgonen.", "0", "väckarklockan", "el despertador", "la universidad", "Suena el despertador", "Se ducha", "Está en la universidad", "Vuelve en bicicleta"], ["Hemma hos Daniel", "28", "19", "Daniel har ett stort kök.", "0", "ryggsäcken", "la mochila", "la maleta", "Dirección", "Cocina", "Cosas en el suelo", "Lista de equipaje"], ["Daniels lägenhet", "42", "27", "Badrummet ligger till höger.", "1", "smal", "estrecho", "amplio", "Recibidor", "Baño", "Cocina", "Foto"], ["Daniels fotoalbum", "56", "38", "Alla foton ligger i ordning.", "0", "huller om buller", "en desorden", "por fecha", "Velada en casa", "Álbum de Daniel", "Desorden de las fotos", "Daniel aparece primero"], ["Lund–Göteborg", "60", "40", "Tåget går klockan 10.55.", "0", "möter", "recibe a", "se despide de", "Despertador", "Desayuno", "Tren", "Almuerzo"], ["En skön helg på sjön", "70", "49"], ["Göteborg–Abisko", "85", "57", "De åker till Abisko för att vandra.", "1", "bryggan", "el muelle", "el bosque", "Noche en la isla", "Smögen", "Regreso a Gotemburgo", "Tren a Abisko"], ["Ett vykort till mamma", "90", "60", "Daniel skriver från Stockholm.", "0", "vandringen", "la caminata", "la postal", "Caminata", "Descanso previsto", "Visita a la ciudad", "Viaje a Estocolmo"], ["Att gifta sig eller inte …", "104", "69", "Åsa vill bo med Daniel först.", "1", "bo ihop", "vivir juntos", "casarse", "Reunión de amigas", "Pregunta de Ulrika", "Plan de convivencia", "Posible boda"], ["En söndagsmiddag", "114", "76", "Daniel äter bara en portion glass.", "0", "minst", "como mínimo", "como máximo", "Casa de los padres", "Aguacate", "Asado", "Helado"], ["Dagen efter 50-årskalaset", "124", "82", "Magnus fyllde femtio år.", "1", "småtimmarna", "la madrugada", "el mediodía", "Conversación en el salón", "Edad de Magnus", "Horario de la fiesta", "Hora a la que se fueron"]];
let bkNum=1,bkOwner='';
const bkE=x=>escapeHTML(String(x));
function bkState(){const all=db.settings.readPS??={};return all[bkNum]??={at:0,answers:[],words:[],order:''}}
function bkQuestions(){
 if(bkNum===7)return bookQuiz;
 const [title,p,tr,f,v,t,yes,no,a,b,c,d]=chapters[bkNum-1],r=bkNum%2,seq=[a,b,c,d],ids=[2,0,3,1];
 if(bkNum%3===0)ids.reverse();if(r)ids.push(ids.shift());
 return [[f,['Sant','Falskt'],v==='1'?0:1,v==='1'?'El texto lo confirma.':'El texto dice lo contrario.'],['¿Qué significa «'+t+'»?',r?[no,yes]:[yes,no],r,t+' · '+yes],['Ordena según aparecen en el texto',ids.map(j=>seq[j]),seq.map((_,j)=>ids.indexOf(j)).join(''),seq.join(' → ')]]
}
function bkData(){return storyLoad('practice')}
function bkPages(x,n){
 if(n===7)return bkParse(x);
 return x.map(([line,es],j)=>{let ix=0;return bkE(line).replace(/[a-zåäö0-9]+/gi,t=>{
 const k=t.toLowerCase(),sense=es[ix++],base=({heter:'heta',talar:'tala',bor:'bo',ringer:'ringa',duschar:'duscha',cyklar:'cykla',lägenhet:'lägenhet',ryggsäcken:'ryggsäck',skrivit:'skriva',tvättade:'tvätta',köpte:'köpa',tåget:'tåg',möter:'möta',räkor:'räka',bryggan:'brygga',vandringen:'vandring',väckarklockan:'väckarklocka',föräldrar:'förälder',vänner:'vän',fyllde:'fylla',stannade:'stanna',går:'gå',är:'vara',äter:'äta',har:'ha',dricker:'dricka',sitter:'sitta',pratar:'prata',åker:'åka',ska:'ska',kommer:'komma',tänker:'tänka',tittar:'titta',springer:'springa',finns:'finnas',vaknar:'vakna',gifta:'gifta sig',gifter:'gifta sig',vet:'veta',väggen:'vägg',fönstren:'fönster',lägenheten:'lägenhet'})[k]||k;
 return '<button class="bk-token" data-bk-word="'+bkE(JSON.stringify({t,sense,base,lemma:base,es:sense,n:j}))+'">'+t+'</button>'
 })})
}
function bkSave(){save();render()}
function bkParse(raw){
 let ix=0;return raw.trim().split(/\n\s*\n/).map((p,n)=>{
 const words=p.match(/[a-zåäö0-9]+/gi)||[],lower=words.map(x=>x.toLowerCase());let j=0;
 return bkE(p).replace(/[a-zåäö0-9]+/gi,t=>{
 const k=lower[j],key=Object.keys(bookPhrases).find(f=>{let a=f.split(' ');return a.some((v,i)=>v===k&&j>=i&&lower.slice(j-i,j-i+a.length).join(' ')===f)});
 const override={ 'en fin':'un','en liten':'una','en ö':'una','en underbar':'una','en klippa':'una','för lite':'para','på en':'sobre','vill ha':'quiero','säger de':'dicen','så hungrig':'tan','har en':'pasan','ha tio':'tomar','den så':'él (el velero)','är perfekt':'es','spelar gitarr':'toca'};
 const [es,lemma=k]=(bookGloss[k]||'nombre propio').split('|');
 const gloss=override[k+' '+lower[j+1]]||es;
 const [sense,base]=key?bookPhrases[key].split('|'):[gloss,lemma];
 const data={t,lemma,es:gloss,key,sense,base,n};j++;return '<button class="bk-token" data-bk-word="'+bkE(JSON.stringify(data))+'">'+t+'</button>'
 })
 })
}
function bkBtn(a,l,c='btn-soft'){return '<button class="btn btn-sm '+c+'" data-bk="'+a+'">'+l+'</button>'}
const storyChapters=[[7,8,9,16],[24,26],[28,32,33],[42,43],[52,56,57,58],[60,63,65],[70],[85,88],[90,92,93,96,97,98,99,102],[104,106,108,109],[114],[124,125,127,128,129,132]];
const storyNums=storyChapters.flat(),storyTracks={8:1,9:2,16:10,24:15,26:17,28:19,32:22,42:27,43:27,52:36,56:38,57:38,58:38,60:40,63:43,70:49,85:57,90:60,92:61,93:62,96:65,97:65,98:66,99:66,104:69,106:70,108:72,109:72,114:76,124:82,125:83,127:85,128:86,129:87,132:88};
let storySession=null;
function storyLoad(id){
 const user=authUser.id;
 if(storySession?.user!==user)storySession={user,items:new Map()};
 const cache=storySession.items;
 if(!cache.has(id)){
 cache.set(id,null);
 Promise.resolve().then(async()=>{
 try{
 const {data,error}=await cloud.from('sveko_readings').select('body').eq('id','ps1-'+id).single();
 if(error||!data?.body)throw Error();
 cache.set(id,id==='practice'?JSON.parse(data.body):data.body)
 }catch{cache.set(id,false)}
 if(page==='books'&&authUser?.id===user&&storySession?.items===cache)render()
 })
 }
 return cache.get(id)
}
function storyWait(x){return x===false?'<p>No se pudo abrir la lectura. Comprueba tu conexión y tu cuenta de Sveko.</p>'+bkBtn('reload','Reintentar'):'<p role="status">Abriendo la lectura…</p>'}
function storyView(){
 const prefs=db.settings,idx=storyNums.includes(prefs.danielPage)?storyNums.indexOf(prefs.danielPage):0,p=storyNums[idx],ch=1+storyChapters.findIndex(a=>a.includes(p)),track=storyTracks[p],body=storyLoad(p);
 const part=ch===1&&p>=14||ch===9&&p>=96||ch===12&&p>=129?'-del-2':[1,6,9,12].includes(ch)?'-del-1':'';
 const audio='https://pasvenska123.se/pa-svenska-1/ljud/larobokens-texter/'+(track?'avsnitt-'+ch+part+'/':'');
 const controls='<div class="bk-tools">'+(idx?bkBtn('previous','← Anterior'):'')+'<span style="flex:1;text-align:center">'+(idx+1)+' / '+storyNums.length+'</span>'+(idx<storyNums.length-1?bkBtn('forward','Siguiente →','btn-primary'):bkBtn('finish',prefs.danielDone?'✓ Leído':'Terminar','btn-primary'))+'</div>';
 return topbar()+`<style>.daniel{max-width:880px;margin:auto;padding:clamp(12px,3vw,30px)}.daniel .bk-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:15px 0}.daniel select{background:#edf5ef;border:0;border-radius:12px;padding:12px;color:#194c40;max-width:100%;flex:1;min-width:170px}.daniel img{display:block;width:100%;border-radius:8px}.daniel progress{width:100%;accent-color:#287966;height:6px}.daniel a{text-decoration:none}</style>
 <section class="card daniel"><div class="eyebrow">LIBROS · PÅ SVENSKA! 1 · LÄROBOK</div><h1>Daniels historia</h1>
 <small>Ulla Göransson y Mai Parada · Folkuniversitetets förlag</small>
 <div class="bk-tools"><select id="story-page" aria-label="Ir a una página">${storyChapters.map((a,j)=>'<optgroup label="Avsnitt '+(j+1)+'">'+a.map(n=>'<option value="'+n+'" '+(n===p?'selected':'')+'>'+(j+1)+' · pág. '+n+' · '+({7:'Personer',8:'Hej och välkommen!',16:'Vem är det?',24:'Ett telefonsamtal',32:'Två familjer',52:'Ett restaurangbesök',63:'Hemma hos Jonas',92:'Ett brev till Åsa',93:'En orolig mamma',96:'I Stockholm',98:'I Kungsträdgården',102:'Jonas mejl till Pelle',106:'I möbelaffären',108:'Daniel är sjuk',127:'Drömmar och verklighet',128:'Trasig födelsedagspresent',129:'Dagens fråga',132:'Svenska traditioner'}[n]||(n==+chapters[j][1]?chapters[j][0]:'Avsnitt '+(j+1)))+'</option>').join('')+'</optgroup>').join('')}</select>
 <a class="btn btn-sm btn-soft" href="${audio}" rel="noopener" target="_blank">♫ ${track?'Pista '+track:'Audios'} ↗</a>${bkBtn('practice','Lectura interactiva · '+ch)}</div>
 <progress max="${storyNums.length}" value="${idx+1}"></progress>${controls}
 ${body?'<div style="overflow:auto"><img id="bk-sheet" alt="På svenska! 1 · página '+p+'" src="data:image/webp;base64,'+body+'"></div>':storyWait(body)}
 ${body?controls:''}<small>Las páginas siguen a Daniel y su entorno. Se omiten actividades y temas independientes. Toca la página para ampliarla.</small></section>`
}
function booksPage(){
 if(!db.settings.danielPractice)return storyView();
 if(!bkData())return topbar()+'<section class="card">'+bkBtn('story','← Historia de Daniel')+storyWait(bkData())+'</section>';

 if(bkOwner!==activeProfile){bkOwner=activeProfile;bkNum=db.settings.readLast||1}
 const data=bkData(),raw=data?.[bkNum-1],ps=raw?bkPages(raw,bkNum):[],s=bkState(),qs=bkQuestions(),[title,p,tr]=chapters[bkNum-1],i=s.answers.length,q=qs[i],last=s.answers[i-1],review=s.mode==='review',w=s.words[s.card||0];
 return topbar()+`<style>
 .bk{max-width:820px;margin:auto;padding-bottom:60px}.bk .card{padding:clamp(16px,4vw,36px);margin:16px 0}.bk h2{margin:8px 0 14px}.bk-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.bk-token{background:none;color:inherit;padding:0;border:0;font:inherit;cursor:pointer;border-radius:4px}.bk-token:hover,.bk-token:focus{background:#dcefe5}.bk p[lang]{font:clamp(19px,2vw,22px)/1.85 Georgia,serif;color:#203e37;margin:18px 0}.bk progress{width:100%;accent-color:#287966}.bk-option{display:block;width:100%;border:1px solid var(--line);border-radius:14px;background:white;padding:13px;margin:8px 0;text-align:left;color:inherit;font:inherit;cursor:pointer}.bk-option:hover{background:#edf6f1}.bk small{line-height:1.55}.bk a{text-decoration:none}.bk-pop{border:none;border-radius:22px;padding:24px;width:min(410px,90vw);color:#194c40}.bk-pop::backdrop{background:#123d3659}.bk-pop p{line-height:1.5}.bk-pop button{margin:4px}
 </style><main class="bk"><div class="eyebrow">LÄSNING · A1–A2</div>${bkBtn('story','← Historia de Daniel')}<h1>Lectura interactiva</h1>
 <section class="card"><div class="eyebrow">På svenska! 1 · Lärobok · pág. ${p}</div><p><select aria-label="Elegir lectura" style="max-width:100%;width:100%;padding:12px;border-radius:12px;background:#edf5ef;color:#194c40" id="bk-select">${chapters.map(([name],j)=>`<option value="${j+1}" ${j+1===bkNum?"selected":""}>${j+1} · ${name}${data&&db.settings.readPS[j+1]?.at===(j===6?7:data[j].length)?" ✓":""}</option>`).join("")}</select></p><h2>${title}</h2>
 <small>Ulla Göransson y Mai Parada · Folkuniversitetets förlag · Selección de lecturas</small>
 <p class="bk-tools"><a class="btn btn-sm btn-soft" href="https://pasvenska123.se/pa-svenska-1/ljud/larobokens-texter/avsnitt-${bkNum}${[1,6,9,12].includes(bkNum)?"-del-1":""}/" target="_blank" rel="noopener">♫ Escuchar · pista ${tr} ↗</a>${bkBtn('read','Leer')}${bkBtn('quiz','Ejercicios · '+i+'/'+qs.length)}${s.words.length?bkBtn('review','Repasar palabras · '+s.words.length):''}</p>
 ${review&&w?`<div class="eyebrow">MI VOCABULARIO · ${(s.card||0)+1} / ${s.words.length}</div><h2>${bkE(w.key||w.t)}</h2><details><summary>Ver significado</summary><p>${bkE(w.sense)} · <b>${bkE(w.base)}</b></p></details><br>${bkBtn('again','Otra vez')}${bkBtn('known','Me la sé','btn-primary')}`:
 s.mode==='quiz'?`<progress value="${i}" max="${qs.length}"></progress>${i?'<p><b>'+(last?'✓ Rätt!':'Repasa este punto')+'</b> · '+qs[i-1][3]+'</p>':''}
 ${q?`<h2>${q[0]}</h2>${i===qs.length-1?'<p>'+[...s.order].map((x,z)=>(z+1)+'. '+q[1][x]).join('<br>')+'</p>'+bkBtn('reset','Deshacer orden'):''}${q[1].map((o,j)=>i===qs.length-1&&s.order.includes(j)?'':'<button class="bk-option" data-bk="answer'+j+'">'+o+'</button>').join('')}`:'<h2>'+s.answers.filter(Boolean).length+' / '+qs.length+' correctas</h2>'+bkBtn('retry','Repetir ejercicios')}`:
 raw?`${s.at&&s.at<ps.length?'<p>'+bkBtn('resume','Continuar en el párrafo '+(s.at+1))+'</p>':''}<small>Toca una palabra para consultar su significado.</small><progress max="${ps.length}" value="${s.at}"></progress>
 ${ps.map((p,j)=>'<p lang="sv" id="bk-p'+j+'">'+p+'</p>'+bkBtn('mark'+j,j<s.at?'✓ Leído':'Marcar hasta aquí')).join('')}<p>${bkBtn('quiz','Practicar comprensión →','btn-primary')}</p>`:
 storyWait(false)}
 </section></main>`
}
document.addEventListener('change',async ev=>{
 if(ev.target.id==='bk-select'){bkNum=Number(ev.target.value);db.settings.readLast=bkNum;bkSave();return}
 if(ev.target.id==='story-page'){db.settings.danielPage=Number(ev.target.value);bkSave()}
});
document.addEventListener('click',ev=>{
 if(page!=='books')return;
 if(ev.target.id==='bk-sheet'){ev.target.style.width=ev.target.style.width?'':'175%';ev.target.style.maxWidth='none';return}
 const b=ev.target.closest('[data-bk],[data-bk-word]');if(!b)return;
 const action=b.dataset.bk,prefs=db.settings;
 if(action==='reload'){storySession=null;render();return}
 if(['forward','previous','finish','practice','story'].includes(action)){
 const p=prefs.danielPage||7;
 if(action==='practice'){bkNum=1+storyChapters.findIndex(a=>a.includes(p));prefs.readLast=bkNum;prefs.danielPractice=true;bkState().mode='read'}
 else if(action==='story')prefs.danielPractice=false;
 else if(action==='finish')prefs.danielDone=true;
 else prefs.danielPage=storyNums[storyNums.indexOf(p)+(action==='forward'?1:-1)];
 bkSave();window.scrollTo(0,0);return
 }
 const s=bkState(),a=b.dataset.bk;
 if(b.dataset.bkWord){
 const w=JSON.parse(b.dataset.bkWord),d=document.createElement('dialog'),exists=s.words.some(x=>x.base===w.base&&x.sense===w.sense);
 d.className='bk-pop';d.innerHTML='<form method="dialog"><button class="btn btn-sm" style="float:right">Cerrar</button></form><div class="eyebrow">EN ESTE PASAJE</div><h2>'+bkE(w.t)+'</h2><p>'+bkE(w.key?w.key+' · '+w.sense:w.sense)+'</p>'+(w.key?'<small>'+bkE(w.lemma+' · '+w.es)+'</small><br>':'')+'<button class="btn btn-soft" id="bk-lookup">Ficha de Sveko ↗</button><button class="btn btn-primary" id="bk-add" '+(exists?'disabled':'')+'>'+(exists?'✓ En repaso':'+ Añadir a repasos')+'</button><p><small>Si hay una ficha coincidente, también se marcará como favorita.</small></p>';
 document.body.append(d);d.onclose=()=>d.remove();d.showModal();
 d.querySelector('#bk-lookup').onclick=()=>{d.close();window.bkLookup(w.base,w.t)};
 d.querySelector('#bk-add').onclick=()=>{window.bkSaveFavorite(w.base);s.words.push(w);d.close();bkSave();toast('Guardada en Libros · Repasar palabras')};return
 }
 if(a==='resume'){document.getElementById('bk-p'+s.at)?.scrollIntoView({block:'center'});return}
 if(a.startsWith('mark')){s.at=Math.max(s.at,1+Number(a.slice(4)))}
 else if(a.startsWith('answer')){
 const qs=bkQuestions(),i=s.answers.length,j=Number(a.slice(6));if(i===qs.length-1){s.order+=j;if(s.order.length===4)s.answers.push(s.order===qs[i][2])}
 else if(i<bkQuestions().length-1)s.answers.push(j===qs[i][2])
 }else if(a==='reset')s.order='';
 else if(a==='retry'){s.order='';s.answers=[]}
 else if(a==='known'){s.words.splice(s.card||0,1);s.card=0;if(!s.words.length)s.mode='read'}
 else if(a==='again')s.card=((s.card||0)+1)%s.words.length;
 else s.mode=a;
 bkSave();if(['quiz','read','review'].includes(a))window.scrollTo(0,0)
})
