/* Sveko · Repaso de verbos de la tabla entregada.
   Ejercicios: tabla de formas, huecos contextuales y mezcla.
   Estado por nivel y perfil en grammarProgress/grammarSessions ya sincronizados.
*/
const VERB_DATA=window.SVEKO_VERB_BANK||{verbs:[],contexts:[]};
const VERB_FIELDS=['infinitive','imperative','present','past','supine'];
const VERB_LABELS={infinitive:'Infinitiv',imperative:'Imperativ',present:'Presens',past:'Preteritum',supine:'Supinum'};
function verbRows(){return VERB_DATA.verbs||[]}
function verbContexts(){return VERB_DATA.contexts||[]}
function verbFind(id){return verbRows().find(v=>v.id===id)||null}
let selectedVerbSession=null;
function verbSession(level=activeLevel){return selectedVerbSession?.scope===activeProfile+'|'+level&&page==='verb-drill'?selectedVerbSession:db.grammarSessions?.['verbs-'+level]||null}
function isBookVerb(row){return /^v\d+$/.test(row.id)}
function verbPracticeContexts(row,expressions=false){return verbContexts().filter(x=>x.verbId===row.id&&verbForms(row,x.form).length&&(isBookVerb(row)?(expressions?x.bookBasic===false:x.bookBasic===true):!expressions))}
function selectedVerbPool(ids,kind='context'){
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
 const out=[];while(queues.some(x=>x.length))for(const queue of queues)if(queue.length)out.push(queue.shift());return out;
}
let selectedVerbConfig=null;
function startSelectedVerbs(ids,kind='context'){
 const pool=selectedVerbPool(ids,kind);
 if(!pool.length){toast('No hay ejercicios compatibles con esta selección.');return}
 selectedVerbConfig={ids:[...ids],kind,pool,scope:activeProfile+'|'+activeLevel};
 const old=document.getElementById('selectedVerbSetup');if(old)old.remove();
 const dialog=document.createElement('dialog');dialog.id='selectedVerbSetup';dialog.style.cssText='width:min(430px,90vw);border:1px solid #dfe7df;border-radius:20px;padding:24px;background:#f9faf6;color:#194b3d;box-shadow:0 12px 50px #0002';
 dialog.innerHTML='<form method="dialog"><h2 style="margin:0 0 8px">'+(kind==='expressions'?'Partikelverb y expresiones':'Tu repaso de verbos')+'</h2><p class="muted small">'+ids.length+' verbos seleccionados · '+pool.length+' ejercicios distintos disponibles</p><label for="selectedVerbCount" class="muted small">¿Cuántos ejercicios quieres hacer?</label><div style="display:flex;gap:8px;align-items:center;margin:12px 0"><input class="field" id="selectedVerbCount" type="number" min="1" max="'+pool.length+'" value="'+Math.min(10,pool.length)+'" required style="width:110px"> / '+pool.length+'</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px">'+[10,20,50,100,200].filter(n=>n<=pool.length).map(n=>'<button type="button" class="btn btn-sm btn-soft" data-verb-count="'+n+'">'+n+'</button>').join('')+'<button type="button" class="btn btn-sm btn-soft" data-verb-count="'+pool.length+'">Todos</button></div><div class="answer-actions"><button class="btn btn-dark" value="start">Empezar →</button><button type="button" class="btn btn-plain" data-verb-cancel>Cancelar</button></div></form>';
 document.body.appendChild(dialog);
 dialog.addEventListener('click',e=>{const b=e.target.closest('[data-verb-count]');if(b)dialog.querySelector('input').value=b.dataset.verbCount;if(e.target.closest('[data-verb-cancel]'))dialog.close('cancel')});
 dialog.addEventListener('close',()=>{const n=Number(dialog.querySelector('input').value),go=dialog.returnValue==='start';dialog.remove();if(go&&Number.isInteger(n)&&n>=1&&n<=pool.length&&selectedVerbConfig?.scope===activeProfile+'|'+activeLevel){
  selectedVerbSession={scope:activeProfile+'|'+activeLevel,custom:true,kind,questions:pool.slice(0,n),index:0,answered:false,isCorrect:null,corrected:false,inputs:{},graded:{},startedAt:NOW()};navigate('verb-drill');
 }});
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
 // El infinitivo aparece grande en la cabecera; nunca lo pedimos otra vez como hueco.
 const fields=verbDrillFields(row).filter(f=>f!=='infinitive');
 const count=Math.max(1,Math.min(3,fields.length>1?fields.length-1:fields.length));
 const hidden=shuffle([...fields]).slice(0,count);
 return {kind:'table',id:row.id,verbId:row.id,hidden};
}
function verbRecords(){return grammarRecords()}
function verbRecord(row){return verbRecords()['verb:'+row.id]}
function verbDueCount(){
 const now=NOW();
 return verbRows().filter(v=>!verbRecord(v)||!verbRecord(v).due||verbRecord(v).due<=now).length;
}
function verbSelectQuestions(kind){
 const now=NOW();
 const rows=[...verbRows()],byDue=rows.filter(v=>verbRecord(v)&&verbRecord(v).due<=now)
  .sort((a,b)=>(verbRecord(a).due||0)-(verbRecord(b).due||0));
 const unseen=shuffle(rows.filter(v=>!verbRecord(v)));
 const future=rows.filter(v=>verbRecord(v)&&verbRecord(v).due>now)
  .sort((a,b)=>(verbRecord(a).due||0)-(verbRecord(b).due||0));
 const ordered=[...byDue,...unseen,...future],seen=new Set(),picked=[];
 for(const v of ordered){if(seen.has(v.id))continue;seen.add(v.id);picked.push(v)}
 const contextsByVerb=new Map();
 for(const x of shuffle(rows.flatMap(v=>verbPracticeContexts(v)))){
  const group=contextsByVerb.get(x.verbId)||[];group.push(x);contextsByVerb.set(x.verbId,group);
 }
 const contextChoices=picked.filter(v=>contextsByVerb.has(v.id));
 const questions=[],used=new Set();
 const pickTable=()=>{const v=picked.find(v=>!used.has(v.id));if(!v)return false;
  questions.push(verbMakeTable(v));used.add(v.id);return true};
 const pickContext=()=>{const v=contextChoices.find(v=>!used.has(v.id));if(!v)return false;
  const x=contextsByVerb.get(v.id)[0];questions.push({kind:'context',id:x.id,verbId:v.id});used.add(v.id);return true};
 if(kind==='table')while(questions.length<10&&pickTable()){}
 else if(kind==='context')while(questions.length<10&&pickContext()){}
 else{
  while(questions.length<10){
   if((questions.length%2===0?pickTable():pickContext())||pickTable()||pickContext())continue;
   break;
  }
 }
 return questions;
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
 db.grammarSessions||={};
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
function contextSynonymAnswers(expected,masked,translation,form){
 const original=String(expected||'').trim(),sentence=String(masked||'');
 if(!original||!sentence.includes('_____'))return [];
 const gloss=String(translation||''),tail=sentence.split('_____')[1]||'',out=new Set();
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
  graded.answer=verbEqual(val,[...verbForms(q.row,q.context.form),...verbContextAlternatives(q)]);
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
function verbNext(){
 const st=verbSession(),q=verbCurrent();if(!st||!q||!st.answered)return;
 if(st.custom){st.index++;st.answered=false;st.isCorrect=null;st.corrected=false;st.inputs={};st.graded={};render();return}
 const progress=verbRecords(),id='verb:'+q.row.id;
 const r=progress[id]||{reps:0,interval:0,seen:0,correct:0,wrong:0};
 r.seen++;r.last=NOW();r.lastResult=st.isCorrect?'good':'again';
 if(st.isCorrect){
  r.reps++;r.correct++;
  r.interval=r.reps===1?1:r.reps===2?3:Math.max(4,Math.round((r.interval||3)*2.1));
  r.due=NOW()+r.interval*86400000;
 }else{
  r.reps=0;r.interval=0;r.wrong++;r.due=NOW()+20*60000;
 }
 progress[id]=r;
 st.index++;st.answered=false;st.isCorrect=null;st.corrected=false;st.inputs={};st.graded={};
 if(st.index>=st.questions.length)db.grammarSessions['verbs-'+activeLevel]=null;
 save();render();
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
 return '<div class="verb-headline"><div class="q-kicker">TABLA DE CONJUGACIÓN</div><h2 lang="sv">'+escapeHTML(q.row.infinitive==='—'?'ska / skall':q.row.infinitive)+'</h2><p class="muted">'+escapeHTML(known)+'</p></div>'+ 
  '<div class="verb-table-grid">'+cols+'</div>'+helper;
}
function verbMeaningMarkup(q){
 const base=translationValue('verb:'+q.row.id,q.row.spanish||'');
 const lemma=q.row.infinitive==='—'?'ska / skall':q.row.infinitive;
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
 (answered?verbMeaningMarkup(q)+synonymAcceptedMarkup(st.inputs?.answer,verbForms(q.row,x.form),verbContextAlternatives(q))+'<div role="group" aria-label="Formas del verbo" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:7px;max-width:620px;margin:22px auto 0;color:#747b78;text-align:center">'+VERB_FIELDS.map(field=>'<div style="min-width:0;padding:8px 5px;border:1px solid #e4e6e3;border-radius:10px;background:#f5f6f4;overflow-wrap:anywhere"><div style="font-size:10px;font-weight:600;margin-bottom:5px">'+escapeHTML(VERB_LABELS[field])+'</div><strong lang="sv" style="font-size:12px;font-weight:650;line-height:1.4">'+escapeHTML(field==='infinitive'&&q.row.infinitive==='—'?'—':verbDisplay(q.row,field))+'</strong></div>').join('')+'</div>':'<details class="verb-hint"><summary class="writing-hint-button">💡 Pista</summary><div class="verb-context-helper">Verbo: <strong lang="sv">'+escapeHTML(q.row.infinitive)+'</strong> · '+escapeHTML(VERB_LABELS[x.form])+'</div></details>');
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
 return '<details style="position:relative;margin-left:auto;max-width:100%"><summary aria-label="Ver aviso de confusión entre verbos" title="Ver posible confusión entre verbos" style="cursor:pointer;list-style:none;text-align:right;font-size:16px;line-height:24px;padding:0 5px">⚠️</summary><div style="position:absolute;right:0;top:30px;z-index:5;width:min(560px,82vw);box-sizing:border-box;padding:13px;border:1px solid #e6d9cd;border-radius:12px;background:#fffaf5;color:#795845;box-shadow:0 6px 18px #0001;font-size:12px;line-height:1.55;text-align:left;overflow-wrap:anywhere;max-height:45vh;overflow:auto">'+messages.join('<hr style="border:0;border-top:1px solid #e6d9cd;margin:10px 0">')+'</div></details>';
}
function verbStudyPage(){
 const level=activeLevel,st=verbSession(),q=verbCurrent();
 if(st?.custom&&!q)return topbar()+'<section class="study-panel grammar-panel verb-panel"><div class="card grammar-finish"><div class="finish-emoji">🌟</div><h1>Bra jobbat!</h1><p>Repaso personalizado terminado. Tu progreso habitual no ha cambiado.</p><div class="answer-actions"><button class="btn btn-dark" data-nav="words">Volver a mis palabras</button></div></div></section>';
 if(!st||!q)return topbar()+'<section class="study-panel grammar-panel verb-panel"><div class="card grammar-finish"><div class="finish-emoji">🌟</div><h1>Bra jobbat!</h1><p>Has terminado esta sesión de verbos. Podrás volver a practicar las formas más difíciles más adelante.</p><div class="answer-actions"><button class="btn btn-dark" data-action="verb-again">Otro repaso mixto ↗</button><button class="btn btn-plain" data-nav="cloze">Completa la frase</button></div></div></section>';
 const pct=Math.floor((st.index/st.questions.length)*100),answered=st.answered;
 const card=q.kind==='table'?verbTableCard(q,answered,st):verbContextCard(q,answered,st);
 const result=answered?'<div class="verb-study-feedback '+(st.isCorrect?'good':'not-yet')+'" style="display:flex;align-items:center;gap:8px;position:relative"><div><strong>'+ (st.isCorrect?'✓ ¡Bien!':'↻ Vamos a reforzarlo') +'</strong>'+
  (st.corrected?' · Corregido manualmente':'')+'</div>'+verbConfusionNotice(q,st)+'</div>':'';
 const footer=answered?'<div class="answer-actions"><button type="button" class="btn btn-dark" data-action="verb-next">Siguiente verbo →</button>'+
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
