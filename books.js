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
const bkE=x=>escapeHTML(String(x)),bookLocal='sveko.reader.ps1.v1';
function bkState(){const all=db.settings.readPS??={};return all[bkNum]??={at:0,answers:[],words:[],order:''}}
function bkQuestions(){
 if(bkNum===7)return bookQuiz;
 const [title,p,tr,f,v,t,yes,no,a,b,c,d]=chapters[bkNum-1],r=bkNum%2,seq=[a,b,c,d],ids=[2,0,3,1];
 if(bkNum%3===0)ids.reverse();if(r)ids.push(ids.shift());
 return [[f,['Sant','Falskt'],v==='1'?0:1,v==='1'?'El texto lo confirma.':'El texto dice lo contrario.'],['¿Qué significa «'+t+'»?',r?[no,yes]:[yes,no],r,t+' · '+yes],['Ordena según aparecen en el texto',ids.map(j=>seq[j]),seq.map((_,j)=>ids.indexOf(j)).join(''),seq.join(' → ')]]
}
function bkData(){return JSON.parse(localStorage.getItem(bookLocal)||'null')}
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
function booksPage(){
 if(bkOwner!==activeProfile){bkOwner=activeProfile;bkNum=db.settings.readLast||1}
 const data=bkData(),raw=data?.[bkNum-1],ps=raw?bkPages(raw,bkNum):[],s=bkState(),qs=bkQuestions(),[title,p,tr]=chapters[bkNum-1],i=s.answers.length,q=qs[i],last=s.answers[i-1],review=s.mode==='review',w=s.words[s.card||0];
 return topbar()+`<style>
 .bk{max-width:820px;margin:auto;padding-bottom:60px}.bk .card{padding:clamp(16px,4vw,36px);margin:16px 0}.bk h2{margin:8px 0 14px}.bk-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.bk-token{background:none;color:inherit;padding:0;border:0;font:inherit;cursor:pointer;border-radius:4px}.bk-token:hover,.bk-token:focus{background:#dcefe5}.bk p[lang]{font:clamp(19px,2vw,22px)/1.85 Georgia,serif;color:#203e37;margin:18px 0}.bk progress{width:100%;accent-color:#287966}.bk-option{display:block;width:100%;border:1px solid var(--line);border-radius:14px;background:white;padding:13px;margin:8px 0;text-align:left;color:inherit;font:inherit;cursor:pointer}.bk-option:hover{background:#edf6f1}.bk small{line-height:1.55}.bk a{text-decoration:none}.bk-pop{border:none;border-radius:22px;padding:24px;width:min(410px,90vw);color:#194c40}.bk-pop::backdrop{background:#123d3659}.bk-pop p{line-height:1.5}.bk-pop button{margin:4px}
 </style><main class="bk"><div class="eyebrow">LÄSNING · A1–A2</div><h1>Libros</h1>
 <section class="card"><div class="eyebrow">På svenska! 1 · Lärobok · pág. ${p}</div><p><select aria-label="Elegir lectura" style="max-width:100%;width:100%;padding:12px;border-radius:12px;background:#edf5ef;color:#194c40" id="bk-select">${chapters.map(([name],j)=>`<option value="${j+1}" ${j+1===bkNum?"selected":""}>${j+1} · ${name}${data&&db.settings.readPS[j+1]?.at===(j===6?7:data[j].length)?" ✓":""}</option>`).join("")}</select></p><h2>${title}</h2>
 <small>Ulla Göransson y Mai Parada · Folkuniversitetets förlag · Selección de lecturas</small>
 <p class="bk-tools"><a class="btn btn-sm btn-soft" href="https://pasvenska123.se/pa-svenska-1/ljud/larobokens-texter/avsnitt-${bkNum}${[1,6,9,12].includes(bkNum)?"-del-1":""}/" target="_blank" rel="noopener">♫ Escuchar · pista ${tr} ↗</a>${bkBtn('read','Leer')}${bkBtn('quiz','Ejercicios · '+i+'/'+qs.length)}${s.words.length?bkBtn('review','Repasar palabras · '+s.words.length):''}</p>
 ${review&&w?`<div class="eyebrow">MI VOCABULARIO · ${(s.card||0)+1} / ${s.words.length}</div><h2>${bkE(w.key||w.t)}</h2><details><summary>Ver significado</summary><p>${bkE(w.sense)} · <b>${bkE(w.base)}</b></p></details><br>${bkBtn('again','Otra vez')}${bkBtn('known','Me la sé','btn-primary')}`:
 s.mode==='quiz'?`<progress value="${i}" max="${qs.length}"></progress>${i?'<p><b>'+(last?'✓ Rätt!':'Repasa este punto')+'</b> · '+qs[i-1][3]+'</p>':''}
 ${q?`<h2>${q[0]}</h2>${i===qs.length-1?'<p>'+[...s.order].map((x,z)=>(z+1)+'. '+q[1][x]).join('<br>')+'</p>'+bkBtn('reset','Deshacer orden'):''}${q[1].map((o,j)=>i===qs.length-1&&s.order.includes(j)?'':'<button class="bk-option" data-bk="answer'+j+'">'+o+'</button>').join('')}`:'<h2>'+s.answers.filter(Boolean).length+' / '+qs.length+' correctas</h2>'+bkBtn('retry','Repetir ejercicios')}`:
 raw?`${s.at&&s.at<ps.length?'<p>'+bkBtn('resume','Continuar en el párrafo '+(s.at+1))+'</p>':''}<small>Toca una palabra para consultar su significado.</small><progress max="${ps.length}" value="${s.at}"></progress>
 ${ps.map((p,j)=>'<p lang="sv" id="bk-p'+j+'">'+p+'</p>'+bkBtn('mark'+j,j<s.at?'✓ Leído':'Marcar hasta aquí')).join('')}<p>${bkBtn('quiz','Practicar comprensión →','btn-primary')}</p>`:
 '<p>Abre <b>Sveko-Pa-svenska-1.json</b> una vez en este navegador. El texto se guarda en este dispositivo. Cada perfil conserva su avance.</p><label class="btn btn-primary">Abrir lectura<input type="file" id="bk-import" accept=".json" hidden></label>'}
 </section></main>`
}
document.addEventListener('change',async ev=>{
 if(ev.target.id==='bk-select'){bkNum=Number(ev.target.value);db.settings.readLast=bkNum;bkSave();return}
 if(ev.target.id!=='bk-import')return;
 const f=ev.target.files[0];if(!f)return;
 try{
 if(f.size>50000)throw Error();const raw=(await f.text()).trim().replace(/\r/g,'');
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
 if(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')!=='d233325a6894dd16dd74e35ab4f76f14c03b3c44181f6cb849003a969c38d146')throw Error();
 localStorage.setItem(bookLocal,raw);if(page==='books')render()
 }catch{toast('No se pudo abrir la lectura. Selecciona Sveko-Pa-svenska-1.json.')}
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-bk],[data-bk-word]');if(!b||page!=='books')return;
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
