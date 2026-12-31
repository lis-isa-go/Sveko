/* Sveko · Repaso de verbos de la tabla entregada.
   Ejercicios: tabla de formas, huecos contextuales y mezcla.
   Estado por nivel y perfil en grammarProgress/grammarSessions ya sincronizados.
*/
const VERB_DATA=window.SVEKO_VERB_BANK||{verbs:[],contexts:[]};
// Add the B1 lexical conjugations without changing any existing verb IDs.
const B1_VERB_LEMMAS=new Set();
const B1_VERB_ROWS=[],B1_VERB_CONTEXTS=[];
for(const w of window.SVEKO_B1_WORDS||[]){
 if(w.duplicateOf||w.pos!=='verb'||!w.verbForms?.length)continue;B1_VERB_LEMMAS.add(w.sv);
 let row=(VERB_DATA.verbs||[]).find(v=>v.infinitive===w.sv);
 if(!row){const [imperative,present,past,supine]=w.verbForms;row={id:'kb1-'+w.kellyId,infinitive:w.sv,imperative,present:[present],past:[past],supine:[supine],spanish:w.es,note:'Kelly B1',special:false,kellyB1:true};B1_VERB_ROWS.push(row)}
 const ex=w.example;if(!ex?.sentence||!ex.translation)continue;
 const fs=[['infinitive',[row.infinitive]],['present',row.present],['past',row.past],['supine',row.supine]];
 for(const [form,values] of fs){for(const value of values||[]){if(!value||value==='—')continue;const low=ex.sentence.toLocaleLowerCase('sv-SE'),v=value.toLocaleLowerCase('sv-SE'),i=low.indexOf(v);if(i<0||low.lastIndexOf(v)!==i||/\p{L}/u.test(low[i-1]||'')||/\p{L}/u.test(low[i+v.length]||''))continue;
   B1_VERB_CONTEXTS.push({id:'kb1c-'+w.kellyId+'-'+form,verbId:row.id,verb:row.infinitive,form,sentence:ex.sentence.slice(0,i)+'_____'+ex.sentence.slice(i+v.length),translation:ex.translation,hint:row.infinitive,why:'',bookBasic:true,kellyB1:true});break;
  }if(B1_VERB_CONTEXTS.at(-1)?.id.startsWith('kb1c-'+w.kellyId+'-'))break;}
}
const VERB_FIELDS=['infinitive','imperative','present','past','supine'];
const VERB_LABELS={infinitive:'Infinitiv',imperative:'Imperativ',present:'Presens',past:'Preteritum',supine:'Supinum'};
function verbRows(){return [...(VERB_DATA.verbs||[]),...B1_VERB_ROWS]}
function verbStudyRows(){return activeLevel==='B1'?verbRows().filter(v=>B1_VERB_LEMMAS.has(v.infinitive)):verbRows().filter(v=>!v.kellyB1)}
function verbContexts(){return [...(VERB_DATA.contexts||[]),...B1_VERB_CONTEXTS]}
const VERB_BY_ID=new Map(verbRows().map(v=>[v.id,v]));
const ACTIVE_VERB_CONTEXTS=verbContexts().filter(x=>!x.retired);
function activeVerbContexts(){return ACTIVE_VERB_CONTEXTS}
function verbFind(id){return VERB_BY_ID.get(id)||null}
let selectedVerbSession=null;
function verbSession(level=activeLevel){return selectedVerbSession?.scope===activeProfile+'|'+level&&page==='verb-drill'?selectedVerbSession:db.grammarSessions?.['verbs-'+level]||null}
function isBookVerb(row){return /^v\d+$/.test(row.id)}
function verbPracticeContexts(row,expressions=false){return activeVerbContexts().filter(x=>(!x.kellyB1||activeLevel==='B1')&&x.verbId===row.id&&verbForms(row,x.form).length&&(isBookVerb(row)?(expressions?x.bookBasic===false:x.bookBasic===true):!expressions))}
function verbExerciseKey(q){return 'verb-exercise:'+q.kind+':'+q.id+(q.kind==='table'?':'+[...(q.hidden||[])].sort().join(','):'')}
function verbExerciseRecord(q){return verbRecords()[verbExerciseKey(q)]}
function verbExerciseEligible(q,includeMastered=false){return includeMastered||!verbExerciseRecord(q)?.archived}
function verbPriority(q,now=NOW()){
 const r=verbExerciseRecord(q);
 if(r?.archived)return 4;
 if(r&&Number(r.due)<=now)return 0;
 if(!r)return 1;
 return 2;
}
function verbOrderPool(pool){
 const groups=[[],[],[],[],[]],now=NOW();
 for(const q of shuffle([...pool]))groups[verbPriority(q,now)].push(q);
 // Randomize within each due/new/future tier, interleaving verbs to avoid clusters.
 return groups.flatMap(items=>{
  const by=new Map();for(const q of items){if(!by.has(q.verbId))by.set(q.verbId,[]);by.get(q.verbId).push(q)}
  const queues=shuffle([...by.values()]),out=[];while(queues.some(x=>x.length))for(const x of queues)if(x.length)out.push(x.shift());return out;
 });
}
function verbFirstKey(kind,custom){return 'sveko-verb-first-v1:'+([typeof authUser!=='undefined'?authUser?.id||'':'',activeProfile,activeLevel,custom?'custom':'normal',kind].join('|'))}
function verbFreshOrder(pool,kind,custom){
 const out=verbOrderPool(pool),key=verbFirstKey(kind,custom);
 try{const prev=localStorage.getItem(key);if(out.length>1&&verbExerciseKey(out[0])===prev){
  // Prefer another item of the same priority, but do not repeat the opening exercise when alternatives exist.
  let i=out.findIndex((q,j)=>j>0&&verbPriority(q)===verbPriority(out[0])&&verbExerciseKey(q)!==prev);
  if(i<0)i=out.findIndex((q,j)=>j>0&&verbExerciseKey(q)!==prev);
  if(i>0)[out[0],out[i]]=[out[i],out[0]];
 }}catch(e){}
 return out;
}
function verbRememberFirst(questions,kind,custom){if(questions.length)try{localStorage.setItem(verbFirstKey(kind,custom),verbExerciseKey(questions[0]))}catch(e){}}
function selectedVerbPool(ids,kind='context',includeMastered=false){
 const rows=[...new Set(ids)].map(verbFind).filter(Boolean),groups=new Map();
 for(const v of rows){
  if(kind!=='table')for(const x of verbPracticeContexts(v,kind==='expressions')){
   const key=x.form;if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push({kind:'context',id:x.id,verbId:v.id});
  }
  if(kind!=='context'&&kind!=='expressions')for(const f of verbDrillFields(v).filter(f=>f!=='infinitive')){
   if(!groups.has('table-'+f))groups.set('table-'+f,[]);
   groups.get('table-'+f).push({kind:'table',id:v.id,verbId:v.id,hidden:[f]});
  }
 }
 // Alternate grammatical forms, rotating verbs within each form before repeating a verb.
 const queues=[...groups.values()].map(items=>{
  const byVerb=new Map();for(const item of shuffle([...items])){if(!byVerb.has(item.verbId))byVerb.set(item.verbId,[]);byVerb.get(item.verbId).push(item)}
  const lists=shuffle([...byVerb.values()]),out=[];while(lists.some(x=>x.length))for(const list of lists)if(list.length)out.push(list.shift());return out;
 });
 const out=[];while(queues.some(x=>x.length))for(const queue of queues)if(queue.length)out.push(queue.shift());return verbFreshOrder(out.filter(q=>verbExerciseEligible(q,includeMastered)),kind,true);
}
let selectedVerbConfig=null;
function startSelectedVerbs(ids,kind='context'){
 const all=selectedVerbPool(ids,kind,true);let pool=all.filter(q=>verbExerciseEligible(q));
 if(!all.length){toast('No hay ejercicios compatibles con esta selección.');return}
 const mastered=all.length-pool.length;
 selectedVerbConfig={ids:[...ids],kind,pool,scope:activeProfile+'|'+activeLevel};
 const old=document.getElementById('selectedVerbSetup');if(old)old.remove();
 const dialog=document.createElement('dialog');dialog.id='selectedVerbSetup';dialog.style.cssText='width:min(430px,90vw);border:1px solid #dfe7df;border-radius:20px;padding:24px;background:#f9faf6;color:#194b3d;box-shadow:0 12px 50px #0002';
 dialog.innerHTML='<form method="dialog"><h2 style="margin:0 0 8px">'+(kind==='expressions'?'Partikelverb y expresiones':'Tu repaso de verbos')+'</h2><p class="muted small">'+ids.length+' verbos seleccionados · '+pool.length+' ejercicios distintos disponibles</p><div id="verbMasteredOption" style="margin-bottom:10px">'+(mastered?'<label class="muted small" style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="verbIncludeMastered" '+(false?'checked':'')+'> Incluir ejercicios dominados ('+mastered+')</label>':'')+'</div><label for="selectedVerbCount" class="muted small">¿Cuántos ejercicios quieres hacer?</label><div style="display:flex;gap:8px;align-items:center;margin:12px 0"><input class="field" id="selectedVerbCount" type="number" min="1" max="'+pool.length+'" value="'+Math.min(10,pool.length)+'" required style="width:110px"> / '+pool.length+'</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px">'+[10,20,50,100,200].filter(n=>n<=pool.length).map(n=>'<button type="button" class="btn btn-sm btn-soft" data-verb-count="'+n+'">'+n+'</button>').join('')+'<button type="button" class="btn btn-sm btn-soft" data-verb-count="'+pool.length+'">Todos</button></div><div class="answer-actions"><button class="btn btn-dark" value="start">Empezar →</button><button type="button" class="btn btn-plain" data-verb-cancel>Cancelar</button></div></form>';
 document.body.appendChild(dialog);
 dialog.querySelector('#verbIncludeMastered')?.addEventListener('change',e=>{pool=e.target.checked?all:all.filter(q=>verbExerciseEligible(q));selectedVerbConfig.pool=pool;const input=dialog.querySelector('#selectedVerbCount');input.max=pool.length;input.value=pool.length?Math.max(1,Math.min(Number(input.value)||10,pool.length)):0;input.nextSibling.textContent=' / '+pool.length;dialog.querySelectorAll('[data-verb-count]').forEach(b=>{if(b.textContent==='Todos')b.dataset.verbCount=pool.length;b.disabled=Number(b.dataset.verbCount)>pool.length||!pool.length});dialog.querySelector('[value="start"]').disabled=!pool.length;dialog.querySelector('p').textContent=ids.length+' verbos seleccionados · '+pool.length+' ejercicios distintos disponibles'});
 dialog.addEventListener('click',e=>{const b=e.target.closest('[data-verb-count]');if(b)dialog.querySelector('input').value=b.dataset.verbCount;if(e.target.closest('[data-verb-cancel]'))dialog.close('cancel')});
 dialog.addEventListener('close',()=>{const n=Number(dialog.querySelector('input').value),go=dialog.returnValue==='start';dialog.remove();if(go&&Number.isInteger(n)&&n>=1&&n<=pool.length&&selectedVerbConfig?.scope===activeProfile+'|'+activeLevel){
  const questions=verbFreshOrder(pool,kind,true).slice(0,n);verbRememberFirst(questions,kind,true);selectedVerbSession={scope:activeProfile+'|'+activeLevel,custom:true,kind,questions,index:0,answered:false,isCorrect:null,corrected:false,inputs:{},graded:{},startedAt:NOW()};navigate('verb-drill');
 }});
 if(!pool.length){dialog.querySelector('#selectedVerbCount').value=0;dialog.querySelector('[value="start"]').disabled=true;dialog.querySelectorAll('[data-verb-count]').forEach(b=>b.disabled=true)}
 dialog.showModal();
}
function verbCurrent(){
 const st=verbSession();if(!st||!Array.isArray(st.questions)||st.index>=st.questions.length)return null;
 const q=st.questions[st.index];if(!q)return null;
 const row=verbFind(q.verbId);if(!row)return null;
 // Las sesiones iniciadas antes del cambio pueden contener «infinitive» como hueco.
 // Lo hacemos visible sin borrar la sesión ni ningún avance.
 if(q.kind==='table'&&!st.answered&&Array.isArray(q.hidden)&&q.hidden.includes('infinitive')){
  q.hidden=q.hidden.filter(f=>f!=='infinitive');
  if(!q.hidden.length){
   const available=verbDrillFields(row).filter(f=>f!=='infinitive');
   if(available.length)q.hidden=[available[0]];
  }
  save();
 }
 const context=q.kind==='context'?verbContexts().find(c=>c.id===q.id):null;
 if(q.kind==='context'&&!context)return null;
 return {...q,row,context};
}
function verbForms(row,field){
 if(!row)return [];
 const value=row[field];
 if(field==='infinitive')return row.infinitive==='—'?[]:[row.infinitive];
 if(field==='imperative')return row.imperative?[row.imperative]:[];
 if(field==='supine'){
  if(row.special)return [];
  return (value||[]).flatMap(f=>['har '+f,f]);
 }
 if(field==='past'&&row.infinitive==='vara tvungen')return ['var tvungen','måste'];
 if(field==='present'&&row.infinitive==='vara tvungen')return ['måste'];
 return Array.isArray(value)?value:[];
}
function verbDisplay(row,field){
 const forms=verbForms(row,field);
 if(field==='supine')return (row.supine||[]).join(' / ')||'—';
 return forms.length?forms.join(' / '):'—';
}
function verbDrillFields(row){return VERB_FIELDS.filter(f=>verbForms(row,f).length&&!(row.special&&f==='infinitive'&&row.infinitive==='vara tvungen'))}
function verbMakeTable(row){
 // El presente aparece grande en la cabecera; nunca lo pedimos otra vez como hueco.
 const fields=verbDrillFields(row).filter(f=>f!=='present');
 const count=Math.max(1,Math.min(3,fields.length>1?fields.length-1:fields.length));
 const hidden=shuffle([...fields]).slice(0,count);
 return {kind:'table',id:row.id,verbId:row.id,hidden};
}
function verbRecords(){return grammarRecords()}
function verbRecord(row){return verbRecords()['verb:'+row.id]}
function verbDueCount(){
 const now=NOW();
 return verbStudyRows().filter(v=>{
  const questions=verbPracticeContexts(v).map(x=>({kind:'context',id:x.id,verbId:v.id})).concat(verbDrillFields(v).filter(f=>f!=='infinitive').map(f=>({kind:'table',id:v.id,verbId:v.id,hidden:[f]})));
  return questions.some(q=>verbExerciseEligible(q)&&verbPriority(q,now)<=1);
 }).length;
}
function verbSelectQuestions(kind){
 const rows=verbStudyRows(),pool=[];
 for(const v of rows){
  if(kind!=='table')for(const x of verbPracticeContexts(v))pool.push({kind:'context',id:x.id,verbId:v.id});
  if(kind!=='context')for(const field of verbDrillFields(v).filter(f=>f!=='infinitive'))pool.push({kind:'table',id:v.id,verbId:v.id,hidden:[field]});
 }
 const ordered=verbFreshOrder(pool.filter(q=>verbExerciseEligible(q)),kind,false),out=[],seen=new Set();
 // Preserve due priority and favor diversity, including both modes in a mixed session.
 for(const tier of [0,1,2,3,4]){
  const list=ordered.filter(q=>verbPriority(q)===tier);
  if(out.length===0&&ordered.length&&verbPriority(ordered[0])!==tier&&tier<verbPriority(ordered[0]))continue;
  for(const q of list)if(!seen.has(q.verbId)&&out.length<10){out.push(q);seen.add(q.verbId)}
  if(out.length>=10)break;
 }
 // Honor the non-repeating first item even when it needed to move across priority tiers.
 if(ordered.length&&out.length&&verbExerciseKey(ordered[0])!==verbExerciseKey(out[0])){
  const at=out.findIndex(q=>verbExerciseKey(q)===verbExerciseKey(ordered[0]));
  if(at>=0)[out[0],out[at]]=[out[at],out[0]];else out[0]=ordered[0];
 }
 const keys=new Set(out.map(verbExerciseKey));for(const q of ordered)if(out.length<10&&!keys.has(verbExerciseKey(q))){out.push(q);keys.add(verbExerciseKey(q))}
 return out;
}
function startVerbs(kind='mixed',force=false){
 selectedVerbSession=null;
 if(!['table','context','mixed'].includes(kind))kind='mixed';
 const existing=verbSession();
 if(!force&&existing?.questions?.length&&existing.index<existing.questions.length&&existing.kind===kind){
  navigate('verb-drill');return
 }
 const questions=verbSelectQuestions(kind);
 if(!questions.length){toast('Todavía no hay ejercicios de verbos disponibles.');return}
 verbRememberFirst(questions,kind,false);db.grammarSessions||={};
 db.grammarSessions['verbs-'+activeLevel]={
  kind,questions,index:0,answered:false,isCorrect:null,corrected:false,inputs:{},
  graded:{},startedAt:NOW()
 };
 save();navigate('verb-drill');
}
function verbEqual(typed,options){
 const input=normSwedish(typed);
 return !!input&&options.some(v=>normSwedish(v)===input);
}
const SVEKO_CONTEXT_SYNONYMS=[
 {a:['studera','studera','studerar','studerade','studerat'],b:['plugga','plugga','pluggar','pluggade','pluggat'],sense:/\b(?:estudi\w*|prepar\w* (?:el|un) examen|aprend\w* sueco)\b/i,exclude:/\b(?:estudio de investigación|investig\w*|observar|examinar|analizar)\b/i},
 {a:['arbeta','arbeta','arbetar','arbetade','arbetat'],b:['jobba','jobba','jobbar','jobbade','jobbat'],sense:/\btrabaj\w*\b/i},
 {a:['prata','prata','pratar','pratade','pratat'],b:['tala','tala','talar','talade','talat'],sense:/\bhabl\w*\b/i},
 {a:['börja','börja','börjar','började','börjat'],b:['starta','starta','startar','startade','startat'],sense:/\b(?:empez\w*|comenz\w*|inici\w*)\b/i,context:/^\s+(?:mötet|kursen|projektet|arbetet|lektionen)\b/i},
 {a:['köpa','köp','köper','köpte','köpt'],b:['inhandla','inhandla','inhandlar','inhandlade','inhandlat'],sense:/\bcompr\w*\b/i,context:/^\s+(?:mat|grönsaker|kläder|en jacka|en vinterjacka|ingredienser)\b/i},
 {a:['kolla','kolla','kollar','kollade','kollat'],b:['kontrollera','kontrollera','kontrollerar','kontrollerade','kontrollerat'],sense:/\b(?:comprob\w*|verific\w*|revis\w*|consult\w*)\b/i,context:/^\s+(?:att|om|biljetten|adressen|uppgifterna|tiderna|schemat)\b/i},
 {a:['gilla','gilla','gillar','gillade','gillat'],b:['tycka om','tyck om','tycker om','tyckte om','tyckt om'],sense:/\bgust\w*\b/i},
 {a:['hjälpa','hjälp','hjälper','hjälpte','hjälpt'],b:['assistera','assistera','assisterar','assisterade','assisterat'],sense:/\b(?:ayud\w*|asist\w*)\b/i,context:/^\s+(?:patienten|läkaren|sjuksköterskan|kirurgen)\b/i}
];

const SVEKO_USAGE_TIPS=[[["gäller ej","gäller inte","ej"],"Negación en carteles · På svenska! 1, p. 119",[["ej","Gäller ej cykel.","No se aplica a las bicicletas."],["inte","Gäller inte cykel.","No se aplica a las bicicletas."]],"Ej equivale a inte y se usa especialmente en señales y textos formales. Inte es la negación habitual al hablar."],[["matlagning","matlagningen","kök","köket"],"Cocinar o lugar",[["matlagning","Matlagning är roligt.","Cocinar es divertido."],["ett kök","Vi har ett litet kök.","Tenemos una cocina pequeña."]],"Matlagning es la actividad de preparar comida; kök es la habitación."],[["toppen","inget vidare","hemsk","urdålig","botten"],"Valorar una experiencia · På svenska! 1, p. 116",[["toppen / jättebra","Toppen!","¡Genial!"],["ganska bra","Ganska bra.","Bastante bien."],["så där","Så där.","Regular."],["inget vidare","Inget vidare.","Nada del otro mundo."],["hemsk / urdålig / botten","Botten.","Fatal."]],"Escala de valoración informal del libro: de muy positiva a muy negativa."],[["alla","nästan alla","de flesta","en del","ett par","nästan inga"],"De todos a ninguno · På svenska! 1, p. 102",[["alla","100 %","Todos"],["nästan alla / de flesta","casi todos / la mayoría","Cantidad alta"],["några / en del / ett par","algunos / una parte / un par","Cantidad parcial"],["nästan inga / inga","casi ninguno / ninguno","Cantidad baja o nula"]],"Son cantidades aproximadas, salvo todos y ninguno. Ett par suele indicar dos o unos pocos."],[["åt mig","till mig"],"Beneficiario o destinatario · På svenska! 1, p. 87",[["åt mig","Kan ni beställa en taxi åt mig?","¿Pueden pedirme un taxi?","benefit"],["till mig","Kom till mig.","Ven a mí.","toward"]],"Åt mig: en mi beneficio. Till mig: hacia mí o para mí como destinatario."],[["får jag be dig att","skulle du vilja","skulle du kunna","var snäll och","be om"],"Pedir algo con educación · På svenska! 1, p. 118",[["kan du","Kan du stänga fönstret?","¿Puedes cerrar la ventana?"],["var snäll och","Var snäll och stäng fönstret!","Por favor, cierra la ventana."],["skulle du kunna","Skulle du kunna stänga fönstret?","¿Podrías cerrar la ventana?"],["får jag be dig att","Får jag be dig att stänga fönstret?","¿Puedo pedirte que cierres la ventana?"]],"Skulle du kunna y får jag be dig att son fórmulas corteses. Tras un verbo modal va infinitivo sin att; tras be dig va att."],[["förrän","tills"],"Hasta que · På svenska! 1, pp. 108, 117",[["tills","Vila tills du är feberfri.","Descansa hasta que ya no tengas fiebre."],["inte … förrän","Våra fester brukar inte börja förrän klockan 23.","Nuestras fiestas no suelen empezar hasta las 23."]],"Tills marca el límite de una acción; inte … förrän indica que algo no sucede antes de ese momento."],[["värka","värker","svida","svider","klia","kliar","svullen","svullet","svullna","göra ont","gör ont"],"Describir síntomas · På svenska! 1, p. 111",[["värker","Det värker i handen.","Me duele la mano de forma persistente."],["svider","Det svider i halsen.","Me escuece la garganta."],["kliar","Det kliar.","Me pica."],["svullen","Foten är alldeles svullen.","El pie está completamente hinchado."]],"Värker: dolor persistente; svider: escozor; kliar: picor; svullen: hinchazón."],[["känna sig","känner sig","ta av sig","sätta sig","sätta sig ner","koncentrera sig","lägga sig","vila sig"],"Verbos reflexivos · På svenska! 1, p. 109",[["sig","Daniel känner sig sjuk.","Daniel se siente enfermo."],["dig","Kan du ta av dig kläderna?","¿Puedes quitarte la ropa?"],["er","Ni kan sätta er där.","Podéis sentaros allí."],["mig","Jag kan inte koncentrera mig i dag.","Hoy no puedo concentrarme."],["oss","Vi lägger oss alltid tidigt.","Siempre nos acostamos temprano."]],"Jag → mig; du → dig; han/hon → sig; vi → oss; ni → er; de → sig."],[["lagom","för liten","lite för liten","för stor","för bred","för mörk"],"Tamaño adecuado · På svenska! 1, p. 107",[["för liten","Jackan är för liten.","La chaqueta es demasiado pequeña."],["lagom","Jackan är lagom stor.","La chaqueta tiene el tamaño adecuado."],["för stor","Jackan är för stor.","La chaqueta es demasiado grande."]],"För + adjetivo expresa exceso; lite för significa un poco demasiado."],[["hur länge","när","för sedan","om","under"],"Duración o momento · På svenska! 1, p. 99",[["hur länge","Hur länge stannar ni i Sverige?","¿Cuánto tiempo os quedáis en Suecia?"],["i / under","I tre veckor. Under tre veckor.","Durante tres semanas."],["för … sedan","För ett år sedan.","Hace un año."],["om","Om en vecka.","Dentro de una semana."]],"Hur länge pregunta por duración; när, por el momento. Para el pasado, för … sedan; para el futuro, om."],[["varandra","pussas","pussa","pussar","kramas","krama","kramar","skiljas åt"],"Verbos recíprocos · På svenska! 1, p. 85",[["varandra","De pussar varandra.","Se besan el uno al otro."],["-s","De pussas.","Se besan."]],"Verbo + varandra y determinadas formas en -s expresan una acción mutua: pussar varandra = pussas, träffar varandra = träffas, ser varandra = ses. No toda -s es recíproca."],[["var","vart","där","dit"],"Ubicación o destino · På svenska! 1, p. 83",[["var / där","Var bor Daniel? Åsa bor också där.","¿Dónde vive Daniel? Åsa también vive allí.","place"],["vart / dit","Vart vill du åka på semester? Vill du också åka dit?","¿Adónde quieres ir de vacaciones? ¿Tú también quieres ir allí?","toward"]],"Var y där indican ubicación; vart y dit indican destino."],[["kunna","kan","kunde","kunnat","få","får","fick","fått"],"Capacidad o permiso · På svenska! 1, p. 74",[["kan","Kan du spela trumpet?","¿Sabes tocar la trompeta?"],["får","Jag får inte spela hemma när mina föräldrar tittar på tv.","No tengo permiso para tocar en casa cuando mis padres ven la televisión."]],"Kan expresa capacidad o posibilidad; får, permiso. Får también tiene otros significados."],[["därför att","för","eftersom","därför"],"Causa y orden de palabras · På svenska! 1, pp. 73, 114",[["för","Han kan inte komma till skolan i dag, för han är inte frisk.","No puede venir a clase hoy porque no está bien."],["därför att / eftersom","Han kan inte komma till skolan i dag därför att han inte är frisk.","No puede venir a clase hoy porque no está bien."],["eftersom","Eftersom han inte är frisk, kan han inte komma till skolan i dag.","Como no está bien, no puede venir a clase hoy."],["därför","Han är sjuk. Därför stannar han hemma.","Está enfermo. Por eso se queda en casa."]],"För une oraciones principales; därför att y eftersom introducen subordinadas (inte antes del verbo). Därför expresa consecuencia, no causa."],[["före","innan","förr","förra","förre"],"Antes o antiguamente",[["förr","Förr bodde jag i Sverige.","Antes vivía en Suecia."],["förra / förre","Förra veckan var jag ledig.","La semana pasada tenía libre."],["före","Vi ses före lunch.","Nos vemos antes de comer."],["innan","Ring mig innan du går.","Llámame antes de irte."]],"Förr → Una época pasada, en contraste con ahora.\nFörra / förre → El anterior o pasado (förra veckan = la semana pasada; förre puede referirse a un hombre).\nFöre → Antes de algo: un sustantivo, una hora o un acontecimiento.\nInnan → Antes de que suceda algo (sujeto + verbo); también puede ir delante de un sustantivo."],[["hem","hemma"],"Casa",[["hem","Jag går hem.","Voy a casa.","homeIn"],["hemma","Jag är hemma.","Estoy en casa.","homeStay"]],"Hem indica destino; hemma, ubicación."],[["fram","framme"],"Movimiento o llegada",[["fram","Gå fram!","¡Ve hacia delante!","forward"],["framme","Vi är framme.","Hemos llegado.","arrived"]],"Fram indica dirección; framme, llegada o ubicación."],[["tycka","tyck","tycker","tyckte","tyckt","anse","anser","ansåg","ansett","tro","tror","trodde","trott","anta","antar","antog","antagit","tänka","tänk","tänker","tänkte","tänkt"],"Opinión o suposición · På svenska! 1, p. 84",[["tycker","Jag tycker att filmen är bra.","Opino que la película es buena."],["tror","Jag tror att det regnar imorgon.","Creo que mañana lloverá."],["tänker på","Jag tänker på dig.","Pienso en ti."],["tänker","Jag tänker resa.","Tengo intención de viajar."],["anser","Jag anser att det är viktigt.","Considero que es importante."],["antar","Jag antar att du är hemma.","Supongo que estás en casa."]],"Tycka: opinión o valoración; tro: creencia o suposición; tänka på: pensar en; tänka + infinitivo: tener intención. Anse es una opinión más formal y anta expresa un supuesto. Tycka om significa gustar."],[["sin","sitt","sina","hans","hennes"],"¿De quién es?",[["sin / sitt / sina","Anna tar sin väska.","Anna coge su propio bolso."],["hans / hennes","Anna tar hans väska.","Anna coge el bolso de él."]],"Sin/sitt/sina remiten al sujeto de tercera persona (han, hon, hen, den, det, de) de la misma sats, concuerdan con lo poseído y no pueden formar parte de su sujeto. Hans/hennes/hens/dess/deras pueden estar en sujeto o complemento; en un complemento se usan si el dueño es distinto del sujeto de esa sats. Hennes bil är ny (correcto); Sin bil är ny (incorrecto)."],[["någon","något","några","ingen","inget","inga"],"Género y número",[["en","någon / ingen penna","Algún / ningún bolígrafo"],["ett","något / inget problem","Algún / ningún problema"],["plural","några / inga frågor","Algunas / ninguna pregunta"]],"Elige la forma según el género y número del sustantivo."],[["de","dem"],"Sujeto u objeto",[["de","De ser mig.","Ellos me ven."],["dem","Jag ser dem.","Los veo."]],"De = sujeto; dem = objeto. Dom es habitual en el habla."],[["sedan","efter","efteråt"],"Desde, después de, después",[["sedan","sedan i måndags","Desde el lunes"],["efter","efter lektionen","Después de la clase"],["efteråt","Vi fikar efteråt.","Tomamos café después."]],"Sedan también significa luego; efteråt funciona sin complemento."],[["studera","studerar","studerade","studerat","plugga","pluggar","pluggade","pluggat"],"Estudiar",[["studera","Jag studerar medicin.","Estudio medicina."],["plugga","Jag pluggar inför tentan.","Estudio para el examen."]],"Pluggar es coloquial; studerar es neutro y también puede significar examinar."],[["arbeta","arbetar","arbetade","arbetat","jobba","jobbar","jobbade","jobbat"],"Trabajar",[["arbeta","Jag arbetar på ett sjukhus.","Trabajo en un hospital."],["jobba","Jag jobbar i morgon.","Trabajo mañana."]],"Jobbar es cotidiano; arbetar es más neutro."],[["prata","pratar","pratade","pratat","tala","talar","talade","talat"],"Hablar",[["prata","Vi pratar med varandra.","Hablamos entre nosotros."],["tala","Hon talar svenska.","Ella habla sueco."]],"Pratar es conversacional. Talar también aparece en talar om = contar."],[["börja","börjar","började","börjat","starta","startar","startade","startat"],"Empezar",[["börja","börja läsa","Empezar a leer"],["starta","starta bilen","Arrancar el coche"]],"Börjar + infinitivo; startar suele indicar poner algo en marcha."],[["kolla","kollar","kollade","kollat","kontrollera","kontrollerar","kontrollerade","kontrollerat"],"Comprobar",[["kolla","Kolla på bilden.","Mira la imagen."],["kontrollera","Kontrollera adressen.","Comprueba la dirección."]],"Kollar es coloquial y también significa mirar."],[["gilla","gillar","gillade","gillat","tycka om","tycker om","tyckte om","tyckt om"],"Gustar",[["gilla","Jag gillar musik.","Me gusta la música."],["tycka om","Jag tycker om musik.","Me gusta la música."]],"Om es obligatorio en la expresión tycker om."],[["måste","behöva","behöver","behövde","behövt"],"Obligación o necesidad",[["måste","Du måste vila.","Tienes que descansar."],["behöver","Du behöver vila.","Necesitas descansar."]],"Måste expresa obligación; behöver, necesidad."],[["här","hit","där","dit"],"Rumsadverb · lugar y destino",[["här","Jag är här.","Estoy aquí.","place"],["hit","Kom hit!","¡Ven aquí!","toward"],["där","Jag är där.","Estoy allí.","far"],["dit","Gå dit!","¡Ve allí!","away"]],"Var? → här/där. Vart? → hit/dit."],[["in","inne"],"Rumsadverb · dirección o lugar",[["in","Gå in!","¡Entra!","enter"],["inne","Vi är inne.","Estamos dentro.","inside"]],"Vart? → in · Var? → inne"],[["ut","ute"],"Rumsadverb · dirección o lugar",[["ut","Gå ut!","¡Sal!","exit"],["ute","Vi är ute.","Estamos fuera.","outside"]],"Vart? → ut · Var? → ute"],[["upp","uppe"],"Rumsadverb · dirección o lugar",[["upp","Gå upp!","¡Sube!","up"],["uppe","Hon är uppe.","Está arriba.","high"]],"Vart? → upp · Var? → uppe"],[["ner","nere","ned"],"Rumsadverb · dirección o lugar",[["ner","Gå ner!","¡Baja!","down"],["nere","Han är nere.","Está abajo.","low"]],"Vart? → ner · Var? → nere"],[["bort","borta"],"Rumsadverb · dirección o lugar",[["bort","Gå bort från dörren.","Aléjate de la puerta.","away"],["borta","Hon är borta.","Ella está ausente.","absent"]],"Vart? → bort · Var? → borta"],[["härifrån","därifrån","varifrån","hemifrån","inifrån","utifrån","uppifrån","nerifrån","nedifrån","framifrån","bakifrån"],"Varifrån? · procedencia",[["härifrån / därifrån","Jag kommer härifrån.","Soy de aquí.","origin"],["hemifrån","Jag jobbar hemifrån.","Trabajo desde casa.","homeOut"],["inifrån / utifrån","Vi ser det utifrån.","Lo vemos desde fuera.","origin"]],"Från expresa origen: ¿desde dónde?"],[["liten","litet","lilla","små","lite","mindre","minst","minsta","få","färre","färst"],"Pequeño, poco y pocos",[["liten / litet / små","liten – mindre – minst","Pequeño – más pequeño – el más pequeño"],["lite","lite – mindre – minst","Poco – menos – lo mínimo"],["få","få – färre – färst","Pocos – menos – el menor número"]],"Små es el plural de liten, no un comparativo. En liten bil, ett litet hus, små hus; lite vatten, färre frågor."],[["mycket","många","mer","mera","mest","fler","flera","flest"],"Mucho y muchos",[["mycket","mycket – mer – mest","Mucho – más – lo máximo"],["många","många – fler – flest","Muchos – más – el mayor número"]],"Mer vatten, fler frågor. Mycket para cantidad; många para número."],[["än"],"Komparativ · comparación",[["-are / -re","Hon är äldre än jag.","Ella es mayor que yo."],["mer","mer intressant än ...","más interesante que..."]],"Después del comparativo utiliza än (que)."],[["mer intressant","mest intressant"],"Komparativ och superlativ",[["positiv","intressant","interesante"],["komparativ","mer intressant","más interesante"],["superlativ","mest intressant","el más interesante"]],"Muchos adjetivos largos y participios usan mer/mest."],[["bra","bättre","bäst","bästa"],"Positiv · komparativ · superlativ",[["Positiv","bra","bueno / bien"],["Komparativ","bättre","mejor"],["Superlativ","bäst","el mejor"]],"Forma definida: den/det/de bästa. El comparativo no cambia con género o número."],[["dålig","dåligt","dåliga","sämre","sämst","sämsta"],"Positiv · komparativ · superlativ",[["Positiv","dålig","malo"],["Komparativ","sämre","peor"],["Superlativ","sämst","el peor"]],"Forma definida: den/det/de sämsta. El comparativo no cambia con género o número."],[["stor","stort","stora","större","störst","största"],"Positiv · komparativ · superlativ",[["Positiv","stor","grande"],["Komparativ","större","más grande"],["Superlativ","störst","el más grande"]],"Forma definida: den/det/de största. El comparativo no cambia con género o número."],[["gammal","gammalt","gamla","äldre","äldst","äldsta"],"Positiv · komparativ · superlativ",[["Positiv","gammal","viejo / mayor"],["Komparativ","äldre","más viejo / mayor"],["Superlativ","äldst","el mayor"]],"Forma definida: den/det/de äldsta. El comparativo no cambia con género o número."],[["ung","ungt","unga","yngre","yngst","yngsta"],"Positiv · komparativ · superlativ",[["Positiv","ung","joven"],["Komparativ","yngre","más joven"],["Superlativ","yngst","el más joven"]],"Forma definida: den/det/de yngsta. El comparativo no cambia con género o número."],[["lång","långt","långa","längre","längst","längsta"],"Positiv · komparativ · superlativ",[["Positiv","lång","largo / alto"],["Komparativ","längre","más largo / alto"],["Superlativ","längst","el más largo / alto"]],"Forma definida: den/det/de längsta. El comparativo no cambia con género o número."],[["kort","kortare","kortast","kortaste"],"Positiv · komparativ · superlativ",[["Positiv","kort","corto"],["Komparativ","kortare","más corto"],["Superlativ","kortast","el más corto"]],"Forma definida: den/det/de kortaste. El comparativo no cambia con género o número."],[["billig","billigare","billigast","billigaste"],"Positiv · komparativ · superlativ",[["Positiv","billig","barato"],["Komparativ","billigare","más barato"],["Superlativ","billigast","el más barato"]],"Forma definida: den/det/de billigaste. El comparativo no cambia con género o número."],[["dyr","dyrare","dyrast","dyraste"],"Positiv · komparativ · superlativ",[["Positiv","dyr","caro"],["Komparativ","dyrare","más caro"],["Superlativ","dyrast","el más caro"]],"Forma definida: den/det/de dyraste. El comparativo no cambia con género o número."],[["fort","fortare","fortast"],"Positiv · komparativ · superlativ",[["Positiv","fort","rápido (adverbio)"],["Komparativ","fortare","más rápido"],["Superlativ","fortast","lo más rápido"]],"Usa än para comparar."],[["hög","högt","höga","högre","högst","högsta"],"Positiv · komparativ · superlativ",[["Positiv","hög","alto"],["Komparativ","högre","más alto"],["Superlativ","högst","el más alto"]],"Forma definida: den/det/de högsta. El comparativo no cambia con género o número."],[["nära","närmare","närmast","närmaste"],"Positiv · komparativ · superlativ",[["Positiv","nära","cerca"],["Komparativ","närmare","más cerca"],["Superlativ","närmast","lo más cercano"]],"Forma definida: den/det/de närmaste. El comparativo no cambia con género o número."],[["tung","tungt","tunga","tyngre","tyngst","tyngsta"],"Positiv · komparativ · superlativ",[["Positiv","tung","pesado"],["Komparativ","tyngre","más pesado"],["Superlativ","tyngst","el más pesado"]],"Forma definida: den/det/de tyngsta. El comparativo no cambia con género o número."],[["bytesrätt","öppet köp","ångerrätt"],"Cambios y devoluciones",[["bytesrätt","Butiken erbjuder bytesrätt.","La tienda permite cambiar el producto."],["öppet köp","Butiken erbjuder öppet köp.","La tienda permite devolver el producto y recuperar el dinero."],["ångerrätt","Jag vill använda min ångerrätt.","Quiero ejercer mi derecho de desistimiento."]],"Bytesrätt permite cambiar el producto; öppet köp permite devolverlo y recuperar el dinero según las condiciones de la tienda; ångerrätt es el derecho de desistimiento cuando corresponde."],[["ur","från"],"Interior o procedencia",[["ur","Hon tar upp telefonen ur sin väska.","Saca el teléfono de su bolso.","exit"],["från","Hon kommer från jobbet.","Viene del trabajo.","origin"]],"Ur destaca la salida del interior; från indica origen o punto de partida."],[["i","på"],"Dentro o sobre",[["i","Nycklarna ligger i väskan.","Las llaves están dentro del bolso.","inside"],["på","Boken ligger på bordet.","El libro está sobre la mesa.","on"]],"I suele indicar interior; på, superficie. También hay usos idiomáticos."],[["under","över","ovanför","nedanför"],"Posición vertical",[["under","Katten ligger under bordet.","El gato está debajo de la mesa.","below"],["över / ovanför","Lampan hänger över bordet.","La lámpara cuelga sobre la mesa.","above"],["nedanför","Huset ligger nedanför backen.","La casa está más abajo de la cuesta.","low"]],"Under y över también pueden expresar duración o cantidad; ovanför y nedanför indican posición relativa."],[["framför","bakom","bredvid","mellan"],"Posición relativa",[["framför","Bilen står framför huset.","El coche está delante de la casa.","front"],["bakom","Cykeln står bakom huset.","La bicicleta está detrás de la casa.","back"],["bredvid","Jag sitter bredvid dig.","Estoy sentado a tu lado.","side"],["mellan","Apoteket ligger mellan två hus.","La farmacia está entre dos casas.","between"]],"Framför: delante; bakom: detrás; bredvid: al lado; mellan: entre."],[["genom","längs","förbi"],"Trayectoria",[["genom","Vi går genom parken.","Atravesamos el parque.","through"],["längs","Vi går längs floden.","Caminamos a lo largo del río.","along"],["förbi","Vi går förbi skolan.","Pasamos por delante de la escuela.","past"]],"Genom atraviesa; längs sigue el recorrido; förbi pasa junto a algo y continúa."],[["hos","till","åt","mot"],"Lugar, destino y beneficiario",[["hos","Jag är hos läkaren.","Estoy en la consulta del médico.","homeStay"],["till","Jag går till läkaren.","Voy al médico.","toward"],["åt","Jag köper mat åt dig.","Compro comida para ti.","benefit"],["mot","Vi går mot stationen.","Vamos en dirección a la estación.","toward"]],"Hos indica estancia con alguien; till, destino; åt, beneficiario en este ejemplo; mot, dirección."],[["inom","utanför"],"Dentro o fuera de un límite",[["inom","Du får svar inom en vecka.","Recibirás respuesta en el plazo de una semana."],["utanför","Hon väntar utanför huset.","Espera fuera de la casa.","outside"]],"Inom marca un límite temporal o espacial; utanför indica exterior o exclusión."],[["lägga","lägger","ställa","ställer","sätta","sätter"],"Colocar algo",[["lägger","Jag lägger boken på bordet.","Pongo el libro sobre la mesa.","flat"],["ställer","Jag ställer glaset på bordet.","Pongo el vaso de pie sobre la mesa.","upright"],["sätter","Jag sätter nyckeln i låset.","Meto la llave en la cerradura.","enter"]],"Lägger suele colocar algo tumbado; ställer, de pie; sätter, en una posición o punto de fijación."],[["ligga","ligger","stå","står","sitta","sitter"],"Posición o estado",[["ligger","Boken ligger på bordet.","El libro está sobre la mesa.","flat"],["står","Glaset står på bordet.","El vaso está sobre la mesa.","upright"],["sitter","Jag sitter på stolen.","Estoy sentado en la silla.","seat"]],"Ligger, står y sitter describen posiciones; también se usan con objetos y lugares según el contexto."],[["gå","går","åka","åker","köra","kör"],"Desplazarse",[["går","Jag går till skolan.","Voy andando a la escuela."],["åker","Jag åker buss till jobbet.","Voy al trabajo en autobús."],["kör","Jag kör bilen.","Conduzco el coche."]],"Går suele indicar caminar; åker, desplazarse en transporte; kör, conducir."],[["hämta","hämtar","lämna","lämnar","ta med","tar med"],"Recoger, dejar y llevar",[["hämtar","Jag hämtar barnen på skolan.","Recojo a los niños en la escuela."],["lämnar","Jag lämnar nycklarna här.","Dejo las llaves aquí."],["tar med","Jag tar med en jacka.","Me llevo una chaqueta."]],"Hämtar: ir a buscar; lämnar: dejar o entregar; tar med: llevar consigo."],[["veta","vet","känna","känner","känna till","känner till"],"Saber y conocer",[["vet","Jag vet svaret.","Sé la respuesta."],["känner","Jag känner henne.","La conozco."],["känner till","Jag känner till problemet.","Conozco el problema."]],"Vet se usa con hechos; känner con personas o sensaciones; känner till indica estar al corriente."],[["höra","hör","lyssna","lyssnar","se","ser","titta","tittar"],"Percepción y atención",[["hör","Jag hör musik.","Oigo música."],["lyssnar","Jag lyssnar på musik.","Escucho música."],["ser","Jag ser en fågel.","Veo un pájaro."],["tittar","Jag tittar på tv.","Veo la televisión."]],"Hör y ser son percepción; lyssnar på y tittar på implican dirigir la atención."],[["orka","orkar","hinna","hinner","klara","klarar"],"Energía, tiempo y capacidad",[["orkar","Jag orkar inte springa mer.","No tengo fuerzas para correr más."],["hinner","Jag hinner inte äta nu.","No tengo tiempo de comer ahora."],["klarar","Jag klarar provet.","Apruebo el examen."]],"Orkar: energía; hinner: tiempo; klarar: conseguir o ser capaz."],[["redan","fortfarande","ännu","än"],"Ya, todavía y aún",[["redan","Jag har redan ätit.","Ya he comido."],["fortfarande","Hon jobbar fortfarande.","Sigue trabajando."],["ännu / än","Jag har inte ätit än.","Todavía no he comido."]],"Redan: ya; fortfarande: continúa; än/ännu: aún, según la construcción."],[["snart","strax","nyss","nyligen"],"Tiempo cercano",[["snart","Vi ses snart.","Nos vemos pronto."],["strax","Jag kommer strax.","Voy enseguida."],["nyss","Han gick nyss.","Se acaba de ir."],["nyligen","Jag flyttade hit nyligen.","Me mudé aquí hace poco."]],"Snart y strax miran al futuro; nyss y nyligen, al pasado."],[["förut","tidigare","numera"],"Antes y en la actualidad",[["förr","Förr bodde jag här.","Antes vivía aquí."],["förut / tidigare","Jag har varit här förut.","He estado aquí antes."],["numera","Numera bor jag i Malmö.","Ahora vivo en Malmö."]],"Förr suele contrastar el pasado con el presente; numera expresa la situación actual. Förut y tidigare indican anterioridad."],[["vänta","väntar","hoppas","förvänta","förväntar sig"],"Esperar",[["väntar","Jag väntar på bussen.","Espero el autobús."],["hoppas","Jag hoppas att du mår bättre.","Espero que estés mejor."],["förväntar sig","Hon förväntar sig ett svar.","Ella espera recibir una respuesta."]],"Väntar på: aguardar; hoppas: tener esperanza; förväntar sig: tener una expectativa."],[["låna","lånar","hyra","hyr","låna ut","lånar ut","lånade ut","lånat ut"],"Préstamo o alquiler",[["lånar av","Jag lånar en bok av Anna.","Le pido prestado un libro a Anna.","loanIn"],["lånar ut","Jag lånar ut en bok till Anna.","Le presto un libro a Anna.","loanOut"],["lånar","Jag lånar en bok på biblioteket.","Pido prestado un libro en la biblioteca."],["hyr","Vi hyr en lägenhet.","Alquilamos un piso."]],"Lånar av/från: tomar prestado de alguien; lånar ut till: prestar a alguien. Lånar sin partícula puede significar ambas cosas según el contexto. Hyr: alquilar pagando."],[["byta","byter","ändra","ändrar","förändra","förändrar"],"Cambiar",[["byter","Jag byter kläder.","Me cambio de ropa."],["ändrar","Jag ändrar tiden för mötet.","Cambio la hora de la reunión."],["förändrar","Det förändrar livet.","Eso cambia la vida."]],"Byter suele sustituir una cosa por otra; ändrar modifica; förändrar transforma. Hay usos que se solapan."],[["rolig","roligt","kul","rolig","lugn","lugnt"],"Divertido o tranquilo",[["rolig / kul","Filmen är rolig.","La película es divertida."],["lugn","Det är lugnt här.","Aquí hay tranquilidad."]],"Rolig significa divertido, no tranquilo; lugn significa tranquilo."],[["kasta","kastar","kastade","kastat","dra","drar","drog","dragit","slänga","slänger","slängde","slängt"],"Tirar, lanzar o desechar",[["kastar","Han kastar bollen.","Él lanza la pelota.","throw"],["drar","Hon drar i dörren.","Ella tira de la puerta.","pull"],["slänger","Jag slänger soporna.","Tiro la basura.","discard"]],"Kastar: lanzar; drar: tirar de algo; slänger: tirar o desechar, también lanzar de forma brusca. Kastar ett öga på = echar un vistazo."],[["klippa","klipper","klippte","klippt","skära","skär","skar","skurit","kapa","kapar","kapade","kapat"],"Cortar",[["klipper","Jag klipper papper med en sax.","Corto papel con unas tijeras.","scissors"],["skär","Hon skär brödet med en kniv.","Corta el pan con un cuchillo.","knife"],["kapar","Han kapar röret.","Corta el tubo.","saw"]],"Klipper suele usarse con tijeras; skär con una hoja afilada; kapar destaca cortar o seccionar algo, a menudo con una herramienta."],[["bära","bär","bar","burit","föra","för","förde","fört","ta med","tar med","ta med sig"],"Llevar",[["bär","Jag bär väskan.","Llevo el bolso a cuestas.","carry"],["för","Sjuksköterskan för patienten till rummet.","La enfermera lleva al paciente a la habitación.","guide"],["tar med","Jag tar med en jacka.","Me llevo una chaqueta.","carryAway"]],"Bär: soportar o transportar un peso; för: conducir o trasladar hacia un destino; tar med: llevar algo consigo."],[["höja","höjer","höjde","höjt","stiga","stiger","steg","stigit","sänka","sänker","sänkte","sänkt","sjunka","sjunker","sjönk","sjunkit"],"Subir y bajar",[["höjer","Jag höjer volymen.","Subo el volumen.","raise"],["stiger","Temperaturen stiger.","La temperatura sube.","rise"],["sänker","Jag sänker volymen.","Bajo el volumen.","lower"],["sjunker","Temperaturen sjunker.","La temperatura baja.","fall"]],"Höjer y sänker llevan objeto: alguien modifica algo. Stiger y sjunker describen un cambio del propio sujeto."],[["springa","springer","sprang","sprungit","jogga","joggar","joggade","joggat","löpa","löper","löpte","löpt"],"Correr",[["springer","Jag springer till bussen.","Corro hacia el autobús.","run"],["joggar","Jag joggar i parken.","Corro a ritmo suave en el parque.","jog"]],"Springer es el verbo general para correr; joggar implica correr a ritmo suave. Löper también significa correr, especialmente en ciertos registros y expresiones."],[["plocka","plockar","plockade","plockat","hämta","hämtar","hämtade","hämtat"],"Recoger",[["plockar","Jag plockar upp nycklarna från golvet.","Recojo las llaves del suelo.","pick"],["hämtar","Jag hämtar barnen på skolan.","Recojo a los niños en la escuela.","fetch"]],"Plockar (upp): recoger objetos, uno a uno o del suelo. Hämtar: ir a buscar a alguien o algo."],[["skjuta","skjuter","sköt","skjutit","stöta","stöter","stötte","stött","slå","slår","slog","slagit"],"Empujar y golpear",[["skjuter","Jag skjuter stolen mot bordet.","Empujo la silla hacia la mesa.","push"],["stöter","Jag stöter armbågen mot väggen.","Me golpeo el codo contra la pared.","bump"],["slår","Han slår på trumman.","Golpea el tambor.","hit"]],"Skjuter puede indicar empujar o disparar; stöter mot indica contacto o choque; slår indica golpear."],[["både","båda"],"Både / båda",[["både","Jag gillar både kaffe och te.","Me gustan tanto el café como el té."],["båda","Båda är här.","Ambos están aquí."]],"Både X och Y une dos elementos; båda se refiere a los dos."],[["varannan","varje","var tredje"],"Frecuencia",[["varje","Jag tränar varje dag.","Entreno todos los días."],["varannan","Jag tränar varannan dag.","Entreno cada dos días."],["var tredje","Jag tränar var tredje dag.","Entreno cada tres días."]],"Varannan = uno sí y otro no; var tredje = cada tres."],[["också","heller"],"También o tampoco",[["också","Jag kommer också.","Yo también voy."],["heller","Jag kommer inte heller.","Yo tampoco voy."]],"Också añade información afirmativa; inte heller añade una negación."],[["ta med","tar med","ha med","har med"],"Llevar consigo",[["tar med","Jag tar med en jacka.","Me llevo una chaqueta."],["har med","Jag har med mig en jacka.","Tengo una chaqueta conmigo."]],"Tar med expresa acción; har med expresa que ya llevas algo contigo."],[["tycka bäst om","tycker bäst om","vad tycker du bäst om att"],"Preferencias · På svenska! 1, p. 84",[["tycker bäst om att","Vad tycker du bäst om att göra på fritiden?","¿Qué es lo que más te gusta hacer en tu tiempo libre?"],["tycker bäst om","Jag tycker bäst om att läsa.","Lo que más me gusta es leer."]],"Tycker om = gustar; tycker bäst om = gustar más / preferir. Para una acción: att + infinitiv. Vad tycker du bäst om att göra? pregunta por la actividad favorita."],[["fylla år","fyller år","när fyller du år"],"Cumpleaños · På svenska! 1, p. 91",[["fylla","Jag fyller glaset med vatten.","Lleno el vaso de agua."],["fylla år","Jag fyller 25 år imorgon.","Mañana cumplo 25 años."],["vara … år","Jag är 25 år.","Tengo 25 años."]],"Fylla + objeto significa llenar; fylla + número + år significa cumplir esa edad. Vara + número + år expresa la edad actual."],[["populär","populärare","populärast","populäraste","allra","näst"],"Komparation · På svenska! Grammatik §19",[["positiv","populär","popular"],["komparativ","populärare än","más popular que"],["superlativ","allra populärast","el más popular de todos"],["bestämd","den populäraste sporten","el deporte más popular"]],"Allra intensifica el superlativo; näst indica el segundo lugar. Con sustantivo determinado se usa la forma bestämd."],[["känd","känt","kända","mer känd","mest känd","mest kända"],"Komparation · mer/mest",[["positiv","en känd person","una persona conocida"],["komparativ","ett mer känt namn","un nombre más conocido"],["superlativ","den mest kända personen","la persona más conocida"]],"Con mer/mest el adjetivo conserva la concordancia; mer y mest no cambian."],[["tag","ett tag","taget","tagen"],"Expresiones con tag",[["få tag på","Har du fått tag på läkaren?","¿Has conseguido contactar con el médico?"],["en i taget","Vi går in en i taget.","Entramos de uno en uno."]],"Ett tag = un rato o un agarre. Få tag på = conseguir, localizar o contactar con alguien; en i taget = uno a la vez. No se traducen palabra por palabra."]];
SVEKO_USAGE_TIPS.unshift([["minnas","minns","mindes","mints","komma ihåg","kommer ihåg","kom ihåg","kommit ihåg"],"Minns eller kommer ihåg?",[["komma ihåg","Kom ihåg att ringa mamma!","¡Acuérdate de llamar a mamá!"],["minnas","Minns att ringa mamma!","Incorrecto como recordatorio de una tarea pendiente.","error"],["minnas","Jag minns min barndom.","Recuerdo mi infancia."]],"Cuando quieres recordar que tienes que hacer algo, utiliza komma ihåg att + infinitivo. Ambos verbos pueden expresar recuerdos; minns no se usa normalmente para recordar a alguien una tarea pendiente."]);
function contextUsageNote(expected,masked=''){
 const key=normSwedish(expected);
 if(key==='var'&&/\(vara\)|förra veckan/i.test(masked))return null;
 if(key==='kort'&&/sustantivo|noun/i.test(masked))return null;
 const note=SVEKO_USAGE_TIPS.find(t=>t[0].includes(key))||SVEKO_USAGE_TIPS.find(t=>t[0].includes(key.replace(/^(en|ett) /,'')))||null;
 if(!masked&&note&&['kort','billig','dyr'].includes(note[0][0])&&note[1]==='Positiv · komparativ · superlativ')return null;
 return note;
}
function usageComparisonState(r,expected){
 if(r[3]==='error')return ' is-error';
 const key=normSwedish(expected);if(!key)return '';
 const labels=r[0].split(' / ');
 const forms=new Set(labels.map(normSwedish));
 for(const label of labels){
  const row=verbRows().find(v=>v.infinitive===label||verbDisplay(v,'present')===label);
  if(row)for(const field of VERB_FIELDS)for(const form of verbForms(row,field))forms.add(normSwedish(form));
  if(SVEKO_PRESENT_FORMS[label])forms.add(normSwedish(SVEKO_PRESENT_FORMS[label]));
 }
 const example=normSwedish(r[1]);
 return forms.has(key)||(!['en','ett','i','om','för','var','de','dem','kan','får','under','sin','sitt','sina','hans','hennes'].includes(key)&&(' '+example+' ').includes(' '+key+' '))?' is-current':'';
}
function usageDiagram(kind){
 if(kind==='loanIn'||kind==='loanOut'){const out=kind==='loanOut';const person=(x,c)=>'<g stroke="'+c+'" stroke-width="4" stroke-linecap="round" fill="none"><circle cx="'+x+'" cy="12" r="7" fill="'+c+'" stroke="none"/><path d="M'+x+' 25 V42 M'+(x-10)+' 30 H'+(x+10)+' M'+x+' 42 L'+(x-8)+' 54 M'+x+' 42 L'+(x+8)+' 54"/></g>';return '<svg class="usage-diagram gl150-loan" viewBox="0 0 200 75" role="img" aria-label="'+(out?'Jag presta a Anna':'Anna presta a Jag')+'">'+person(25,'#377368')+person(175,'#9d87bd')+'<rect x="91" y="12" width="18" height="22" rx="3" fill="#b4cabb" stroke="#527c70"/><path d="M95 12 V34" stroke="#527c70"/><path d="'+(out?'M45 37 H155 L147 30 M155 37 L147 44':'M155 37 H45 L53 30 M45 37 L53 44')+'" stroke="#527c70" stroke-width="2" fill="none" stroke-linecap="round"/><text x="25" y="69" font-size="10" text-anchor="middle" fill="#377368">Jag</text><text x="175" y="69" font-size="10" text-anchor="middle" fill="#79649a">Anna</text></svg>'}

 const box='<rect x="8" y="12" width="31" height="32" rx="4" fill="currentColor" fill-opacity=".08"/>';
 const house='<path d="M7 25 23 10 39 25V44H7Z" fill="currentColor" fill-opacity=".08"/><path d="M19 44V32h9v12"/>';
 const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3.8" fill="currentColor" stroke="none"/>';
 const arrow=(x,y,a,b)=>{const dx=a-x,dy=b-y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;return '<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke-dasharray="3 2"/><path d="M'+(a-6*ux+3*uy)+' '+(b-6*uy-3*ux)+' L'+a+' '+b+' L'+(a-6*ux-3*uy)+' '+(b-6*uy+3*ux)+'"/>'};
 const target='<path d="M58 14v32" opacity=".35"/>';
 const shapes={exit:box+dot(23,29)+arrow(28,27,64,15)+dot(68,13),enter:box+dot(65,29)+arrow(59,29,25,29),inside:box+dot(23,29),outside:box+dot(61,29),origin:house+dot(44,30)+arrow(49,30,70,30),homeIn:house+dot(66,30)+arrow(59,30,28,30),homeStay:house+dot(24,27),homeOut:house+dot(23,26)+arrow(29,25,67,25),place:dot(22,29)+'<circle cx="22" cy="29" r="10" opacity=".45"/>',far:dot(61,29)+'<circle cx="61" cy="29" r="10" opacity=".45"/>',toward:dot(18,30)+dot(65,30)+arrow(58,30,27,30),away:dot(18,30)+arrow(26,30,65,30),forward:dot(18,30)+arrow(26,30,65,30),arrived:target+dot(58,30),absent:'<circle cx="18" cy="30" r="9" stroke-dasharray="3 2"/>'+dot(63,30),up:'<path d="M10 44H70M10 12H70" opacity=".35"/>'+dot(40,42)+arrow(40,35,40,13),high:'<path d="M10 18H70M10 44H70" opacity=".35"/>'+dot(40,13),down:'<path d="M10 44H70M10 12H70" opacity=".35"/>'+dot(40,13)+arrow(40,20,40,44),low:'<path d="M10 12H70M10 48H70" opacity=".35"/>'+dot(40,43),benefit:dot(18,33)+dot(61,33)+arrow(25,33,53,33)+'<path d="M57 15q-5-6-9 0 0 4 9 10 9-6 9-10-4-6-9 0Z" fill="currentColor" fill-opacity=".2"/>'};
 const extra={on:'<path d="M8 38H72"/>'+dot(39,31),below:'<path d="M8 20H72"/>'+dot(40,40),above:'<path d="M8 39H72"/>'+dot(40,19),front:house+dot(48,46),back:house+dot(45,12),side:house+dot(56,30),between:'<rect x="5" y="12" width="21" height="32" rx="3"/><rect x="54" y="12" width="21" height="32" rx="3"/>'+dot(40,28),through:'<rect x="23" y="10" width="34" height="36" rx="4" fill="currentColor" fill-opacity=".08"/>'+arrow(7,28,72,28),along:'<path d="M8 14Q36 26 72 14M8 20Q36 32 72 20" opacity=".45"/>'+arrow(8,40,70,40),past:house+arrow(8,51,70,51),flat:'<path d="M8 44H72"/><rect x="25" y="34" width="30" height="9" rx="2" fill="currentColor" fill-opacity=".2"/>',upright:'<path d="M8 44H72"/><rect x="33" y="12" width="14" height="31" rx="2" fill="currentColor" fill-opacity=".2"/>',seat:'<path d="M22 18V38H48V53M22 38V53"/>'+dot(37,13)+'<path d="M37 18v12h17v18"/>'};Object.assign(shapes,extra);
 Object.assign(shapes,{
throw:dot(9,43)+'<path d="M16 39Q39 0 67 34" stroke-dasharray="3 2"/><path d="M59 30l9 5-1-10"/>'+dot(72,41),
pull:'<rect x="49" y="12" width="23" height="32" rx="3" fill="currentColor" fill-opacity=".08"/>'+dot(52,28)+arrow(50,28,9,28),
discard:'<path d="M48 33h24l-4 18H52Z M45 33h30"/><rect x="8" y="10" width="9" height="9" rx="1" transform="rotate(-20 12 14)" fill="currentColor" fill-opacity=".3"/><path d="M19 14Q44 6 59 30" stroke-dasharray="3 2"/><path d="M51 25l9 6 1-10"/>',
scissors:'<circle cx="19" cy="15" r="7"/><circle cx="19" cy="41" r="7"/><path d="M25 19l43 28M25 37L68 9M40 11v34" />',
knife:'<rect x="10" y="17" width="19" height="8" rx="2"/><path d="M29 17h42l-16 13H29Z M9 40h29m5 0h28"/>',
saw:'<path d="M9 10h13v13H9Z M22 13h49L65 25l-5-5-5 5-5-5-5 5-5-5-5 5-5-5-8 5Z M8 42h32m5 0h27"/>',
carry:dot(32,10)+'<path d="M32 15v20l-9 17m9-17 10 17m-10-29 17 10"/><rect x="45" y="31" width="17" height="16" rx="2"/>',
guide:dot(17,18)+dot(42,18)+'<path d="M17 23v17m25-17v17M17 29l25 0"/>'+arrow(49,33,73,33),
carryAway:dot(12,13)+'<path d="M12 18v19l-7 14m7-14 8 14m-8-25 16 6"/><rect x="26" y="30" width="15" height="15" rx="2"/>'+arrow(45,34,72,34),
raise:'<rect x="10" y="35" width="16" height="15" rx="2"/><rect x="52" y="8" width="16" height="15" rx="2"/>'+arrow(30,40,49,17),
rise:'<path d="M8 48h64M8 48V8"/>'+arrow(15,41,66,12),
lower:'<rect x="10" y="8" width="16" height="15" rx="2"/><rect x="52" y="35" width="16" height="15" rx="2"/>'+arrow(30,17,49,40),
fall:'<path d="M8 48h64M8 48V8"/>'+arrow(15,12,66,41),
run:dot(36,9)+'<path d="M35 14l-8 17 15 7 11 12M27 31l-13 18M31 22l16 2 8-8M29 23l-13-5M4 28h10M4 35h8"/>',
jog:dot(36,9)+'<path d="M36 14v20l12 15M36 34l-13 15M36 22l13 8 6-7M36 23l-12 8"/>',
pick:'<path d="M8 47h64"/>'+dot(42,41)+arrow(42,35,42,10),
fetch:house+dot(63,31)+arrow(59,25,39,25),
push:'<rect x="53" y="15" width="17" height="27" rx="3"/>'+arrow(8,28,51,28),
bump:'<path d="M60 7v43M53 18l-7-5m7 15h-9m9 10-7 5"/>'+dot(25,28)+arrow(31,28,51,28),
hit:'<ellipse cx="57" cy="40" rx="17" ry="7"/><path d="M40 40v10h34V40M9 9l38 24"/>'+arrow(26,12,46,29)
});
 return shapes[kind]?'<svg class="usage-diagram" viewBox="0 0 80 56" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+shapes[kind]+'</svg>':'';
}
function contextUsageMarkup(expected,masked=''){
 const note=contextUsageNote(expected,masked);if(!note)return '';
 const esc=escapeHTML;
 return '<details class="usage-tip"><summary aria-label="Ver diferencia de uso" title="Ver diferencia de uso"><span aria-hidden="true">⚠</span></summary><div class="usage-tip-body"><strong>'+esc(note[1].replace(/\s*·\s*På svenska!.*$/u,''))+'</strong><div class="usage-comparison">'+note[2].map(r=>{const diagram=usageDiagram(r[3]);return '<div class="usage-comparison-row'+usageComparisonState(r,expected)+(diagram?' has-diagram':'')+'">'+diagram+'<b lang="sv">'+esc(r[0].split(' / ').map(label=>{const row=verbRows().find(v=>v.infinitive===label);return row?verbDisplay(row,'present'):SVEKO_PRESENT_FORMS[label]||label}).join(' / '))+'</b><div><span lang="sv">'+esc(r[1])+'</span><small>'+esc(r[2])+'</small></div></div>'}).join('')+'</div><p>'+esc(note[3]).replace(/\n/g,'<br>')+'</p>'+ (typeof spraktipsLink==='function'?spraktipsLink(note):'')+'</div></details>';
}
function contextSynonymAnswers(expected,masked,translation,form){
 const original=String(expected||'').trim(),sentence=String(masked||'');
 if(!original||!sentence.includes('_____'))return [];
 const gloss=String(translation||''),tail=sentence.split('_____')[1]||'',out=new Set();
 // Only allow the temporal pair for explicitly recognized time expressions.
 const temporal=normSwedish(original);
 if(['före','innan'].includes(temporal)&&/^\s*(?:klockan\s+(?:\d{1,2}(?:[.:]\d{2})?|ett|två|tre|fyra|fem|sex|sju|åtta|nio|tio|elva|tolv|halv\s+\p{L}+)|(?:lunch|frukost|middag|midnatt|mötet|lektionen|jobbet|arbetet|undersökningen))(?=\s|[.,!?]|$)/iu.test(tail)&&/\bantes\b/i.test(gloss))out.add(temporal==='före'?'innan':'före');
 const fieldIndex=['infinitive','imperative','present','past','supine'].indexOf(form);
 // Never infer that a particle or reflexive construction is synonymous with the plain verb.
 if(/^\s+(?:(?:inte|alltid|ofta|redan)\s+)?(?:upp|ner|ned|ut|in|av|bort|kvar|fram|tillbaka|igenom|ihop|isär|undan|sig|mig|dig|oss|er)\b/i.test(tail))return [];
 for(const p of SVEKO_CONTEXT_SYNONYMS){
  if(!p.sense.test(gloss)||p.exclude?.test(gloss)||p.context&&!p.context.test(tail))continue;
  // tala om (tell) is not interchangeable with prata om (talk about) in all contexts.
  if(p.a[0]==='prata'&&/^\s+om\b/i.test(tail)&&!/^\s+om\s+(?:hur|vad|varför|framtiden|pengar|resan)\b/i.test(tail))continue;
  if(p.a[0]==='gilla'&&/^\s+om\b/i.test(tail))continue;
  for(const [a,b] of [[p.a,p.b],[p.b,p.a]])for(let i=0;i<a.length;i++){
   if(fieldIndex>=0&&i!==fieldIndex)continue;
   if(normSwedish(a[i])===normSwedish(original)&&normSwedish(b[i])!==normSwedish(original))out.add(b[i]);
  }
 }
 return [...out];
}
function contextAcceptedAnswers(expected,masked,translation,form,manual=[]){
 return [...new Set([String(expected||''),...contextSynonymAnswers(expected,masked,translation,form),...manual].filter(Boolean))];
}
function sentenceAnswerCorrect(typed,expected,masked,translation,form,manual=[]){
 return verbEqual(typed,contextAcceptedAnswers(expected,masked,translation,form,manual));
}
function verbContextBaseAnswers(q){const x=q.context;return x.form==='supine'&&/\b(?:har|hade)\b/i.test(x.sentence.split('_____')[0])?q.row.supine||[]:verbForms(q.row,x.form)}
function verbContextAlternatives(q){
 const x=q.context,base=x.form==='supine'?q.row.supine:verbForms(q.row,x.form);
 return [...new Set(base.flatMap(answer=>contextSynonymAnswers(answer,x.sentence,x.translation,x.form)).concat(x.acceptedAnswers||[]))];
}
function synonymAcceptedMarkup(typed,expected,alternatives){
 if(!typed||verbEqual(typed,Array.isArray(expected)?expected:[expected])||!verbEqual(typed,alternatives))return '';
 return '<div class="muted small" style="margin-top:7px;color:#36785e">✓ <strong lang="sv">'+escapeHTML(typed)+'</strong> también es válido en esta frase.</div>';
}
function vocabularyLemmaSynonyms(word,gloss){
 const out=[];for(const p of SVEKO_CONTEXT_SYNONYMS){if(!p.sense.test(String(gloss||''))||p.exclude?.test(String(gloss||''))||p.context)continue;for(const [a,b] of [[p.a,p.b],[p.b,p.a]])if(normSwedish(word)===normSwedish(a[0]))out.push(b[0]);}return [...new Set(out)];
}
function verbAnswer(values){
 const st=verbSession(),q=verbCurrent();
 if(!st||!q||st.answered)return;
 const entered=values&&typeof values==='object'?values:{};
 const graded={},answers={};
 if(q.kind==='context'){
  const val=String(entered.answer||'').trim();
  if(!val)return;
  answers.answer=val;
  graded.answer=verbEqual(val,[...verbContextBaseAnswers(q),...verbContextAlternatives(q)]);
 }else{
  for(const field of q.hidden){
   const val=String(entered[field]||'').trim();
   if(!val)return;
   answers[field]=val;graded[field]=verbEqual(val,verbForms(q.row,field));
  }
 }
 st.answered=true;st.inputs=answers;st.graded=graded;
 st.isCorrect=Object.values(graded).every(Boolean);
 st.corrected=false;save();render();
}
function verbReveal(){
 const st=verbSession();if(!st||!verbCurrent()||st.answered)return;
 st.answered=true;st.isCorrect=false;st.corrected=false;st.inputs={};st.graded={};
 save();render();
}
function verbCorrection(){
 const st=verbSession();if(!st||!verbCurrent()||!st.answered||st.isCorrect!==false)return;
 st.isCorrect=true;st.corrected=true;save();render();
}
const VERB_RATINGS=['again','hard','good','easy','master'];
function verbRatingOutcome(before,rating,correct,now){
 if(!VERB_RATINGS.includes(rating)||(!correct&&['good','easy','master'].includes(rating)))return null;
 const r={reps:0,interval:0,seen:0,correct:0,wrong:0,...before};
 const outcome=ratingOutcome(r,rating,'gap',correct,'',now);
 Object.assign(outcome.record,{seen:(r.seen||0)+1,correct:(r.correct||0)+Number(correct),wrong:(r.wrong||0)+Number(!correct),lastResult:rating});
 return outcome.record;
}
function verbNext(rating){
 const st=verbSession(),q=verbCurrent();if(!st||!q||!st.answered)return;
 rating=rating|| (st.isCorrect?'good':'again');const now=NOW(),key=verbExerciseKey(q),records=verbRecords(),before=records[key]||null;
 const after=verbRatingOutcome(before,rating,st.isCorrect===true,now);if(!after){toast('Si tu respuesta era válida, pulsa «Estoy en lo correcto» antes de valorarla.');return}
 records[key]=after;
 const h=reviewHistory,{scope,index}=reviewHistoryState();
 if(h.session===st&&h.scope===scope&&h.index===index&&h.last)h.last.rating={type:'verb',key,rating,before:structuredClone(before),after:structuredClone(after),now,isCorrect:st.isCorrect===true};
 st.index++;st.answered=false;st.isCorrect=null;st.corrected=false;st.inputs={};st.graded={};
 if(st.index>=st.questions.length)st.done=true;
 save();render();
}
function verbChangeHistoryRating(entry,rating){
 const t=entry?.rating,h=reviewHistory,{st,scope}=reviewHistoryState();
 if(t?.type!=='verb'||h.session!==st||h.scope!==scope)return false;
 if(t.rating===rating)return true;
 const records=verbRecords();if(JSON.stringify(records[t.key])!==JSON.stringify(t.after)){toast('Este ejercicio ya se ha vuelto a repasar.');return false}
 const after=verbRatingOutcome(t.before,rating,t.isCorrect,t.now);if(!after){toast('Solo puedes marcar como dominada una respuesta correcta.');return false}
 records[t.key]=after;t.rating=rating;t.after=structuredClone(after);save();toast('Valoración corregida.');return true;
}
function verbRatingButtons(correct){
 return ratingButtons().replace(/data-rate="([^"]+)"/g,(_,r)=>'data-action="verb-rate" data-verb-rating="'+r+'"'+(!correct&&['good','easy','master'].includes(r)?' disabled aria-disabled="true"':''));
}
function verbTableCard(q,answered,st){
 const known=translationValue('verb:'+q.row.id,q.row.spanish),helper=q.row.special?'<p class="muted small">'+escapeHTML(q.row.note)+'</p>':'';
 let cols=VERB_FIELDS.map(field=>{
  const hidden=q.hidden.includes(field);
  const title=VERB_LABELS[field];
  const full=verbDisplay(q.row,field);
  const correct=st.graded?.[field];
  return '<div class="verb-form-cell'+(hidden?' is-question':'')+'">'+
  '<div class="verb-form-caption">'+escapeHTML(title)+'</div>'+
  (hidden&&!answered?'<input class="field verb-form-input" name="'+field+'" aria-label="'+escapeHTML(title)+'" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Completa…" required>':
   '<strong lang="sv" class="verb-form-answer">'+escapeHTML(full)+'</strong>')+
  (hidden&&answered?'<span class="verb-result '+(correct?'right':'wrong')+'">'+(correct?'✓':'↻ '+escapeHTML(st.inputs?.[field]||''))+'</span>':'')+
  '</div>'
 }).join('');
 return '<div class="verb-headline"><div class="q-kicker">TABLA DE CONJUGACIÓN</div><h2 lang="sv">'+escapeHTML(!answered&&q.hidden.includes('present')?q.row.infinitive:verbDisplay(q.row,'present'))+'</h2><p class="muted">'+escapeHTML(typeof studyGlossText==='function'?studyGlossText(known):known)+'</p></div>'+ 
  '<div class="verb-table-grid">'+cols+'</div>'+helper+(answered?contextUsageMarkup(q.row.infinitive)+bookVerbContextMarkup(q.row)+(typeof studyGlossHintMarkup==='function'?studyGlossHintMarkup(known):''):'');
}
function verbMeaningMarkup(q){
 const base=translationValue('verb:'+q.row.id,q.row.spanish||'');
 const lemma=verbDisplay(q.row,'present');
 const labels={particle:'Partikelverb',preposition:'Verb + preposition',reflexive:'Reflexivt verb',expression:'Uttryck'};
 const lines=(q.context.usage||[]).map(u=>'<div style="margin-top:5px"><span style="font-size:11px;color:#7a877f">'+escapeHTML(labels[u.kind]||'Uttryck')+'</span> · <strong lang="sv">'+escapeHTML(u.sv)+'</strong> — '+escapeHTML(u.es)+'</div>').join('');
 const contextual=q.context.contextMeaning?'<div style="margin-top:5px"><span style="font-size:11px;color:#7a877f">En esta frase</span> · '+escapeHTML(q.context.contextMeaning)+'</div>':'';
 return '<div class="verb-meaning" style="max-width:620px;margin:14px auto 0;color:#577363;font-size:13px;line-height:1.55;text-align:center;overflow-wrap:anywhere"><div><strong lang="sv">'+escapeHTML(lemma)+'</strong> — '+escapeHTML(base)+'</div>'+contextual+lines+'</div>';
}
function verbContextCard(q,answered,st){
 const x=q.context,fragments=x.sentence.split('_____');
 const answerText=x.form==='supine'?q.row.supine.join(' / '):verbDisplay(q.row,x.form);
 const wrong=answered&&st.graded?.answer===false&&String(st.inputs?.answer||'').trim();
 const blank='<span class="grammar-blank">'+(answered?escapeHTML(answerText):'_____')+'</span>';
 const sentence=escapeHTML(fragments[0])+(wrong?'<span style="display:inline-block;position:relative;vertical-align:baseline;margin-bottom:16px">'+blank+'<span lang="sv" aria-label="Tu respuesta incorrecta" style="position:absolute;top:100%;left:0;right:0;text-align:center;color:#ad625a;font-size:12px;font-weight:600;line-height:16px;overflow-wrap:anywhere;white-space:normal">'+escapeHTML(String(st.inputs.answer))+'</span></span>':blank)+escapeHTML(fragments[1]||'');
 return '<div class="q-kicker">VERBOS EN CONTEXTO</div><h2 class="verb-sentence" lang="sv">'+sentence+'</h2>'+
 '<p class="muted">'+escapeHTML(translatedSentence(verbFullSentence(x,q.row),x.translation))+'</p>'+
 (answered?verbMeaningMarkup(q)+synonymAcceptedMarkup(st.inputs?.answer,verbContextBaseAnswers(q),verbContextAlternatives(q))+'<div role="group" aria-label="Formas del verbo" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:7px;max-width:620px;margin:22px auto 0;color:#747b78;text-align:center">'+VERB_FIELDS.map(field=>'<div style="min-width:0;padding:8px 5px;border:1px solid #e4e6e3;border-radius:10px;background:#f5f6f4;overflow-wrap:anywhere"><div style="font-size:10px;font-weight:600;margin-bottom:5px">'+escapeHTML(VERB_LABELS[field])+'</div><strong lang="sv" style="font-size:12px;font-weight:650;line-height:1.4">'+escapeHTML(field==='infinitive'&&q.row.infinitive==='—'?'—':verbDisplay(q.row,field))+'</strong></div>').join('')+'</div>'+contextUsageMarkup(q.row.infinitive,x.sentence)+bookVerbContextMarkup(q.row,verbFullSentence(x,q.row)):'<details class="verb-hint"><summary class="writing-hint-button">💡 Pista</summary><div class="verb-context-helper">Verbo: <strong lang="sv">'+escapeHTML(verbDisplay(q.row,'present'))+'</strong> · '+escapeHTML(VERB_LABELS[x.form])+'</div></details>');
}
function verbConfusionNotice(q,st){
 if(!st.answered||st.isCorrect!==false)return '';
 const errors=q.kind==='context'?[['answer',q.context.form]]:q.hidden.map(f=>[f,f]);
 const groups=new Map();
 for(const [key,field] of errors){
  const typed=String(st.inputs?.[key]||'').trim();
  if(!typed||st.graded?.[key]!==false)continue;
  const matches=verbRows().filter(v=>v.id!==q.row.id&&VERB_FIELDS.some(f=>verbEqual(typed,verbForms(v,f))));
  matches.sort((a,b)=>Number(verbEqual(typed,verbForms(b,field)))-Number(verbEqual(typed,verbForms(a,field))));
  for(const other of matches.slice(0,3)){
   if(!groups.has(other.id))groups.set(other.id,{other,errors:[]});
   groups.get(other.id).errors.push({typed,field});
  }
 }
 if(!groups.size)return '';
 const describe=v=>escapeHTML(v.infinitive==='—'?'ska / skall':v.infinitive)+' ('+escapeHTML(v.spanish||'')+')';
 const messages=[...groups.values()].map(({other,errors})=>{
  const cells=(v,target)=>VERB_FIELDS.map(f=>{
   const marked=target?errors.some(e=>e.field===f):errors.some(e=>verbEqual(e.typed,verbForms(v,f)));
   return '<td style="padding:6px 4px;text-align:center;border-radius:5px;'+(marked?(target?'background:#e5f1e8;color:#276348;font-weight:700':'background:#f5e4d9;color:#945b43;font-weight:700'):'')+'">'+escapeHTML(verbDisplay(v,f))+'</td>';
  }).join('');
  return '<div><strong>¡Cuidado!</strong> Tus respuestas coinciden con formas de <strong>'+describe(other)+'</strong>, pero aquí necesitabas <strong>'+describe(q.row)+'</strong>.<div style="margin:8px 0;overflow-x:auto"><table style="width:100%;min-width:430px;border-spacing:3px;font-size:11px;line-height:1.4"><thead><tr><th></th>'+VERB_FIELDS.map(f=>'<th style="font-size:10px;font-weight:600;padding:3px">'+escapeHTML(VERB_LABELS[f])+'</th>').join('')+'</tr></thead><tbody><tr><th style="text-align:left;color:#945b43">Confusión</th>'+cells(other,false)+'</tr><tr><th style="text-align:left;color:#276348">Correcto</th>'+cells(q.row,true)+'</tr></tbody></table></div><div style="font-size:11px">'+errors.map(e=>escapeHTML(VERB_LABELS[e.field])+': <span style="color:#945b43">'+escapeHTML(e.typed)+'</span> → <strong style="color:#276348">'+escapeHTML(verbDisplay(q.row,e.field))+'</strong>').join(' · ')+'</div></div>';
 });
 return '<details style="position:relative;margin-left:auto;max-width:100%"><summary aria-label="Ver aviso de confusión entre verbos" title="Ver posible confusión entre verbos" style="display:inline-flex;list-style:none;cursor:pointer;color:#af8052;background:#faf1e6;border-radius:9px;width:29px;height:29px;align-items:center;justify-content:center;font-size:17px;font-weight:600"><span aria-hidden="true">⚠</span></summary><div style="position:absolute;right:0;top:30px;z-index:5;width:min(560px,82vw);box-sizing:border-box;padding:13px;border:1px solid #e6d9cd;border-radius:12px;background:#fffaf5;color:#795845;box-shadow:0 6px 18px #0001;font-size:12px;line-height:1.55;text-align:left;overflow-wrap:anywhere;max-height:45vh;overflow:auto">'+messages.join('<hr style="border:0;border-top:1px solid #e6d9cd;margin:10px 0">')+'</div></details>';
}
function verbStudyPage(){
 const level=activeLevel,st=verbSession(),q=verbCurrent();
 if(st?.custom&&!q)return topbar()+'<section class="study-panel grammar-panel verb-panel"><div class="card grammar-finish"><div class="finish-emoji">🌟</div><h1>Bra jobbat!</h1><p>Repaso personalizado terminado. Tus valoraciones de verbos se han guardado.</p><div class="answer-actions"><button class="btn btn-dark" data-nav="words">Volver a mis palabras</button></div></div></section>';
 if(!st||!q)return topbar()+'<section class="study-panel grammar-panel verb-panel"><div class="card grammar-finish"><div class="finish-emoji">🌟</div><h1>Bra jobbat!</h1><p>Has terminado esta sesión de verbos. Podrás volver a practicar las formas más difíciles más adelante.</p><div class="answer-actions"><button class="btn btn-dark" data-action="verb-again">Otro repaso mixto ↗</button><button class="btn btn-plain" data-nav="cloze">Completa la frase</button></div></div></section>';
 const pct=Math.floor((st.index/st.questions.length)*100),answered=st.answered;
 const card=q.kind==='table'?verbTableCard(q,answered,st):verbContextCard(q,answered,st);
 const result=answered?'<div class="verb-study-feedback '+(st.isCorrect?'good':'not-yet')+'" style="display:flex;align-items:center;gap:8px;position:relative"><div><strong>'+ (st.isCorrect?'✓ ¡Bien!':'↻ Vamos a reforzarlo') +'</strong>'+
  (st.corrected?' · Corregido manualmente':'')+'</div>'+verbConfusionNotice(q,st)+'</div>':'';
 const footer=answered?verbRatingButtons(st.isCorrect===true)+'<div class="answer-actions">'+
  (!st.isCorrect?'<button type="button" class="btn btn-soft" data-action="verb-correct">✓ Estoy en lo correcto</button>':'')+
  '<button type="button" class="btn btn-plain" data-action="verb-audio">♫ Escuchar</button></div>':
  '<div class="answer-actions"><button type="submit" form="verbForm" class="btn btn-dark">Comprobar</button><button type="button" class="btn btn-plain" data-action="verb-reveal">No me acuerdo · ver solución</button></div>';
 return topbar()+'<section class="study-panel grammar-panel verb-panel">'+
  '<div class="study-exit-row"><button type="button" class="btn btn-sm btn-plain" data-nav="'+(st.custom?'words':'cloze')+'">✕ Salir</button></div>'+
  '<div class="study-progress-line"><span>'+(st.index+1)+' de '+st.questions.length+' · '+escapeHTML(level)+'</span><strong>'+pct+'%</strong></div>'+
  '<div class="progress-track study-track"><div class="progress-fill" style="width:'+pct+'%"></div></div>'+
  '<form id="verbForm"><div class="question-card verb-card">'+card+
  (q.kind==='context'&&!answered?'<input class="field verb-context-input" name="answer" aria-label="Forma verbal que falta" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe la forma que falta…" required>':'')+
  '</div></form>'+result+footer+'</section>';
}
function verbAudio(){
 const q=verbCurrent();if(!q||!verbSession()?.answered)return;
 const fill=q.kind==='context'?(q.context.form==='supine'?q.row.supine[0]:verbForms(q.row,q.context.form)[0]):'';
 const text=q.kind==='context'?q.context.sentence.replace('_____',fill||''):
  q.row.infinitive==='—'?'Jag ska lära mig svenska.':q.row.infinitive;
 audioListenSentence(text);
}
