/* Sveko · Gramática: repaso con huecos para A1 y A2.
   Comparte datos con la cuenta actual pero no modifica el SRS de vocabulario. */
const GRAMMAR_LEVELS=window.SVEKO_GRAMMAR_BANK?.levels||{A1:[],A2:[]};
function grammarRows(level=activeLevel){return GRAMMAR_LEVELS[level]||[]}
function grammarFocus(level=activeLevel){return db.settings?.['grammarFocus'+level]||'all'}
function grammarFiltered(level=activeLevel){
 const topic=grammarFocus(level);
 return grammarRows(level).filter(x=>topic==='all'||x.group===topic);
}
function grammarChooseTopic(topic){
 const options=new Set(grammarRows().map(x=>x.group));
 db.settings['grammarFocus'+activeLevel]=options.has(topic)?topic:'all';
 save();render();
}
function grammarRecords(level=activeLevel){
 db.grammarProgress ||= {A1:{},A2:{}};
 db.grammarProgress[level] ||= {};
 return db.grammarProgress[level];
}
function grammarSession(level=activeLevel){return db.grammarSessions?.[level]||null}
function grammarCurrent(){
 const st=grammarSession();
 if(!st||st.index>=st.ids.length)return null;
 return grammarRows().find(x=>x.id===st.ids[st.index])||null;
}
function grammarDueCount(level=activeLevel){
 const records=grammarRecords(level),now=NOW();
 return grammarFiltered(level).filter(x=>!records[x.id]||!records[x.id].due||records[x.id].due<=now).length;
}
function startGrammar(force=false){
 const current=grammarSession();
 if(!force&&current&&Array.isArray(current.ids)&&current.index<current.ids.length){navigate('grammar');return}
 const records=grammarRecords(),now=NOW(),pool=grammarFiltered();
 const due=pool.filter(x=>records[x.id]&&records[x.id].due<=now).sort((a,b)=>(records[a.id].due||0)-(records[b.id].due||0));
 const fresh=shuffle(pool.filter(x=>!records[x.id]));
 let chosen=[...due.slice(0,5),...fresh.slice(0,10)];
 if(chosen.length<10)chosen.push(...due.slice(5,15));
 if(force&&chosen.length<10){
  const seen=new Set(chosen.map(x=>x.id));
  chosen.push(...shuffle(pool.filter(x=>!seen.has(x.id))).slice(0,10-chosen.length));
 }
 chosen=shuffle(chosen.slice(0,10));
 db.grammarSessions ||= {};
 db.grammarSessions[activeLevel]={ids:chosen.map(x=>x.id),index:0,answered:false,isCorrect:null,corrected:false,typed:'',hints:0,startedAt:NOW()};
 save();navigate('grammar');
}
function grammarAnswer(value){
 const st=grammarSession(),exercise=grammarCurrent();
 if(!st||!exercise||st.answered)return;
 const typed=String(value||'').trim();
 if(!typed)return;
 st.answered=true;st.typed=typed;
 st.isCorrect=normSwedish(typed)===normSwedish(exercise.answer);
 st.corrected=false;save();render();
}
// Las ayudas y etiquetas nunca deben revelar la respuesta antes del intento.
function grammarCorrection(){
 const st=grammarSession();
 if(!st||!grammarCurrent()||!st.answered||st.isCorrect!==false)return;
 st.isCorrect=true;st.corrected=true;save();render();
}
function grammarHint(){
 const st=grammarSession(),ex=grammarCurrent();
 if(!st||!ex||st.answered)return;
 st.hints=Math.min(2,(st.hints||0)+1);save();render();
}
function grammarNext(){
 const st=grammarSession(),ex=grammarCurrent();
 if(!st||!ex||!st.answered)return;
 const records=grammarRecords(),prev=records[ex.id]||{reps:0,interval:0,seen:0,correct:0,wrong:0};
 prev.seen+=1;prev.last=NOW();prev.lastResult=st.isCorrect?'good':'again';
 const a=todayActivity();a.reviews++;a.correct=(a.correct||0)+(st.isCorrect?1:0);
 if(st.isCorrect){
  prev.reps+=1;prev.correct+=1;
  prev.interval=prev.reps===1?1:prev.reps===2?3:Math.max(4,Math.round((prev.interval||3)*2.1));
  prev.due=NOW()+prev.interval*86400000;
 }else{
  prev.reps=0;prev.interval=0;prev.wrong+=1;
  prev.due=NOW()+20*60000;
 }
 records[ex.id]=prev;
 st.index++;st.answered=false;st.isCorrect=null;st.corrected=false;st.typed='';st.hints=0;
 if(st.index>=st.ids.length)db.grammarSessions[activeLevel]=null;
 save();render();
}
function grammarPage(){
 const level=activeLevel,rows=grammarFiltered(),st=grammarSession(),ex=grammarCurrent();
 const learned=grammarRows().filter(x=>grammarRecords()[x.id]).length;
 if(!st||!ex){
  return topbar()+
  '<section class="study-panel grammar-panel"><div class="page-head"><div class="eyebrow">GRAMÁTICA · '+escapeHTML(level)+'</div><h1>Huecos de gramática</h1></div>'+
  '<div class="grammar-topic-row"><label class="muted" for="grammarTopic">¿Qué quieres practicar?</label><select class="field" id="grammarTopic" aria-label="Tema de gramática"><option value="all"'+(grammarFocus()==='all'?' selected':'')+'>Todos los temas · '+escapeHTML(level)+'</option>'+[...new Set(grammarRows().map(x=>x.group))].map(group=>'<option value="'+escapeHTML(group)+'"'+(grammarFocus()===group?' selected':'')+'>'+escapeHTML(group.charAt(0)+group.slice(1).toLowerCase())+'</option>').join('')+'</select></div>'+
  '<div class="card grammar-finish"><div class="finish-emoji">🌿</div><h2>'+(learned?'Bra jobbat!':'Aprende la gramática practicando')+'</h2>'+
  '<p class="muted">'+(learned?'Puedes volver cuando toque repasar o practicar libremente.':'Hasta 10 frases por sesión, con corrección y una explicación breve.')+'</p>'+
  '<p class="muted">'+rows.length+' ejercicios disponibles · '+grammarDueCount()+' pendientes</p>'+
  '<div class="answer-actions"><button class="btn btn-dark" data-action="grammar-start">Empezar repaso ↗</button>'+
  '<button class="btn btn-plain" data-action="grammar-free">Práctica libre</button>'+
  '<button class="btn btn-plain" data-nav="cloze">Volver</button></div></div></section>';
 }
 const total=st.ids.length,index=st.index,pct=Math.round(index/total*100),answered=st.answered;
 const segments=ex.sentence.split('_____');
 const sentence=escapeHTML(segments[0])+'<span class="grammar-blank">'+(answered?escapeHTML(ex.answer):'_____')+'</span>'+escapeHTML(segments[1]);
 const answerChars=[...ex.answer],answerSize=answerChars.length;
 const hintText=!answered&&st.hints?
  (answerSize===1?'Tiene 1 letra':
  'Empieza por «'+escapeHTML(answerChars[0])+'» · '+answerSize+' letras'+
  (st.hints>1&&answerSize>2?' · '+escapeHTML(answerChars.slice(0,Math.min(3,answerSize-1)).join(''))+'…':'')) : '';
 const result=answered?'<div class="grammar-revealed"><span class="'+(st.isCorrect?'grammar-good':'grammar-bad')+'">'+
  (st.isCorrect?'✓ Correcto':'↻ Sigue practicando')+(st.corrected?' · Corregido manualmente':'')+'</span>'+
  '<p class="grammar-why">'+escapeHTML(ex.why)+'</p>'+contextUsageMarkup(ex.answer,ex.sentence)+'<button class="btn btn-sm btn-soft" type="button" data-action="audio-grammar">♫ Escuchar frase</button></div>':'';
 const footer=answered?
  '<div class="answer-actions"><button class="btn btn-dark" data-action="grammar-next">Siguiente ejercicio →</button>'+
   (!st.isCorrect?'<button class="btn btn-soft" data-action="grammar-correct">✓ Estoy en lo correcto</button>':'')+'</div>':
  '<form id="grammarAnswerForm" class="grammar-form"><input class="field" id="grammarAnswer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Completa el hueco…" aria-label="Escribe la palabra que falta" required>'+
  '<button class="btn btn-dark" type="submit">Comprobar</button></form><div class="grammar-hints"><button class="btn btn-sm btn-plain" data-action="grammar-hint">'+(st.hints?'Otra pista':'💡 Pista')+'</button>'+
  '<span class="muted">'+hintText+'</span></div>';
 return topbar()+'<section class="study-panel grammar-panel"><div class="study-exit-row"><button class="btn btn-sm btn-plain" data-nav="cloze">✕ Salir</button></div>'+
  '<div class="study-progress-line"><span>'+(index+1)+' de '+total+' · Gramática '+escapeHTML(level)+'</span><strong>'+pct+'%</strong></div>'+
  '<div class="progress-track study-track"><div class="progress-fill" style="width:'+pct+'%"></div></div>'+
  '<div class="question-card grammar-card"><div class="q-decor" aria-hidden="true">✳</div><div class="q-kicker">'+escapeHTML(answered?ex.topic:('Gramática · '+level))+'</div>'+
  '<div class="grammar-question">'+sentence+'</div><p class="grammar-translation">'+escapeHTML(translatedSentence(ex.full||ex.sentence.replace('_____',ex.answer),ex.translation))+'</p>'+result+'</div>'+footer+'</section>';
}
