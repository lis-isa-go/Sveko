/* Sveko · Ordenar palabras: práctica de sintaxis A1/A2.
   Comparte los registros de gramática, pero usa identificadores y sesiones propios.
   No modifica el SRS ni los registros de vocabulario de Lis ni Carla. */
const ORDER_LEVELS=window.SVEKO_ORDER_BANK?.levels||{A1:[],A2:[]};
const B1_ORDER_ROWS=(()=>{const seen=new Set(),out=[];for(const w of window.SVEKO_B1_WORDS||[]){const e=w.example;if(w.duplicateOf||!e?.sentence||!e.translation||seen.has(e.sentence)||!/^\p{Lu}[^.!?;:]+[.!?]$/u.test(e.sentence))continue;const tokens=e.sentence.slice(0,-1).split(/\s+/);if(tokens.length<4||tokens.length>16)continue;seen.add(e.sentence);out.push({id:'b1-o'+w.kellyId,group:'Vocabulario Kelly B1',topic:'Vocabulario en contexto',sentence:e.sentence,translation:e.translation,tokens,ending:e.sentence.slice(-1),why:''})}return out})();
function orderRows(level=activeLevel){return level==='B1'?B1_ORDER_ROWS:ORDER_LEVELS[level]||[]}
function orderFocus(level=activeLevel){return db.settings?.['orderFocus'+level]||'all'}
function orderFiltered(level=activeLevel){
 const group=orderFocus(level);
 return orderRows(level).filter(x=>group==='all'||x.group===group);
}
function orderChooseTopic(group){
 const options=new Set(orderRows().map(x=>x.group));
 db.settings['orderFocus'+activeLevel]=options.has(group)?group:'all';
 save();render();
}
function orderSession(level=activeLevel){return db.grammarSessions?.['order-'+level]||null}
function orderCurrent(){
 const st=orderSession();
 if(!st||st.index>=st.ids.length)return null;
 return orderRows().find(x=>x.id===st.ids[st.index])||null;
}
function orderDueCount(level=activeLevel){
 const records=grammarRecords(level),now=NOW();
 return orderFiltered(level).filter(x=>!records[x.id]||!records[x.id].due||records[x.id].due<=now).length;
}
function startOrder(force=false){
 const current=orderSession();
 if(!force&&current&&Array.isArray(current.ids)&&current.index<current.ids.length){navigate('order');return}
 const records=grammarRecords(),now=NOW(),pool=orderFiltered();
 const due=pool.filter(x=>records[x.id]&&records[x.id].due<=now).sort((a,b)=>(records[a.id].due||0)-(records[b.id].due||0));
 const fresh=shuffle(pool.filter(x=>!records[x.id]));
 let chosen=[...due.slice(0,5),...fresh.slice(0,10)];
 if(chosen.length<10)chosen.push(...due.slice(5,15));
 if(force&&chosen.length<10){
  const seen=new Set(chosen.map(x=>x.id));
  chosen.push(...shuffle(pool.filter(x=>!seen.has(x.id))).slice(0,10-chosen.length));
 }
 chosen=shuffle(chosen.slice(0,10));
 if(!chosen.length){toast('Ahora no hay frases pendientes. Puedes elegir «Práctica libre».');return}
 db.grammarSessions ||= {};
 db.grammarSessions['order-'+activeLevel]={
  ids:chosen.map(x=>x.id),index:0,answered:false,isCorrect:null,
  corrected:false,selected:[],options:[],typed:'',startedAt:NOW()
 };
 orderShuffleOptions();
 save();navigate('order');
}
function orderShuffleOptions(){
 const st=orderSession(),ex=orderCurrent();if(!st||!ex)return;
 const pieces=ex.tokens.map((txt,original)=>({txt,original}));
 st.options=shuffle(pieces);
 if(st.options.every((t,i)=>t.original===i)&&pieces.length>1)st.options.reverse();
 st.selected=[];
}
function orderPick(index){
 const st=orderSession(),ex=orderCurrent();
 if(!st||!ex||st.answered||!Number.isInteger(index)||index<0||index>=st.options.length||st.selected.includes(index))return;
 st.selected.push(index);
 if(st.selected.length===st.options.length){
  st.answered=true;
  st.typed=st.selected.map(i=>st.options[i].txt).join(' ');
  // Compara las palabras completas. Las fichas admiten la revisión manual si
  // el estudiante forma una variante válida, pero distinta de la prevista.
  st.isCorrect=st.typed.toLocaleLowerCase('sv-SE')===ex.tokens.join(' ').toLocaleLowerCase('sv-SE');
 }
 save();render();
}
function orderUnpick(index){
 const st=orderSession();if(!st||st.answered||!Number.isInteger(index)||index<0||index>=st.selected.length)return;
 st.selected.splice(index,1);save();render();
}
function orderCorrection(){
 const st=orderSession();
 if(!st||!orderCurrent()||!st.answered||st.isCorrect!==false)return;
 st.isCorrect=true;st.corrected=true;save();render();
}
function orderNext(){
 const st=orderSession(),ex=orderCurrent();
 if(!st||!ex||!st.answered)return;
 const records=grammarRecords(),prev=records[ex.id]||{reps:0,interval:0,seen:0,correct:0,wrong:0};
 prev.seen+=1;prev.last=NOW();prev.lastResult=st.isCorrect?'good':'again';
 if(st.isCorrect){
  prev.reps+=1;prev.correct+=1;
  prev.interval=prev.reps===1?1:prev.reps===2?3:Math.max(4,Math.round((prev.interval||3)*2.1));
  prev.due=NOW()+prev.interval*86400000;
 }else{
  prev.reps=0;prev.interval=0;prev.wrong+=1;
  prev.due=NOW()+20*60000;
 }
 records[ex.id]=prev;
 st.index++;st.answered=false;st.isCorrect=null;st.corrected=false;st.typed='';
 if(st.index>=st.ids.length)db.grammarSessions['order-'+activeLevel]=null;
 else orderShuffleOptions();
 save();render();
}
function orderPage(){
 const level=activeLevel,rows=orderFiltered(),st=orderSession(),ex=orderCurrent();
 const learned=orderRows().filter(x=>grammarRecords()[x.id]).length;
 if(!st||!ex){
  return topbar()+
   '<section class="study-panel grammar-panel order-panel"><div class="page-head"><div class="eyebrow">GRAMÁTICA · '+escapeHTML(level)+'</div><h1>Ordenar palabras</h1><p class="muted">Ordena frases completas para practicar la estructura del sueco. En A2 también trabajamos las bisatser y la regla BIFF.</p></div>'+
   '<div class="grammar-topic-row"><label class="muted" for="orderTopic">¿Qué quieres ordenar?</label><select class="field" id="orderTopic" aria-label="Tipo de oración"><option value="all"'+(orderFocus()==='all'?' selected':'')+'>Todos los temas · '+escapeHTML(level)+'</option>'+
   [...new Set(orderRows().map(x=>x.group))].map(group=>'<option value="'+escapeHTML(group)+'"'+(orderFocus()===group?' selected':'')+'>'+escapeHTML(group)+'</option>').join('')+'</select></div>'+
   '<div class="card grammar-finish"><div class="finish-emoji">🧱</div><h2>'+ (learned?'Fortsätt så!':'Construye frases en sueco') +'</h2>'+
   '<p class="muted">Ordena las palabras, comprueba tu frase y descubre una mini explicación gramatical.</p>'+
   '<p class="muted">'+rows.length+' oraciones disponibles · '+orderDueCount()+' pendientes</p>'+
   '<div class="answer-actions"><button class="btn btn-dark" data-action="order-start">Empezar a ordenar ↗</button>'+
   '<button class="btn btn-plain" data-action="order-free">Práctica libre</button>'+
   (level==='A1'?'<button class="btn btn-plain" data-action="tiles-vocab">'+(savedStudySession('tiles')?'Continuar orden de vocabulario':'Ordenar vocabulario clásico')+'</button>':'')+
   '<button class="btn btn-plain" data-nav="home">Volver</button></div></div></section>';
 }
 const index=st.index,total=st.ids.length,pct=Math.round(index/total*100),answered=st.answered;
 const selected=(st.selected||[]).map((i,j)=>'<button class="tile chosen" data-order-remove="'+j+'" '+(answered?'disabled':'')+'>'+escapeHTML(st.options[i]?.txt||'')+'</button>').join('');
 const words=st.options.map((o,i)=>'<button class="tile" data-order-tile="'+i+'" '+(answered||st.selected.includes(i)?'disabled':'')+'>'+escapeHTML(o.txt)+'</button>').join('');
 const result=answered?'<div class="order-explanation"><div class="feedback '+(st.isCorrect?'':'bad')+'">'+
  (st.isCorrect?'✓ ¡Bien ordenado!':'↻ Otro orden sería mejor')+(st.corrected?' · Corregido manualmente':'')+'</div>'+
  '<p><strong>Frase correcta:</strong> '+escapeHTML(ex.sentence)+'</p>'+
  '<p><strong>'+escapeHTML(ex.topic)+':</strong> '+escapeHTML(ex.why)+'</p><button class="btn btn-sm btn-soft" type="button" data-action="audio-order">♫ Escuchar frase</button></div>':'';
 return topbar()+'<section class="study-panel grammar-panel order-panel">'+
  '<div class="study-exit-row"><button class="btn btn-sm btn-plain" data-nav="home">✕ Salir</button></div>'+
  '<div class="study-progress-line"><span>'+(index+1)+' de '+total+' · Ordenar '+escapeHTML(level)+'</span><strong>'+pct+'%</strong></div>'+
  '<div class="progress-track study-track"><div class="progress-fill" style="width:'+pct+'%"></div></div>'+
  '<div class="question-card order-question-card"><div class="q-decor" aria-hidden="true">✳</div>'+
  '<div class="q-kicker">'+escapeHTML(answered?ex.topic:('ORDENAR · '+level))+'</div>'+
  '<h2>Construye la frase</h2><p class="order-translation">'+escapeHTML(translatedSentence(ex.sentence,ex.translation))+'</p>'+
  '<div class="tile-area"><div class="tile-output">'+(selected||'<span class="muted">Pulsa cada palabra en el orden correcto…</span>')+'</div>'+
  '<div class="tile-bank">'+words+'</div></div></div>'+result+
  (answered?'<div class="answer-actions"><button class="btn btn-dark" data-action="order-next">Siguiente oración →</button>'+
   (!st.isCorrect?'<button class="btn btn-soft" data-action="order-correct">✓ Estoy en lo correcto</button>':'')+'</div>':
   '<p class="order-guide muted">Toca una palabra elegida para deshacerla. Cuando coloques todas, se corregirá automáticamente.</p>')+
  '</section>';
}
