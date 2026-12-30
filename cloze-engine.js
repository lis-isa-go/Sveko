/* Sveko · Completa la frase: vocabulario, gramática y sesión combinada.
   SRS independiente para ambos tipos, compartiendo los registros existentes.
   No modifica ni migra el progreso de Lis y Carla. */
function clozePage(){
 const level=activeLevel;
 const vocabCount=WORDS.filter(w=>!w.reviewPending&&!w.duplicateOf&&hasGap(w)).length;
 const grammarCount=grammarRows().length;
 const verbCount=verbRows().length;
 const vocabSaved=!!savedStudySession('gap');
 const grammarSaved=!!grammarCurrent();
 const mixedSaved=!!clozeMixedCurrent();
 return topbar()+
  '<section class="study-panel cloze-panel"><div class="page-head cloze-header"><div class="eyebrow">'+escapeHTML(level)+' · TU ESPACIO DE ESTUDIO</div><h1>Completa la frase</h1><p class="muted">Elige cómo quieres practicar hoy.</p></div>'+
  '<div class="grid cloze-choice-grid">'+
  '<button class="cloze-choice" data-action="cloze-vocab"><span class="cloze-choice-icon">📝</span><strong>Vocabulario</strong><span>Frases con palabras suecas</span><small>'+vocabCount+' ejemplos · '+(vocabSaved?'Continuar':'Practicar')+' ↗</small></button>'+
  '<button class="cloze-choice" data-action="cloze-grammar"><span class="cloze-choice-icon">🧠</span><strong>Gramática</strong><span>Reglas, plurales y bisatser</span><small>'+grammarCount+' ejercicios · '+(grammarSaved?'Continuar':'Elegir tema')+' ↗</small></button>'+
  '<button class="cloze-choice" data-action="cloze-verbs"><span class="cloze-choice-icon">🔤</span><strong>Verbos</strong><span>Completa conjugaciones y tiempos verbales</span><small>'+verbCount+' verbos · Repaso mixto ↗</small></button>'+
  '<button class="cloze-choice" data-action="cloze-combined"><span class="cloze-choice-icon">✨</span><strong>Combinado</strong><span>Alterna vocabulario y gramática</span><small>'+ (mixedSaved?'Continuar sesión':'10 preguntas variadas')+' ↗</small></button>'+
  '</div><div class="cloze-return"><button class="btn btn-plain btn-sm" data-nav="home">← Volver al inicio</button></div></section>';
}
function clozeMixedSession(level=activeLevel){return db.grammarSessions?.['clozeMix-'+level]||null}
function clozeMixedCurrent(){
 const st=clozeMixedSession();if(!st||!Array.isArray(st.queue)||!Number.isInteger(st.index)||st.index>=st.queue.length)return null;
 const item=st.queue[st.index];if(!item)return null;
 if(item.kind==='grammar'){
  const exercise=grammarRows().find(x=>x.id===item.id);
  return exercise?{kind:'grammar',id:item.id,sentence:exercise.sentence,answer:exercise.answer,translation:exercise.translation,why:exercise.why,topic:exercise.topic}:null;
 }
 if(item.kind==='vocab'){
  const word=byId(item.id),ex=word&&gapExample(word);
  return ex?{kind:'vocab',id:item.id,sentence:ex.masked,answer:ex.answer||word.sv,translation:ex.translation,why:'',topic:ex.topic}:null;
 }
 return null;
}
function clozeMixedEligibleVocab(){
 const now=NOW();
 const valid=WORDS.filter(w=>!w.reviewPending&&!w.duplicateOf&&hasGap(w)&&!record(w.id)?.archived);
 const due=valid.filter(w=>record(w.id)&&(!record(w.id).due||record(w.id).due<=now))
  .sort((a,b)=>(record(a.id)?.due||0)-(record(b.id)?.due||0));
 const unseen=shuffle(valid.filter(w=>!record(w.id)));
 const future=valid.filter(w=>record(w.id)&&record(w.id).due>now)
  .sort((a,b)=>(record(a.id).due||0)-(record(b.id).due||0));
 return [...due,...unseen,...future];
}
function startClozeMixed(force=false){
 const saved=clozeMixedSession();
 if(!force&&saved?.queue&&saved.index<saved.queue.length){navigate('cloze-mixed');return}
 const now=NOW(),records=grammarRecords();
 const pool=grammarFiltered();
 const grammarDue=pool.filter(x=>records[x.id]&&records[x.id].due<=now)
  .sort((a,b)=>(records[a.id].due||0)-(records[b.id].due||0));
 const grammarUnseen=shuffle(pool.filter(x=>!records[x.id]));
 const grammarLater=pool.filter(x=>records[x.id]&&records[x.id].due>now)
  .sort((a,b)=>(records[a.id].due||0)-(records[b.id].due||0));
 const grammarPick=[...grammarDue,...grammarUnseen,...grammarLater].slice(0,5).map(x=>({kind:'grammar',id:x.id}));
 const vocabPick=clozeMixedEligibleVocab().slice(0,5).map(x=>({kind:'vocab',id:x.id}));
 const queue=[];
 for(let i=0;i<5;i++){if(vocabPick[i])queue.push(vocabPick[i]);if(grammarPick[i])queue.push(grammarPick[i])}
 if(!queue.length){toast('Todavía no hay ejercicios disponibles en este nivel.');return}
 db.grammarSessions||={};
 db.grammarSessions['clozeMix-'+activeLevel]={queue,index:0,answered:false,isCorrect:null,corrected:false,typed:'',startedAt:NOW()};
 save();navigate('cloze-mixed');
}
function clozeMixedAnswer(value){
 const st=clozeMixedSession(),ex=clozeMixedCurrent();
 if(!st||!ex||st.answered)return;
 const typed=String(value||'').trim();
 if(!typed)return;
 st.answered=true;st.typed=typed;
 st.isCorrect=ex.kind==='vocab'?(checkWriting(typed,ex.answer,false)||sentenceAnswerCorrect(typed,ex.answer,ex.sentence,ex.translation)):normSwedish(typed)===normSwedish(ex.answer);
 st.corrected=false;save();render();
}
function clozeMixedCorrection(){
 const st=clozeMixedSession();if(!st||!clozeMixedCurrent()||!st.answered||st.isCorrect!==false)return;
 st.isCorrect=true;st.corrected=true;save();render();
}
function clozeMixedRateVocabulary(id,correct){
 const now=NOW(),day=86400000;
 let r=record(id);
 if(!r){
  r={reps:0,ease:2.5,interval:0,due:0,archived:false,firstSeen:localDate(),last:0,lapses:0,views:0};
  db.records[recordKey(id)]=r;
  todayActivity().new++;
 }
 r.ease=Number(r.ease)||2.5;r.reps=Number(r.reps)||0;r.interval=Number(r.interval)||0;
 r.archived=false;
 if(correct){
  r.interval=r.reps===0?1:r.reps===1?3:Math.max(2,Math.round(r.interval*r.ease));
  r.reps++;r.due=now+r.interval*day;
 }else{
  r.ease=Math.max(1.3,r.ease-.2);r.reps=0;r.interval=0;
  r.lapses=(r.lapses||0)+1;r.due=now+5*60000;
 }
 r.last=now;r.views=(r.views||0)+1;
 const a=todayActivity();a.reviews++;if(correct)a.correct++;
}
function clozeMixedRateGrammar(id,correct){
 const records=grammarRecords(),previous=records[id]||{reps:0,interval:0,seen:0,correct:0,wrong:0};
 previous.seen+=1;previous.last=NOW();previous.lastResult=correct?'good':'again';
 if(correct){
  previous.reps+=1;previous.correct+=1;
  previous.interval=previous.reps===1?1:previous.reps===2?3:Math.max(4,Math.round((previous.interval||3)*2.1));
  previous.due=NOW()+previous.interval*86400000;
 }else{
  previous.reps=0;previous.interval=0;previous.wrong+=1;previous.due=NOW()+20*60000;
 }
 records[id]=previous;
}
function clozeMixedNext(){
 const st=clozeMixedSession(),ex=clozeMixedCurrent();if(!st||!ex||!st.answered)return;
 if(ex.kind==='vocab')clozeMixedRateVocabulary(ex.id,st.isCorrect);
 else clozeMixedRateGrammar(ex.id,st.isCorrect);
 st.index++;st.answered=false;st.isCorrect=null;st.corrected=false;st.typed='';
 if(st.index>=st.queue.length)db.grammarSessions['clozeMix-'+activeLevel]=null;
 save();render();
}
function clozeMixedPage(){
 const st=clozeMixedSession(),ex=clozeMixedCurrent();
 if(!st||!ex)return topbar()+'<section class="study-panel cloze-panel"><div class="card grammar-finish"><div class="finish-emoji">🌟</div><h1>Bra jobbat!</h1><p>Has terminado tu repaso combinado de vocabulario y gramática.</p><div class="answer-actions"><button class="btn btn-dark" data-action="cloze-combined">Otro repaso ↗</button><button class="btn btn-plain" data-nav="cloze">Volver a Completa la frase</button></div></div></section>';
 const answered=st.answered,total=st.queue.length,pct=Math.round(st.index/total*100);
 const pieces=ex.sentence.split('_____');
 const sentence=escapeHTML(pieces[0])+'<span class="grammar-blank">'+(answered?escapeHTML(ex.answer):'_____')+'</span>'+escapeHTML(pieces[1]||'');
 const detail=answered?
  '<div class="grammar-revealed"><span class="'+(st.isCorrect?'grammar-good':'grammar-bad')+'">'+
  (st.isCorrect?'✓ Correcto':'↻ Sigue practicando')+(st.corrected?' · Corregido manualmente':'')+'</span>'+
  (ex.why?'<p class="grammar-why">'+escapeHTML(ex.why)+'</p>':'')+(ex.kind==='vocab'?synonymAcceptedMarkup(st.typed,ex.answer,contextSynonymAnswers(ex.answer,ex.sentence,ex.translation))+contextUsageMarkup(ex.answer,ex.sentence):contextUsageMarkup(ex.answer,ex.sentence))+'<button class="btn btn-sm btn-soft" type="button" data-action="audio-cloze">♫ Escuchar frase</button></div>':'';
 const footer=answered?'<div class="answer-actions"><button class="btn btn-dark" data-action="cloze-mixed-next">Siguiente frase →</button>'+
  (!st.isCorrect?'<button class="btn btn-soft" data-action="cloze-mixed-correct">✓ Estoy en lo correcto</button>':'')+'</div>':
  '<form id="clozeMixedAnswerForm" class="grammar-form"><input class="field" id="clozeMixedAnswer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Completa el hueco…" aria-label="Escribe la palabra que falta" required><button class="btn btn-dark" type="submit">Comprobar</button></form>';
 return topbar()+'<section class="study-panel grammar-panel cloze-panel">'+
  '<div class="study-exit-row"><button class="btn btn-sm btn-plain" data-nav="cloze">✕ Salir</button></div>'+
  '<div class="study-progress-line"><span>'+(st.index+1)+' de '+total+' · Combinado '+escapeHTML(activeLevel)+'</span><strong>'+pct+'%</strong></div>'+
  '<div class="progress-track study-track"><div class="progress-fill" style="width:'+pct+'%"></div></div>'+
  '<div class="question-card grammar-card"><div class="q-decor" aria-hidden="true">✳</div>'+
  '<div class="q-kicker">'+escapeHTML(answered?ex.topic:(ex.kind==='grammar'?'GRAMÁTICA':'VOCABULARIO'))+'</div>'+
  '<div class="grammar-question">'+sentence+'</div><p class="grammar-translation">'+escapeHTML(translatedSentence(ex.sentence.replace('_____',ex.answer),ex.translation))+'</p>'+detail+'</div>'+footer+'</section>';
}
