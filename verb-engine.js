/* Sveko · Repaso de verbos de la tabla entregada.
   Ejercicios: tabla de formas, huecos contextuales y mezcla.
   Estado por nivel y perfil en grammarProgress/grammarSessions ya sincronizados.
*/
const VERB_DATA=window.SVEKO_VERB_BANK||{verbs:[],contexts:[]};
const VERB_FIELDS=['infinitive','imperative','present','past','supine'];
const VERB_LABELS={infinitive:'Infinitivo',imperative:'Imperativo',present:'Presente',past:'Pretérito',supine:'Perfecto'};
function verbRows(){return VERB_DATA.verbs||[]}
function verbContexts(){return VERB_DATA.contexts||[]}
function verbFind(id){return verbRows().find(v=>v.id===id)||null}
function verbSession(level=activeLevel){return db.grammarSessions?.['verbs-'+level]||null}
function verbCurrent(){
 const st=verbSession();if(!st||!Array.isArray(st.questions)||st.index>=st.questions.length)return null;
 const q=st.questions[st.index];if(!q)return null;
 const row=verbFind(q.verbId);if(!row)return null;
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
 if(field==='supine'&&row.special)return (row.supine||[]).join(' / ')||'—';
 if(field==='supine')return (row.supine||[]).map(x=>'har '+x).join(' / ');
 return forms.length?forms.join(' / '):'—';
}
function verbDrillFields(row){return VERB_FIELDS.filter(f=>verbForms(row,f).length&&!(row.special&&f==='infinitive'&&row.infinitive==='vara tvungen'))}
function verbMakeTable(row){
 const fields=verbDrillFields(row);
 // Al menos una forma siempre visible; los defectivos solo ocultan una.
 const count=Math.max(1,Math.min(3,fields.length-1));
 let hidden=shuffle([...fields]).slice(0,count);
 if(fields.length>2 && hidden.length===fields.length)hidden=hidden.slice(0,-1);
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
 for(const x of shuffle([...verbContexts()])){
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
function verbAnswer(values){
 const st=verbSession(),q=verbCurrent();
 if(!st||!q||st.answered)return;
 const entered=values&&typeof values==='object'?values:{};
 const graded={},answers={};
 if(q.kind==='context'){
  const val=String(entered.answer||'').trim();
  if(!val)return;
  answers.answer=val;
  graded.answer=verbEqual(val,verbForms(q.row,q.context.form));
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
 const known=q.row.spanish,helper=q.row.special?'<p class="muted small">'+escapeHTML(q.row.note)+'</p>':'';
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
 return '<div class="verb-headline"><div class="q-kicker">TABLA DE CONJUGACIÓN</div><h2>'+escapeHTML(q.hidden.includes('infinitive')?'Completa el verbo':q.row.infinitive==='—'?'ska / skall':q.row.infinitive)+'</h2><p class="muted">'+escapeHTML(known)+'</p></div>'+ 
  '<div class="verb-table-grid">'+cols+'</div>'+helper+
  (answered?'<p class="muted small verb-note">El perfecto se forma con <strong>har + supino</strong> (por ejemplo, <em>har skrivit</em>). También se acepta escribir solo el supino.</p>':'');
}
function verbContextCard(q,answered,st){
 const x=q.context,fragments=x.sentence.split('_____');
 const answerText=x.form==='supine'?q.row.supine.join(' / '):verbDisplay(q.row,x.form);
 const sentence=escapeHTML(fragments[0])+'<span class="grammar-blank">'+(answered?escapeHTML(answerText):'_____')+'</span>'+escapeHTML(fragments[1]||'');
 return '<div class="q-kicker">VERBOS EN CONTEXTO</div><h2 class="verb-sentence" lang="sv">'+sentence+'</h2>'+
 '<p class="muted">'+escapeHTML(x.translation)+'</p>'+
 '<div class="verb-context-helper">Verbo: <strong lang="sv">'+escapeHTML(q.row.infinitive)+'</strong> · '+escapeHTML(VERB_LABELS[x.form])+'</div>'+
 (answered?'<p class="muted small">'+escapeHTML(x.why)+'</p>':'');
}
function verbStudyPage(){
 const level=activeLevel,st=verbSession(),q=verbCurrent();
 if(!st||!q)return topbar()+'<section class="study-panel grammar-panel verb-panel"><div class="card grammar-finish"><div class="finish-emoji">🌟</div><h1>Bra jobbat!</h1><p>Has terminado esta sesión de verbos. Podrás volver a practicar las formas más difíciles más adelante.</p><div class="answer-actions"><button class="btn btn-dark" data-nav="verbs">Volver a Verbos</button><button class="btn btn-plain" data-nav="cloze">Completa la frase</button></div></div></section>';
 const pct=Math.floor((st.index/st.questions.length)*100),answered=st.answered;
 const card=q.kind==='table'?verbTableCard(q,answered,st):verbContextCard(q,answered,st);
 const result=answered?'<div class="verb-study-feedback '+(st.isCorrect?'good':'not-yet')+'"><strong>'+ (st.isCorrect?'✓ ¡Bien!':'↻ Vamos a reforzarlo') +'</strong>'+
  (st.corrected?' · Corregido manualmente':'')+'</div>':'';
 const footer=answered?'<div class="answer-actions"><button type="button" class="btn btn-dark" data-action="verb-next">Siguiente verbo →</button>'+
  (!st.isCorrect?'<button type="button" class="btn btn-soft" data-action="verb-correct">✓ Estoy en lo correcto</button>':'')+
  '<button type="button" class="btn btn-plain" data-action="verb-audio">♫ Escuchar</button></div>':
  '<div class="answer-actions"><button type="submit" form="verbForm" class="btn btn-dark">Comprobar</button><button type="button" class="btn btn-plain" data-action="verb-reveal">No me acuerdo · ver solución</button></div>';
 return topbar()+'<section class="study-panel grammar-panel verb-panel">'+
  '<div class="study-exit-row"><button type="button" class="btn btn-sm btn-plain" data-nav="verbs">✕ Salir</button></div>'+
  '<div class="study-progress-line"><span>'+(st.index+1)+' de '+st.questions.length+' · '+escapeHTML(level)+'</span><strong>'+pct+'%</strong></div>'+
  '<div class="progress-track study-track"><div class="progress-fill" style="width:'+pct+'%"></div></div>'+
  '<form id="verbForm"><div class="question-card verb-card">'+card+
  (q.kind==='context'&&!answered?'<input class="field verb-context-input" name="answer" aria-label="Forma verbal que falta" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe la forma que falta…" required>':'')+
  '</div></form>'+result+footer+'</section>';
}
function verbLandingPage(){
 const level=activeLevel,st=verbSession(),learned=verbRows().filter(x=>verbRecord(x)).length;
 const count=verbRows().length,ctx=verbContexts().length;
 return topbar()+'<section class="study-panel grammar-panel verb-panel"><div class="page-head"><div class="eyebrow">'+escapeHTML(level)+' · TU ESPACIO DE ESTUDIO</div><h1>Repasar verbos</h1><p class="muted">Practica los verbos de tus tablas, con explicaciones breves y sin repetir la misma palabra hasta acertarla.</p></div>'+
  '<div class="verb-overview"><span>'+count+' verbos de tu lista</span><span>'+ctx+' frases originales</span><span>'+learned+' practicados</span></div>'+
  (st?.questions?.length?'<div class="verb-resume card"><strong>Tu sesión está guardada</strong><span>Vas por la pregunta '+(st.index+1)+' de '+st.questions.length+'.</span><button class="btn btn-dark" data-action="verb-resume">Continuar sesión →</button></div>':'')+
  '<div class="grid verb-mode-grid">'+
  '<button class="cloze-choice" data-verb-mode="table"><span class="cloze-choice-icon">📋</span><strong>Completar la tabla</strong><span>Infinitivo, imperativo, presente, pretérito y perfecto.</span><small>10 verbos · practicar ↗</small></button>'+
  '<button class="cloze-choice" data-verb-mode="context"><span class="cloze-choice-icon">✍️</span><strong>Huecos en frases</strong><span>Escoge la forma correcta según el tiempo y contexto.</span><small>10 oraciones · practicar ↗</small></button>'+
  '<button class="cloze-choice" data-verb-mode="mixed"><span class="cloze-choice-icon">✨</span><strong>Repaso mixto</strong><span>Alterna tablas y frases, sin repetir un verbo dentro de la sesión.</span><small>10 retos · practicar ↗</small></button>'+
  '</div><div class="verb-source-note"><strong>Sobre los verbos especiales:</strong> la lista incluye algunos auxiliares o expresiones defectivas (bör, måste, ska) que no se conjugan como un verbo normal. Se enseñan con notas, sin preguntarte formas que no se usan habitualmente.</div>'+
  '<div class="cloze-return"><button class="btn btn-plain btn-sm" data-nav="cloze">← Completa la frase</button></div></section>';
}
function verbAudio(){
 const q=verbCurrent();if(!q||!verbSession()?.answered)return;
 const fill=q.kind==='context'?(q.context.form==='supine'?q.row.supine[0]:verbForms(q.row,q.context.form)[0]):'';
 const text=q.kind==='context'?q.context.sentence.replace('_____',fill||''):
  q.row.infinitive==='—'?'Jag ska lära mig svenska.':q.row.infinitive;
 audioListenSentence(text);
}
