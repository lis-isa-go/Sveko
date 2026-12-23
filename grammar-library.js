
/* Grammar reference: independent of the existing grammar exercise engine. */
const GL_ORDER_PATH=['satstyper','v2','questions','uppmaningar','utrop','biff','indirect'];
const GL_ORDER_NEW=[
 ['satstyper','A1','Ordföljd','Satstyper · Tipos de oraciones','Una ja/nej-fråga empieza por el verbo conjugado.','Påstående · Ja/nej-fråga · Frågeordsfråga · Uppmaning · Utrop',
 ['Du läser svenska.','Läser du svenska?','Varför läser du svenska?','Läs texten!','Vad roligt!'],
 ['Estudias sueco.','¿Estudias sueco?','¿Por qué estudias sueco?','¡Lee el texto!','¡Qué divertido!'],
 'Du läser svenska. → Läser du svenska?','_____ svenska? (pregunta de sí o no)',['Läser du','Du läser','Var du läser'],'Síntesis de Ordföljd · Rivstart A1/A2, cap. 1, 3 y 14.'],
 ['uppmaningar','A1','Ordföljd','Uppmaningar · Imperativ','Empieza por el imperativo. Para prohibir algo, coloca inte después del verbo.','Imperativ · inte · objekt · plats · tid',
 ['Öppna dörren!','Öppna inte dörren!','Läs boken hemma i kväll!'],
 ['¡Abre la puerta!','¡No abras la puerta!','¡Lee el libro en casa esta noche!'],
 'Inte öppna dörren! → Öppna inte dörren!','_____ här! (¡No fumes aquí!)',['Rök inte','Röker inte','Inte röker'],'Rivstart A1/A2, cap. 3 · På svenska! 1, Studiebok, pp. 43–44.'],
 ['utrop','A1','Ordföljd','Utrop · Exclamaciones','Vilken + en, vilket + ett y vilka + plural. El adjetivo concuerda con el sustantivo.','Vad / så + adjetivo · vilken / vilket / vilka',
 ['Vad roligt!','Så fint!','Vilken fin dag!','Vilket fint hus!','Vilka fina hus!'],
 ['¡Qué divertido!','¡Qué bonito!','¡Qué día tan bonito!','¡Qué casa tan bonita!','¡Qué casas tan bonitas!'],
 'Vilken fint hus! → Vilket fint hus!','_____ fin bil!',['Vilken','Vilket','Vilka'],'Introducción en A1 · Rivstart A1/A2, cap. 14, Övningsbok p. 179.']
].map(row=>{const [answer,...wrong]=row[10];return [...row.slice(0,10),answer,wrong,row[11]]});
const GL=[...GL_ORDER_NEW,...(window.SVEKO_GRAMMAR_LIBRARY||[])].map(x=>{
 if(x[0]==='indirect')return [x[0],'A2',...x.slice(2,12),'Rivstart A1/A2, cap. 14 · Övningsbok, p. 175 · På svenska! 1, Studiebok, pp. 45–46 · '+x[12],...x.slice(13)];
 if(x[0]==='questions')return [...x.slice(0,4),'En una ja/nej-fråga empieza el verbo. Con frågeord, primero va la palabra interrogativa y después el verbo. Si vem es el sujeto, ya no hace falta otro sujeto.',...x.slice(5)];
 if(x[0]==='biff')return [...x.slice(0,3),'Bisatser · BIFF',...x.slice(4)];
 return x;
}).sort((a,b)=>orderRank(a)-orderRank(b));
function orderRank(x){const i=GL_ORDER_PATH.indexOf(x[0]);return i<0?99:i}
function glOrderLesson(x){
 const key=x[0];
 const cards=rows=>'<div class="gl-audit-cards" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr))">'+rows.map(([title,text,sv,es])=>'<div class="gl-audit-card"><b>'+glE(title)+'</b><p>'+glE(text)+'</p><strong lang="sv">'+glE(sv)+'</strong><small>'+glE(es)+'</small></div>').join('')+'</div>';
 const jump=(id,text)=>glButton(id,'open',text+' ↗');
 const home='<div class="gl-actions">'+jump('satstyper','Satstyper')+'</div>';
 if(key==='satstyper'){
  const kinds=['Påstående','Ja/nej-fråga','Frågeordsfråga','Uppmaning','Utrop'];
  const uses=['Informar','Preguntar sí o no','Pedir información','Dar una instrucción','Expresar emoción'];
  const links=GL_ORDER_PATH.slice(1).map(id=>{
   const row=GL.find(y=>y[0]===id);
   const st=glStatus(id);
   return jump(id,row[1]+' · '+(id==='v2'?'Påstående · V2-regeln':row[3])+(st.star?' ★':'')+(st.archived?' ✓ Me la sé':''));
  });
  return '<h3>¿Qué quieres expresar?</h3>'+glAuditTable([['Tipo','Uso','Ejemplo'],...kinds.map((k,i)=>[k,uses[i],x[6][i]])])+
   ['A1 · Huvudsats','A2 · Bisatser'].map((title,i)=>'<h3>'+title+'</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px">'+links.filter((_,k)=>GL.find(t=>t[0]===GL_ORDER_PATH[k+1])[1]===('A'+(i+1))).join('')+'</div>').join('');
 }
 if(key==='questions')return home+gl150Order(key)+'<div class="gl-tip">'+glVisualError(x[8])+'</div>';
 if(key==='uppmaningar')return home+gl150Order(key)+jump('imperative','Cómo formar el imperativo');
 if(key==='utrop'){
  const forms=['Sin sustantivo','','En','Ett','Plural'];
  const rows=x[6].map((sv,i)=>{
   const [start,adj,noun='—']=sv.split(' ');
   const label=i===1?'':'<th class="gl152-type" '+(i===0?'rowspan="2"':'')+' style="vertical-align:middle;'+(i===2?'border-top:2px solid #90aaa0':'')+'">'+forms[i]+'</th>';
   return '<tr>'+label+'<td class="gl152-v2">'+glE(start)+'</td><td class="gl150-sa">'+glE(adj)+'</td><td class="gl152-object">'+glE(noun)+'</td><td lang="es">'+glE(x[7][i])+'</td></tr>';
  }).join('');
  return home+'<section class="gl-foundations"><h3>Vad · Så · Vilken / vilket / vilka</h3>'+
   '<div class="gl150-wrap"><table class="gl150-table"><thead><tr><th class="gl152-type">Tipo</th><th>Inicio</th><th>Adjektiv</th><th>Substantiv</th><th>Español</th></tr></thead><tbody lang="sv">'+rows+'</tbody></table></div>'+
   '<div class="gl150-note"><ul style="margin:0;padding-left:1.2em;line-height:1.65"><li><b>Vad / Så</b> · En estas exclamaciones breves se usa la forma de <b>ett</b>, normalmente en <b>-t</b>.</li><li><b>Invariables</b> · Algunos adjetivos mantienen su forma, como en <i>Vad kul!</i> (¡Qué divertido!).</li><li><b>Con sustantivo</b> · Cambian las dos palabras que lo acompañan. Fíjate en <b>fin, fint, fina</b>.</li></ul></div>'+
   '<details><summary>¿Cómo alargar la exclamación?</summary><div class="gl-examples"><div><strong lang="sv">Vilket fint hus du har!</strong><small>¡Qué casa tan bonita tienes!</small></div></div></details></section>';
 }
 if(key==='biff')return home+glBiffBasics()+'<h3>Relativa bisatser</h3>'+cards([
  ['Som','Añade información sobre alguien o algo.','Jag har en vän som inte äter kött.','Tengo un amigo que no come carne.'],
  ['Där','Indica el lugar donde ocurre algo.','Här är skolan där jag studerar.','Aquí está la escuela donde estudio.']
 ])+'<div class="gl-actions">'+jump('subj','Subjunktioner')+jump('relative','Relativa pronomen')+'</div>';
 if(key==='indirect'){
  const rows=[
   ['Ja/nej','Kommer du?','Jag undrar','om','du','—','kommer.','—','Me pregunto si vienes.'],
   ['Ja/nej','Kan hon komma?','Vet du','ifall','hon','—','kan','komma?','¿Sabes si puede venir?'],
   ['Frågeord','Var bor du?','Jag undrar','var','du','—','bor.','—','Me pregunto dónde vives.'],
   ['Frågeord','Varför kommer hon inte?','Jag undrar','varför','hon','inte','kommer.','—','Me pregunto por qué no viene.'],
   ['Vem','Vem ringer du?','Jag undrar','vem','du','—','ringer.','—','Me pregunto a quién llamas.'],
   ['Vem','Vem ringer?','Jag undrar','vem','som','—','ringer.','—','Me pregunto quién llama.']
  ];
  const colors=['gl152-type','','','gl152-particle','gl150-s','gl150-sa','gl150-v','gl152-v2',''];
  return home+'<section class="gl-foundations"><h3>Direkt fråga → Indirekt fråga</h3>'+
   '<div class="gl150-wrap" tabindex="0"><table class="gl150-table"><thead><tr>'+['Tipo','Direkt fråga','Inicio','Bisatsinledare','Subjekt','Satsadverbial','V1','V2','Español'].map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead>'+
   rows.map((r,i)=>(i%2?'':'<tbody style="border-top:2px solid #90aaa0">')+'<tr>'+(i%2?'':'<th class="gl152-type" rowspan="2" scope="rowgroup" style="text-align:center;vertical-align:middle">'+r[0]+'</th>')+r.slice(1).map((t,j)=>'<td class="'+colors[j+1]+'" style="'+(j===7?'min-width:130px':j===0?'min-width:98px':'')+'">'+glE(t)+'</td>').join('')+'</tr>'+(i%2?'</tbody>':'')).join('')+'</table></div>'+
   '<ul class="gl150-note" style="padding-left:2em;line-height:1.65;list-style:disc"><li><b>Ja/nej</b> · Usa <b>om</b> o <b>ifall</b> (si).</li><li><b>Frågeord</b> · Conserva la palabra interrogativa y coloca el sujeto antes de V1.</li><li><b>Vem</b> · Si preguntas quién llama, usa <b>vem som</b>. Si preguntas a quién llamas tú, usa <b>vem du</b>.</li><li><b>BIFF</b> · En la bisats, el satsadverbial va antes de V1.</li></ul>'+
   '<details><summary>¿Punto o signo de interrogación?</summary><p><b>Jag undrar</b> var du bor. · Me pregunto dónde vives.</p><p><b>Vet du</b> var hon bor? · ¿Sabes dónde vive?</p></details></section>'+
   '<div class="gl-tip">'+glVisualError(x[8])+'</div>'+jump('biff','Bisatser · BIFF');
 }

}

let glLevel='all',glCategory='all',glQuery='',glOpen='',glRun=null;
function glStore(){db.settings.grammarLibrary ||= {};return db.settings.grammarLibrary}
function glStatus(id){const st=db.settings.grammarLibrary?.[id]||{};const legacy=typeof SP_GRAMMAR_MAP!=='undefined'&&Object.entries(SP_GRAMMAR_MAP).some(([i,target])=>target===id&&db.settings?.spraktips?.[i]);return legacy?{...st,star:true}:st}
const glE=x=>escapeHTML(String(x??''));
function glButton(id,action,label,cls='btn btn-sm btn-soft'){return '<button type="button" class="'+cls+'" data-gl-action="'+action+'" data-gl-id="'+glE(id)+'">'+label+'</button>'}
function glFiltered(){const q=norm(glQuery);return GL.filter(x=>(glLevel==='all'||x[1]===glLevel)&&(glCategory==='all'||x[2]===glCategory)&&( !q||norm(x.slice(2,7).flat().join(' ')).includes(q)))}

function glBiffBasics(){
 const term=(k,t)=>glTermButton(k,t);
 const sa=t=>'<strong style="color:#a63b61">'+t+'</strong>';
 const v=t=>'<strong style="color:#24564e">'+t+'</strong>';
 const intro=t=>'<mark style="background:#c6ff00;color:#24564e;border-radius:3px;padding:0 2px">'+t+'</mark>';
 const hs=t=>'<span class="gl164-hs">'+t+'</span>';
 const bs=t=>'<span class="gl164-bs">'+t+'</span>';
 const row=(...p)=>'<div class="gl164-row">'+p.join('')+'</div>';
 const examples=[['att','que · contenido','Jag vet','att','du','inte','kan','komma.'],['om','si · condición / pregunta','Jag undrar','om','du','alltid','jobbar','här.'],['när','cuando','Jag ringer dig','när','jag','inte','är','upptagen.'],['innan','antes de que','Jag måste ringa','innan','hon','kanske','går','hem.'],['medan','mientras','Jag läser','medan','du','fortfarande','lagar','mat.'],['eftersom / därför att','porque','Jag stannar hemma','eftersom','jag','inte','mår','bra.'],['fast / fastän / trots att','aunque / a pesar de que','Vi går ut','trots att','det','fortfarande','regnar','.'],['så att','para que / de modo que','Tala tydligt','så att','jag','inte','missförstår','dig.']];

 const role=(x,k)=>'<td class="gl165-'+k+'">'+(x==='—'?'<span class="gl165-empty">—</span>':x)+'</td>';
 const matrix=(headers,rows,types)=>'<div class="gl165-scroll"><table class="gl165-matrix"><thead><tr>'+headers.map((h,i)=>'<th class="gl165-'+types[i]+'">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((x,i)=>role(x,types[i])).join('')+'</tr>').join('')+'</tbody></table></div>';
 const hsTable=matrix(['Fundament','V1','Subjekt','Satsadv.','V2','Resto'],[['Jag','kan','—','inte','komma','i dag.'],['Hon','har','—','alltid','jobbat','här.'],['I dag','kan','jag','inte','komma','—']],['fund','verb','sub','adv','v2','rest']);
 const bsTable=matrix(['Bisatsinledare','Subjekt','Satsadv.','V1','V2','Resto'],[['eftersom','jag','inte','kan','komma','i dag'],['att','hon','alltid','har','jobbat','här'],['om','jag','ofta','vill','jobba','hemma']],['intro','sub','adv','verb','v2','rest']);
 const bisHeads=['Bisatsinledare','Subjekt','Satsadv.','V1','V2 / partikel','Resto'],bisTypes=['intro','sub','adv','verb','v2','rest'];
 const mainHeads=['V1','Subjekt','Satsadv.','V2 / partikel','Resto'],mainTypes=['verb','sub','adv','v2','rest'];
 const pairData=[
 [['När','solen','—','skiner','—','—'],['springer','alla','—','—','till stranden.'],['Alla','springer','—','—','—','till stranden'],['när','solen','—','skiner','—','—']],
 [['Eftersom','hon','inte','kan','köra','bil'],['måste','jag','—','hämta','henne.'],['Jag','måste','—','—','hämta','henne'],['eftersom','hon','inte','kan','köra','bil']],
 [['Medan','han','fortfarande','diskar','—','—'],['dammsuger','hon','—','—','—'],['Hon','dammsuger','—','—','—','—'],['medan','han','fortfarande','diskar','—','—']],
 [['Om','vi','inte','missar','—','bussen'],['är','vi','—','—','framme i tid.'],['Vi','är','—','—','—','framme i tid'],['om','vi','inte','missar','—','bussen']]
 ];
 const grouped=(first)=>{const heads=first?[...bisHeads,...mainHeads]:['Fundament',...mainHeads,...bisHeads];const types=first?[...bisTypes,...mainTypes]:['fund',...mainTypes,...bisTypes];const rows=pairData.map(p=>first?[...p[0],...p[1]]:[...p[2],...p[3]]);const group=(label,n,kind)=>'<th colspan="'+n+'" class="gl166-group gl166-'+kind+'">'+label+'</th>';return '<div class="gl165-scroll gl166-scroll"><table class="gl165-matrix gl166-matrix"><thead><tr>'+group(first?'Huvudsats: Fundament + resto de la oración':'Huvudsats',first?11:6,'main')+(!first?group('Bisats · complemento',6,'bis'):'')+'</tr><tr>'+(first?group('Bisats = Fundament (posición 1)',6,'bis')+group('Resto de Huvudsats',5,'main'):group('Orden de Huvudsats',6,'main')+group('Orden interno de Bisats',6,'bis'))+'</tr><tr>'+heads.map((h,i)=>'<th class="gl165-'+types[i]+'">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((x,i)=>role(x,types[i])).join('')+'</tr>').join('')+'</tbody></table></div>';};
 const left=grouped(true),right=grouped(false);
 const legend='<div class="gl164-legend"><span class="gl164-hs">Huvudsats</span><span class="gl164-bs">Bisats</span></div>';
 return '<div class="gl-foundations gl164"><div class="gl-biff-memory"><strong>BIFF</strong><div><b>B</b>isats · <b>I</b>nte · <b>F</b>öre · <b>F</b>inita verbet<small>En una Bisats, el '+term('satsadverbial','satsadverbial')+' va normalmente antes de V1.</small></div></div><div class="gl-found-grid"><div><strong>'+term('huvudsats','Huvudsats')+' · V2</strong><p>Puede constituir una oración independiente. Normalmente contiene al menos un Subjekt y un V1. En las afirmaciones, V1 ocupa la segunda posición.</p><div>'+glButton('v2','open','↗ V2-regeln')+'</div></div><div><strong>'+term('bisats','Bisats')+' · BIFF</strong><p>Depende de otra oración. El sujeto y el satsadverbial suelen preceder a V1.</p><div>'+glButton('subj','open','↗ Bisatsinledare')+'</div></div></div><h3>1. Orden de las palabras</h3><div class="gl165-label gl164-hs"><b>Huvudsats · V2</b><small>V1 → Satsadverbial</small></div>'+hsTable+'<div class="gl165-label gl164-bs"><b>Bisats · BIFF</b><small>Satsadverbial → V1</small></div>'+bsTable+'<small class="gl165-note">Si el sujeto ya está en el Fundament, su casilla queda vacía. Las casillas con — no se pronuncian. V2 y satsadverbial pueden no aparecer.</small><h3>2. ¿Dónde puede ir la Bisats?</h3>'+legend+'<div class="gl165-label gl164-bs"><b>Bisats + Huvudsats</b></div>'+left+'<small class="gl165-note">Si la Bisats va primero, sus 6 columnas juntas ocupan una sola posición de la Huvudsats: el Fundament. Después aparece V1, seguido del sujeto y del resto.</small><div class="gl165-label gl164-hs"><b>Huvudsats + Bisats</b></div>'+right+'<small class="gl165-note">La Huvudsats conserva su propio Fundament y V1. La Bisats final no ocupa el Fundament; mantiene su orden interno.</small><h3>3. För o eftersom</h3>'+row(hs('Han '+v('är')+' '+sa('inte')+' frisk'),intro('för'),hs('han '+v('har')+' '+sa('inte')+' sovit.'))+row(hs('Han '+v('är')+' '+sa('inte')+' frisk'),bs(intro('eftersom')+' han '+sa('inte')+' '+v('har')+' sovit.'))+'<h3>4. ¿Cómo reconozco una Bisats?</h3><div class="gl-found-grid"><div><strong>'+term('konjunktion','Konjunktioner')+'</strong><p>och · men · eller · för · så · utan</p><small>Unen elementos del mismo nivel; si unen dos huvudsatser, cada una conserva su orden.</small>'+glButton('coord','open','↗ Konjunktioner')+'</div><div><strong>'+term('subordinator','Bisatsinledare')+'</strong><p>att · om · när · innan · medan · eftersom · därför att · fast / fastän · trots att · så att</p><small>También interrogativos y relativos.</small>'+glButton('subj','open','↗ Bisatsinledare')+glButton('cause','open','↗ För / eftersom / därför')+'</div></div><div class="gl-audit-table"><table><thead><tr><th>Bisatsinledare</th><th>Función</th><th>Exempel</th></tr></thead><tbody>'+examples.map(([k,f,h,i,s,a,b,c])=>'<tr><th>'+k+'</th><td>'+f+'</td><td>'+h+' '+intro(i)+' '+s+' '+sa(a)+' '+v(b)+(c==='.'?c:' '+c)+'</td></tr>').join('')+'</tbody></table></div><h3>5. Bisats dentro de una Huvudsats</h3>'+row(hs('Boken,'),bs(intro('som')+' jag '+sa('inte')+' '+v('köpte')+','),hs(v('var')+' dyr.'))+'<small>El libro que no compré era caro. BIFF no obliga a añadir inte si no hace falta.</small></div>';
}
function glBiffAfter(){return '<div class="gl-foundations gl-after"><h3>04 · Si la subordinada va al principio</h3><p>La subordinada entera ocupa la primera posición de la principal. Por V2, después viene el verbo conjugado de la principal y luego su sujeto.</p><div class="gl-joined gl-inversion"><span>När jag kommer hem</span><span>lagar</span><span>jag</span><span>mat.</span><small>Cuando llego a casa, cocino.</small></div><div class="gl-role-labels"><small>1 · Bisats completa</small><small>2 · Verbo</small><small>3 · Sujeto</small></div><p>BIFF no exige añadir inte: si no hay adverbio oracional, simplemente sigue el orden normal de la subordinada.</p><div class="gl-actions">'+glButton('v2','open','↗ V2-regeln')+glButton('subj','open','↗ Bisatsinledare')+'</div></div>'}


function glCauseExamples(){
 const tok=(word,role)=>'<span class="gl-context-token gl-role-'+role+'"><b>'+glE(word)+'</b>'+glTermButton(role)+'</span>';
 const plain=t=>'<span class="gl-context-plain">'+glE(t)+'</span>';
 const rows=[
 ['för','Huvudsats: V1 antes de inte.',plain('Jag stannar hemma,')+tok('för','konjunktion')+tok('jag','subjekt')+tok('mår','finit')+tok('inte','satsadverbial')+plain('bra.'),'Me quedo en casa porque no me encuentro bien.'],
 ['därför att / eftersom','Bisats: inte antes de V1.',plain('Jag stannar hemma')+'<span class="gl-alt-connectors">'+tok('eftersom','subordinator')+tok('därför att','subordinator')+'</span>'+tok('jag','subjekt')+tok('inte','satsadverbial')+tok('mår','finit')+plain('bra.'),'Me quedo en casa porque no me encuentro bien.'],
 ['därför','Huvudsats: después de därför, V1 antes del sujeto.',plain('Jag mår inte bra.')+tok('Därför','adverb')+tok('stannar','finit')+tok('jag','subjekt')+plain('hemma.'),'No me encuentro bien. Por eso me quedo en casa.']
 ];
 return '<h3>Compara las frases</h3><div class="gl-context-examples">'+rows.map(([title,rule,sv,es])=>'<section class="gl-context-example"><strong>'+glE(title)+'</strong><div class="gl-context-sentence" lang="sv">'+sv+'</div><small>'+glE(es)+'</small><p>'+glE(rule)+'</p></section>').join('')+'</div>';
}

function glCauseIntro(){return '<section class="gl-cause-intro"><h3>¿Motivo o consecuencia?</h3><div class="gl-cause-map"><div class="gl-cause-line"><div class="gl-cause-words"><b>för</b><small>porque</small></div><span class="gl-cause-arrow">→</span><div><b>Une dos huvudsatser</b><small>Conjunción coordinante · causa</small></div></div><div class="gl-cause-line"><div class="gl-cause-words gl-braced"><b>därför att</b><b>eftersom</b><small>porque / puesto que</small></div><span class="gl-cause-arrow">→</span><div><b>Introducen una bisats</b><small>Subordinantes · causa</small></div></div><div class="gl-cause-line"><div class="gl-cause-words"><b>därför</b><small>por eso</small></div><span class="gl-cause-arrow">→</span><div><b>Introduce el resultado</b><small>Adverbio de consecuencia</small></div></div></div></section>'}
function glKanFarIntro(){
 const pic=(permit)=>'<svg viewBox="0 0 160 76" width="160" height="76" role="img" aria-label="'+(permit?'Señal de baño permitido':'Persona nadando')+'" style="display:block;margin:4px auto;max-width:100%"><g fill="none" stroke="#397568" stroke-width="2.5" stroke-linecap="round"><path d="M12 57q10-8 20 0t20 0t20 0t20 0t20 0t20 0M12 67q10-8 20 0t20 0t20 0t20 0t20 0t20 0"/><circle cx="87" cy="33" r="7" fill="#397568" stroke="none"/><path d="M48 51l24-13 18 12 20-5M72 38l-15-13-19 8" stroke-width="5"/></g>'+(permit?'<circle cx="128" cy="19" r="15" fill="#e1eee5" stroke="#397568" stroke-width="2"/><path d="M120 19l5 5 10-11" fill="none" stroke="#397568" stroke-width="3"/>':'<path d="M18 18l7 7 12-15" fill="none" stroke="#397568" stroke-width="3" stroke-linecap="round"/>')+'</svg>';
 const card=(permit)=>{const verb=permit?'får':'kan',bg=permit?'#eeeaf6':'#eaf2eb',color=permit?'#69558d':'#24564e';return '<div style="background:'+bg+';color:#23483d;border-radius:12px;padding:12px"><div style="text-align:center"><strong style="font-size:23px;color:'+color+'">'+verb+'</strong><small style="display:block">'+(permit?'Permiso':'Capacidad / posibilidad')+'</small>'+pic(permit)+'<b>'+(permit?'¿Me dejan hacerlo?':'¿Sé hacerlo o puedo hacerlo?')+'</b></div><div style="margin-top:12px;border-top:1px solid #cbd9d0;padding-top:8px"><b>Jag <mark style="background:#d2e7d8;color:#24564e">'+verb+'</mark> simma här.</b><small style="display:block">'+(permit?'Tengo permiso para nadar aquí.':'Puedo nadar aquí.')+'</small></div><div style="margin-top:8px"><b>Jag '+verb+' <mark style="background:#f4dce0;color:#8b4652">inte</mark> simma här.</b><small style="display:block">'+(permit?'Está prohibido que nade aquí.':'No puedo nadar aquí.')+'</small></div></div>'};
 return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px">'+card(false)+card(true)+'</div><div class="gl-rule" style="margin:10px 0"><small>MISMA ACCIÓN · DISTINTA PREGUNTA</small><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:8px;margin-top:8px"><div><b>Kan du spela trumpet?</b><small style="display:block">¿Sabes tocar la trompeta?</small></div><div><b>Får du spela trumpet här?</b><small style="display:block">¿Tienes permiso para tocarla aquí?</small></div></div><small style="display:block;margin-top:8px">Kan también sirve para pedir algo cortésmente. Får puede significar recibir: Jag får ett brev (recibo una carta).</small></div><div class="gl-place-table"><table><thead><tr><th>Infinitiv</th><th>Presens</th><th>Preteritum</th><th>Supinum</th></tr></thead><tbody><tr><td>kunna</td><td>kan</td><td>kunde</td><td>kunnat</td></tr><tr><td>få</td><td>får</td><td>fick</td><td>fått</td></tr></tbody></table></div><p class="gl-cause-caption">Como auxiliares, kan y får van seguidos de infinitivo sin att. En una principal, inte normalmente va después del auxiliar y del sujeto; en una subordinada, antes del auxiliar.</p>'}
function glPlaceIntro(){
 const rows=[['Var?','¿Dónde?','Ubicación','¿En qué lugar está o sucede algo?','vara · bo · sitta · ligga','stay'],['Vart?','¿Adónde?','Destino','¿Hacia qué lugar se dirige?','gå · åka · komma','to'],['Varifrån?','¿De dónde?','Origen','¿Desde qué lugar viene?','komma från · resa från','from']];
 const diagram=k=>'<svg viewBox="0 0 120 40" width="100%" height="40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="45" y="5" width="30" height="30" rx="8" opacity=".55"/>'+(k==='stay'?'<circle cx="60" cy="20" r="4" fill="currentColor"/>':k==='to'?'<circle cx="14" cy="20" r="3" fill="currentColor"/><path d="M22 20 H60 M54 14 L60 20 L54 26"/>':'<circle cx="60" cy="20" r="3" fill="currentColor"/><path d="M68 20 H106 M100 14 L106 20 L100 26"/>')+'</svg>';
 return '<section class="gl-foundations gl-place-intro"><h3>¿Dónde está, hacia dónde va o de dónde viene?</h3><div class="gl-place-cards">'+rows.map(([q,es,label,rule,verbs,k])=>'<div class="gl-place-card gl-place-'+k+'"><strong>'+q+'</strong><small>'+es+'</small>'+diagram(k)+'<b>'+label+'</b><p>'+rule+'</p><small>'+verbs+'</small></div>').join('')+'</div><p class="gl-cause-caption">Lo importante es si la frase expresa ubicación, destino u origen. También puede haber movimiento dentro de un lugar.</p></section>';
}
function glModalIntro(){
 const rows=[
 ['kan','Poder / saber','Jag','simma','Sé nadar.'],
 ['ska','Plan / intención','Vi','resa','Vamos a viajar.'],
 ['vill','Querer','Jag','lära mig svenska','Quiero aprender sueco.'],
 ['måste','Tener que','Du','vila','Tienes que descansar.'],
 ['behöver','Necesitar','Jag','vila','Necesito descansar.'],
 ['får','Tener permiso','Du','gå','Puedes irte.'],
 ['bör','Consejo más firme','Du','vila','Te conviene descansar.'],
 ['borde','Consejo más suave','Du','vila','Deberías descansar.'],
 ['brukar','Soler · hábito','Jag','läsa','Suelo leer.'],
 ['orkar','Tener energía para','Jag','springa','Tengo fuerzas para correr.'],
 ['hinner','Tener tiempo para','Vi','äta före bion','Nos da tiempo a comer antes del cine.']
 ];
 const chip=(t,c,b)=>'<span style="display:inline-block;background:'+b+';color:'+c+';padding:3px 6px;border-radius:5px;font-weight:700">'+glE(t)+'</span>';
 const v1=t=>chip(t,'#24564e','#dcebe1'),v2=t=>chip(t,'#545b91','#eae5f5'),neg=chip('inte','#27558a','#e1edfc');
 const phrase=(subject,modal,action,negative=false)=>{
  const [verb,...rest]=action.split(' ');
  return '<span lang="sv">'+glE(subject)+' '+v1(modal)+' '+(negative?neg+' ':'')+v2(verb)+(rest.length?' '+glE(rest.join(' ')):'')+'.</span>';
 };
 const panel=(label,sv,es,bg)=>'<div style="background:'+bg+';padding:12px;border-radius:12px"><small style="display:block;margin-bottom:6px">'+label+'</small>'+sv+'<small style="display:block;margin-top:5px">'+es+'</small></div>';
 const grid='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:8px">';
 return '<section class="gl-foundations"><h3>V1 (hjälpverb) + V2 (infinitiv)</h3><div class="gl150-note">'+v1('V1 · kan')+' + '+v2('V2 · simma')+'<div style="margin-top:7px">V1 se conjuga. Con estos hjälpverb, V2 va en infinitivo <b>sin att</b>.</div></div>'+
 '<h3>Hjälpverb habituales</h3><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse"><thead><tr style="text-align:left"><th style="padding:8px">V1 · Hjälpverb</th><th style="padding:8px">Significado</th><th style="padding:8px">Exempel · V1 + V2</th></tr></thead><tbody>'+
 rows.map(([v,meaning,subject,action,es])=>'<tr style="border-bottom:1px solid var(--line,#dce5df)"><td style="padding:8px;font-weight:700">'+glE(v)+'</td><td style="padding:8px">'+glE(meaning)+'</td><td style="padding:8px">'+phrase(subject,v,action)+'<small style="display:block;margin-top:3px">'+glE(es)+'</small></td></tr>').join('')+
 '</tbody></table></div><details style="margin:12px 0"><summary style="cursor:pointer"><b>Bör o borde</b></summary>Borde es el preteritum de böra. También se usa para suavizar un consejo en el presente.</details>'+
 '<h3>Huvudsats · ¿Dónde va inte?</h3><div class="gl150-note">'+phrase('Jag','kan','simma',true)+'<small style="display:block">No sé nadar.</small><div style="margin-top:6px">Cuando el sujeto va primero, el <b>satsadverbial</b> va entre V1 y V2.</div></div>'+
 '<h3>¿Tengo que irme?</h3>'+grid+
 panel('Obligación',phrase('Du','måste','gå'),'Tienes que irte.','#fdf2d9')+
 panel('Sin obligación',phrase('Du','behöver','gå',true),'No hace falta que te vayas.','#e6f3eb')+
 panel('Prohibición',phrase('Du','får','gå',true),'No tienes permiso para irte.','#fbe9eb')+
 '</div><h3>Solo cambia V1</h3><div class="gl153-pair"><div><small>Presens</small>'+phrase('Jag','kan','simma')+'<small>Sé nadar.</small></div><div><small>Preteritum</small>'+phrase('Jag','kunde','simma')+'<small>Sabía nadar.</small></div></div><small>Para formar el perfecto, har y hade llevan supinum (har läst, hade läst).</small></section>';
}
function glModalPractice(){
 return [
 ['Du _____ gå.','måste','får','behöver inte','Tienes que irte.','Måste expresa obligación.'],
 ['Du _____ gå. (sin obligación)','behöver inte','får inte','måste','No hace falta que te vayas.','Behöver inte indica que puedes elegir.'],
 ['Du _____ gå. (prohibición)','får inte','behöver inte','får','No tienes permiso para irte.','Får inte expresa prohibición.'],
 ['Du _____ gå nu.','får','måste','brukar','Tienes permiso para irte ahora.','Får indica permiso.'],
 ['Vi _____ äta före bion.','hinner','orkar','brukar','Nos da tiempo a comer antes del cine.','Hinner indica que hay tiempo suficiente.'],
 ['Jag _____ inte springa.','orkar','hinner','brukar','No tengo fuerzas para correr.','Orkar se refiere a la energía disponible.'],
 ['Jag _____ vila.','behöver','brukar','hinner','Necesito descansar.','Behöver expresa necesidad.'],
 ['Du _____ vila. (consejo suave)','borde','måste','brukar','Deberías descansar.','Borde suaviza la recomendación.'],
 ['Du _____ vila. (consejo)','bör','får','brukar','Te conviene descansar.','Bör expresa una recomendación.'],
 ['Jag _____ läsa på kvällen.','brukar','vill','kan','Suelo leer por la noche.','Brukar expresa un hábito.'],
 ['Jag _____ simma.','kan inte','inte kan','kan att','No sé nadar.','En esta huvudsats, inte va entre kan y simma.'],
 ['Jag kunde _____ som barn.','simma','simmade','att simma','Sabía nadar de pequeña.','Kunde marca el pasado. Simma sigue en infinitivo.']
 ].map(([prompt,answer,a,b,hint,why])=>({key:'modal',prompt,answer,wrong:[a,b],hint,why}));
}
function glImperativeIntro(){
 const groups=[['-ar','Quita solo -r',[['prata','r','Habla'],['jobba','r','Trabaja'],['lyssna','r','Escucha']]],['-er','Quita -er',[['läs','er','Lee'],['ring','er','Llama'],['stäng','er','Cierra']]],['-r tras vocal','Quita -r',[['gå','r','Ve'],['bo','r','Vive'],['tro','r','Cree']]]];
 const hi=t=>'<mark style="background:#dcebe1;color:#24564e;border-radius:4px;padding:2px 4px">'+glE(t)+'</mark>';
 return '<section class="gl-foundations"><h3>Presens → Imperativ</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px">'+groups.map(([ending,rule,examples])=>'<div class="gl153-note"><b style="font-size:18px">'+glE(ending)+'</b><small>'+glE(rule)+'</small>'+examples.map(([stem,suffix,es])=>'<div style="margin-top:8px"><span>'+glE(stem)+'<del style="color:#a05258">'+glE(suffix)+'</del></span> → '+hi(stem+'!')+'<small>'+glE(es)+'</small></div>').join('')+'</div>').join('')+'</div><small>Son patrones habituales, no una regla universal. Algunos verbos cambian de raíz o tienen formas especiales: kommer → kom!, sitter → sitt!, är → var!, har → ha!, gör → gör!.</small><h3>Cómo dar una instrucción</h3><div class="gl153-pair"><div><b>Imperativ sin sujeto expreso</b><div>'+hi('Ring')+' mig i kväll!</div><small>¡Llámame esta noche!</small><div style="margin-top:6px">'+hi('Kom')+' hit!</div><small>¡Ven aquí!</small></div><div><b>Imperativ + inte</b><div>'+hi('Gå')+' <b>inte</b> dit!</div><small>¡No vayas allí!</small></div></div></section>';
}
const glRoom231=[
 ['under','debajo de','Bollen ligger under bordet.','La pelota está debajo de la mesa.','över','på'],
 ['över','por encima de','Lampan hänger över bordet.','La lámpara cuelga sobre la mesa.','under','bakom'],
 ['framför','delante de','Bollen ligger framför lådan.','La pelota está delante de la caja.','bakom','i'],
 ['bakom','detrás de','Jag ser en boll bakom lådan.','Veo una pelota detrás de la caja.','framför','på'],
 ['bredvid','al lado de','Det ligger en boll bredvid lådan.','Hay una pelota al lado de la caja.','under','i'],
 ['mellan','entre','Bollen ligger mellan lådorna.','La pelota está entre las cajas.','bakom','över'],
 ['mittemot','enfrente de','Husen ligger mittemot varandra.','Las casas están una enfrente de la otra.','bredvid','bakom'],
 ['vid','junto a','Stolen står vid fönstret.','La silla está junto a la ventana.','under','bakom']
];
function glRoomSketches(){
 const ball=(x,y)=>'<g transform="translate('+x+' '+y+')"><circle r="11" fill="#dc7054"/><path d="M-9 5Q-4 -5 8 -7" stroke="#ffe0a6" stroke-width="3" fill="none"/></g>';
 const box=x=>'<g transform="translate('+x+' 27)"><rect width="34" height="27" rx="3" fill="#7eab9d"/><path fill="#528778" d="M0 0l6 -6h28v6Z"/><path stroke="#e5f3e7" stroke-width="3" d="M12 7h10"/></g>';
 const desk='<path d="M34 40v23m52 -23v23" stroke="#855832" stroke-width="5"/><rect x="26" y="34" width="68" height="7" rx="3" fill="#cc995e"/>';
 const house='<rect x="43" y="1" width="34" height="21" rx="2" fill="#e1ae6a"/><path d="M40 11h40L74 0H46Z" fill="#497f73"/><rect x="56" y="13" width="8" height="9" fill="#855832"/>';
 const images=[desk+ball(60,52),desk+'<path stroke="#475869" d="M60 0v12"/><circle cx="60" cy="21" r="5" fill="#ffc34c"/><path d="M47 20Q60 -4 73 20Z" fill="#dc7054"/>',
 box(43)+ball(60,51),ball(60,20)+box(43),box(29)+ball(84,43),box(9)+box(77)+ball(60,43),
 house+'<g transform="translate(120 68) rotate(180)">'+house+'</g><path stroke="#bcc6cc" stroke-width="14" d="M7 34H113"/><path stroke="white" stroke-dasharray="7 5" d="M7 34H113"/>',
 '<rect x="57" y="6" width="41" height="39" fill="#c1e0f3" stroke="#54817b" stroke-width="3"/><path d="M77 6v39M57 25h41" stroke="white" stroke-width="3"/><path d="M28 25v36M28 45h23v16" stroke="#b57745" stroke-width="5" fill="none"/><rect x="25" y="22" width="24" height="15" rx="4" fill="#dc7054"/>'];
 return '<h3>Rumsprepositioner</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:9px">'+glRoom231.map(([word,es,sv],i)=>
 '<div style="border:1px solid #dfe7df;border-radius:13px;text-align:center;overflow:hidden;font-size:14px"><div style="padding:10px 4px;background:'+['#eaf3ed','#eaf3ed','#f0edfc','#f0edfc','#fdf1da','#fdf1da','#e7effb','#e7effb'][i]+'"><svg viewBox="0 0 120 68" width="116" height="66" style="display:block;margin:0 auto 5px" aria-hidden="true">'+images[i]+'</svg><strong lang="sv" style="font-size:17px">'+word+'</strong><small style="display:block">'+es+'</small></div><div lang="sv" style="padding:10px">'+sv.replace(' '+word+' ',' <b>'+word+'</b> ')+'</div></div>').join('')+'</div>';
}
function glSpatialPractice(){
 return [...glRoom231,
 ['på','en una isla','Vi bor på Gotland.','Vivimos en Gotland.','hos','till'],
 ['i','en una ciudad','Hon bor i Stockholm.','Vive en Estocolmo.','hos','till'],
 ['hos','en casa de alguien','Vi är hos Anna.','Estamos en casa de Anna.','till','från'],
 ['på','en una plaza','Vi ses på Stortorget.','Nos vemos en Stortorget.','hos','från'],
 ['från','origen','Jag kommer från biblioteket.','Vengo de la biblioteca.','till','hos'],
 ['till','destino','Jag går till skolan.','Voy a la escuela.','från','hos']
 ].map(([answer,meaning,sv,hint,a,b])=>({key:'preploc',prompt:sv.replace(' '+answer+' ',' _____ '),answer,wrong:[a,b],hint,why:answer+' · '+meaning}));
}
function glSpatialPrepositions(){
 const hi=(t,c='#dcebe1')=>'<span style="background:'+c+';color:#24564e;border-radius:4px;padding:1px 4px;font-weight:700">'+glE(t)+'</span>';
 const line=(q,es,forms,bg)=>'<div style="background:'+bg+';border-radius:8px;padding:9px 12px"><b>'+q+'</b><small style="display:block">'+es+'</small><div style="margin-top:5px;font-weight:700">'+forms+'</div></div>';
 const rows=[['i','Interior · ciudades, regiones y países','i väskan · i Stockholm · i Dalarna · i Spanien'],['i','Lugares de culto','i kyrkan · i moskén'],['på','Superficies · islas, calles y plazas','på bordet · på Gotland · på Kyrkgatan · på Stortorget'],['på','Trabajo, estudios y actividades','på jobbet · på universitetet · på bio'],['hos','En casa de alguien o en una consulta','hos Anna · hos tandläkaren'],['till','Destino','till skolan'],['från','Origen','från Sverige']];
 const grid231='<div class="gl150-wrap"><table class="gl150-table"><thead><tr><th>Preposition</th><th>Cuándo usarla</th><th>Exempel</th></tr></thead><tbody>'+rows.map(([prep,use,sv],i)=>'<tr>'+(rows[i-1]?.[0]===prep?'':'<th scope="rowgroup" style="vertical-align:middle" rowspan="'+(rows[i+1]?.[0]===prep?2:1)+'">'+prep+'</th>')+'<td>'+use+'</td><td lang="sv">'+sv+'</td></tr>').join('')+'</tbody></table></div>';
 const pairs=[['Jag är','på','biblioteket.','Estoy en la biblioteca.'],['Jag går','till','biblioteket.','Voy a la biblioteca.'],['Jag kommer','från','biblioteket.','Vengo de la biblioteca.'],['Jag är','hos','läkaren.','Estoy en la consulta del médico.'],['Jag går','till','läkaren.','Voy al médico.'],['Jag kommer','från','läkaren.','Vengo del médico.']];
 return '<section class="gl-foundations gl153"><h3>Primero identifica la pregunta</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px">'+line('Var?','¿Dónde? · ubicación','i / på / hos','#eaf2eb')+line('Vart?','¿Adónde? · destino','till','#edf0f7')+line('Varifrån?','¿De dónde? · origen','från','#f3eaf3')+'</div><h3>Usos frecuentes</h3>'+grid231+'<h3>El mismo lugar, tres relaciones</h3><svg viewBox="0 0 340 66" width="100%" role="img" aria-label="Destino hacia el lugar, ubicación dentro del lugar y origen desde el lugar" style="display:block;max-width:440px;margin:6px auto"><rect x="132" y="12" width="76" height="42" rx="8" fill="#dcebe1"/><path d="M22 33H124l-8 -5m8 5l-8 5" stroke="#546b9b" fill="none" stroke-width="2"/><path d="M216 33H318l-8 -5m8 5l-8 5" stroke="#94558e" fill="none" stroke-width="2"/><g text-anchor="middle" font-size="12" font-weight="700"><text x="74" y="21" fill="#546b9b">till</text><text x="170" y="37" fill="#24564e">Var?</text><text x="266" y="21" fill="#94558e">från</text></g></svg><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:8px">'+pairs.map(([a,p,b,es])=>'<div class="gl153-note" style="margin:0"><b>'+glE(a)+' '+hi(p,p==='till'?'#e1e6f4':p==='från'?'#eddfef':'#dcebe1')+' '+glE(b)+'</b><small>'+glE(es)+'</small></div>').join('')+'</div><div class="gl153-note"><b>¿Y si quiero destacar el interior?</b><small>Inne <b>i</b> biblioteket · Dentro de la biblioteca.</small></div>'+glRoomSketches()+'<div class="gl-actions">'+glButton('place','open','↗ Rumsadverb')+'</div></section>';
}
function glFoundation(x){const d=x[13];if(!d)return '';return '<section class="gl-foundations gl-basic"><h3>'+glE(d[0])+'</h3><p>'+glE(d[1])+'</p><div class="gl-basic-example" lang="sv">'+glE(d[2])+'</div><p class="gl-basic-note"><b>Recuerda:</b> '+glE(d[3])+'</p></section>'}
const GL_VISUAL_FEEDBACK={"v2":[["I morgon","Tid · posición 1"],["går","V1 · posición 2"],["jag","Subjekt"],["till jobbet","Plats"],"Mañana voy al trabajo.","Omvänd ordföljd: el tiempo ocupa la primera posición; V1 va antes del sujeto.","jag går: repetiría el sujeto y rompería V2. | gå: es infinitivo, no V1."],"inte":[["Jag","Subjekt"],["kan","V1"],["inte","Satsadverbial"],["komma","V2"],["i dag","Tid"],"Hoy no puedo venir.","En la huvudsats, inte va después del V1.","ingen / inget niegan sustantivos, no el verbo."],"questions":[["Var","Frågeord"],["bor","V1"],["du","Subjekt"],"¿Dónde vives?","Frågeord → V1 → sujeto.","du bor: orden de bisats. | bo: infinitivo."],"biff":[["eftersom","Bisatsinledare"],["jag","Subjekt"],["inte","Satsadverbial"],["är","V1"],["frisk","Annat"],"Me quedo porque no estoy bien.","BIFF: en una bisats, inte va antes de V1.","ingen / inget niegan sustantivos."],"indirect":[["var","Frågeord"],["hon","Subjekt"],["bor","V1"],"¿Sabes dónde vive ella?","Pregunta indirecta: orden de bisats, sujeto antes de V1.","bor hon: orden de pregunta directa. | hon bo: falta el verbo conjugado."],"adjdef":[["Den","Artículo definido"],["nya","Adjetivo · -a"],["boken","Sustantivo definido"],"El libro nuevo.","Dubbel bestämdhet: den/det/de + adjetivo en forma definida + sustantivo definido.","ny: forma indefinida en-ord. | nytt: forma indefinida ett-ord."],"adj":[["Ett","Ett-ord"],["rött","Adjetivo · -tt"],["äpple","Sustantivo"],"Una manzana roja.","Kongruens: röd → rött con ett-ord.","röd: en-ord. | röda: plural o forma definida."],"demonstrative":[["Det","Ett-ord"],["här","Cercanía"],["äpplet","Forma definida"],["är gott","Predicado"],"Esta manzana está rica.","Det här + sustantivo definido de género ett.","Den: en-ord. | De: plural."],"noun":[["ett","Artículo"],["hus","Ett-ord"],"Una casa.","Hus pertenece al género ett.","en: género incorrecto. | den: artículo definido."],"nounforms":[["Två","Plural"],["bilar","Obestämd plural"],["står ute","Predicado"],"Dos coches están fuera.","en bil → bilar, plural indefinido después de två.","bilen: singular definido. | bilarna: plural definido."],"definite":[["min","Posesivo"],["bok","Forma indefinida"],"Es mi libro.","Después de un posesivo, el sustantivo va en forma indefinida.","boken / böckerna: formas definidas."],"bare":[["arbetar som","Profesión"],["läkare","Sin artículo"],"Ella trabaja como médica.","La profesión después de arbeta som suele ir sin artículo.","läkaren / läkarna: formas definidas."],"gen":[["Eriks","Genitivo"],["bil","Forma indefinida"],"Es el coche de Erik.","Después del genitivo en -s, el sustantivo va en forma indefinida.","bilen / bilarna: formas definidas."],"present":[["Vi","Subjekt"],["läser","Presens"],["varje dag","Frecuencia"],"Estudiamos sueco cada día.","Varje dag indica aquí una acción habitual en presente.","läsa: infinitivo. | läste: pasado."],"groups":[["I går","Pasado"],["köpte","Preteritum"],["jag en bok","Resto"],"Ayer compré un libro.","köper → köpte (grupo 2b).","köpade: conjugación incorrecta. | köpt: supino."],"past":[["I går","Tiempo pasado acabado"],["åt","Preteritum"],["vi hemma","Resto"],"Ayer comimos en casa.","I går sitúa el hecho en un pasado acabado.","ätit: supino, necesita auxiliar. | äter: presente."],"future":[["Nästa vecka","Tid"],["ska","V1"],["vi","Subjekt"],["resa","V2 · infinitivo"],"La semana que viene viajaremos.","ska + infinitivo sin att.","reser: presente. | rest: supino."],"modal":[["Hon","Subjekt"],["vill","V1"],["läsa","V2 · infinitivo"],["svenska","Objekt"],"Ella quiere estudiar sueco.","vill + infinitivo sin att.","läser: presente. | att läsa: att sobra tras vill."],"att":[["Jag går dit","Huvudsats"],["för att","Finalidad"],["studera","Infinitivo"],"Voy allí para estudiar.","för att + infinitivo expresa finalidad.","studerar: presente. | studerade: pasado."],"imperative":[["Stäng","Imperativ"],["dörren","Objekt"],"¡Cierra la puerta!","stänga → stäng!","Stänger: presente. | Stängde: pasado."],"reciprocal":[["Vi","Subjekt plural"],["ses","Verbo recíproco"],["i morgon","Tid"],"Nos vemos mañana.","ses expresa verse mutuamente.","ser: ver. | såg: pasado de ser."],"passive":[["Breven","Objeto de la acción"],["skickas","Pasiva · -s"],["i morgon","Tid"],"Las cartas se envían mañana.","skickar → skickas, pasiva en -s.","skickar: voz activa. | skickat: supino."],"conditional":[["Om jag hade tid","Condición"],["skulle","V1"],["jag","Subjekt"],["resa","V2 · infinitivo"],"Si tuviera tiempo, viajaría.","skulle + infinitivo expresa el resultado hipotético.","reser: presente. | reste: pasado."],"particles":[["stiger","Verbo"],["upp","Partícula"],"Me levanto a las seis.","stiger upp = levantarse.","inne / hemma: indican lugar y no forman este verbo."],"transitive":[["Nycklarna","Subjekt"],["ligger","Estado"],["på bordet","Lugar"],"Las llaves están sobre la mesa.","ligger indica posición; lägger indica colocar algo.","lägger: acción transitiva. | lagt: supino de lägger."],"comparison":[["bra","Positiv"],["bättre","Komparativ"],["bäst","Superlativ"],"Este es mejor que el otro.","än introduce la comparación: bättre än.","bäst: superlativo. | bra: positivo."],"adverbadj":[["Han","Subjekt"],["talar","Verbo"],["tydligt","Adverbio"],"Él habla claramente.","El adverbio describe cómo se realiza la acción.","tydlig / tydliga: formas adjetivales."],"personal":[["Jag","Subjekt"],["väntar på","Verbo + preposición"],["dem","Objekt"],"Los espero.","de (sujeto) → dem (objeto).","de: sujeto. | deras: posesivo."],"poss":[["Mina","Posesivo plural"],["skor","Plural"],["är blå","Predicado"],"Mis zapatos son azules.","min (en) / mitt (ett) / mina (plural).","Min y Mitt son singulares."],"reflexive":[["Hon","Subjekt"],["läser","V1"],["sin","Posesivo reflexivo"],["bok","En-ord"],"Ella lee su propio libro.","sin remite al sujeto y concuerda con bok (en-ord).","sitt: ett-ord. | hennes: de otra mujer, en este contexto."],"indef":[["Jag har","Verbo"],["inga","Negación plural"],["pengar","Plural"],"No tengo dinero.","ingen (en) / inget (ett) / inga (plural).","ingen / inget son singulares."],"relative":[["en bok","Antecedente"],["som","Relativo"],["handlar om Sverige","Bisats"],"Es un libro que trata sobre Suecia.","som introduce la oración relativa.","att: contenido. | om: no funciona como relativo aquí."],"both":[["Båda","Ambos"],["två","Dos"],"Los dos estudian sueco.","båda två se refiere a dos personas o cosas.","både se usa en både … och. | bara = solo."],"place":[["hem","Vart? · destino"],["hemma","Var? · lugar"],["hemifrån","Varifrån? · origen"],"Estamos en casa ahora.","är expresa ubicación: hemma.","hem indica movimiento hacia casa; hemifrån, procedencia."],"time":[["i går","Ayer"],["i morgon","Mañana"],["i kväll","Esta noche"],"Estuve allí ayer.","i går corresponde al pasado indicado por var.","i morgon / i kväll no significan ayer."],"frequency":[["varje dag","Cada día"],["varannan dag","Cada dos días"],["var tredje dag","Cada tres días"],"Entreno cada dos días.","varannan indica alternancia: un día sí y otro no.","varje = cada; var tredje = cada tres."],"before":[["före lunch","Antes del almuerzo"],["förr","Antiguamente"],["förra","Anterior"],"Nos vemos antes del almuerzo.","före + sustantivo indica anterioridad.","förr se refiere a una época pasada; förra acompaña un período anterior."],"preploc":[["från","Origen"],["hos","Ubicación con alguien"],["till","Destino"],"Voy al médico.","går + destino → till läkaren.","från = desde; hos = en la consulta o con alguien."],"coord":[["Inte kaffe","Negación"],["utan","Corrección"],["te","Alternativa"],"No café, sino té.","inte … utan corrige la alternativa negada.","för = porque; så = así que."],"cause":[["Därför","Posición 1"],["stannar","V1 · posición 2"],["jag","Subjekt"],["hemma","Plats"],"Estoy enfermo. Por eso me quedo en casa.","Därför ocupa la primera posición de una huvudsats: V2.","jag stannar rompe V2; stanna es infinitivo."],"subj":[["Jag ringer dig","Huvudsats"],["när","Bisatsinledare"],["jag kommer hem","Bisats"],"Te llamo cuando llegue a casa.","när introduce una bisats temporal.","och = y; så = así que, no indican cuándo aquí."],"numbers":[["09:00","nio"],["09:30","halv tio"],["10:00","tio"],"Las nueve y media.","halv + la hora siguiente.","halv nio = 08:30; halv elva = 10:30."],"opinions":[["Jag","Subjekt"],["tror","Suposición"],["att tåget är försenat","Contenido"],"Creo que el tren lleva retraso.","tror att expresa una creencia o suposición.","tycker om = gustar; tänker på = pensar en."],"take":[["Ta","Imperativ"],["med dig","Llevar contigo"],["nycklarna","Objekt"],"¡Llévate las llaves!","ta med sig indica llevar algo consigo.","Har / Hade no son el imperativo de ta."],"short":[["Äter du fisk?","Pregunta"],["Ja, det gör jag.","Respuesta corta"],"¿Comes pescado? Sí.","det gör jag sustituye un verbo léxico en la respuesta corta.","äter: no es la fórmula det gör; är: no corresponde al verbo de la pregunta."],"similar":[["en","Artículo"],["skillnad","Sustantivo"],["mellan orden","Complemento"],"Hay una diferencia entre las palabras.","skillnad es un sustantivo contable.","olika / annorlunda describen diferencias, no son el sustantivo requerido."],"goodat":[["bra","Adjetivo"],["på","Preposición"],["att läsa","Actividad"],"Se me da bien leer.","bra på att + infinitivo.","i / till no forman esta expresión."],"kan-far":[["Man","Subjekt"],["får","Permiso"],["inte","Negación"],["parkera här","Infinitivo"],"No se permite aparcar aquí.","får inte expresa prohibición.","kan inte indica imposibilidad; vill inte, falta de voluntad."],"reflexverbs":[["Vi","Subjekt"],["lägger","V1"],["oss","Reflexivo"],["tidigt","Tid"],"Nos acostamos temprano.","Con el sujeto vi, el pronombre reflexivo es oss.",""],"lagom":[["för stor","Demasiado grande"],["lagom stor","Tamaño adecuado"],["mycket stor","Muy grande"],"La chaqueta tiene el tamaño justo.","lagom expresa la medida adecuada.","för y mycket no expresan que queda perfecta."]};
function glVisualQuestionFeedback(x){const d=GL_VISUAL_FEEDBACK[x[0]];if(!d)return '';const parts=d.slice(0,-3),[translation,rule,errors]=d.slice(-3);const palette={'V1':'#dcebe1','V2':'#eee5f2','Subjekt':'#e5eaf5','Satsadverbial':'#f5e1e9'};return '<div style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0">'+parts.map(([word,role])=>'<div style="background:'+((x[0]==='reflexverbs'&&['Vi','oss'].includes(word)?'#c5e7d2':palette[role.split(' ·')[0]])||'#e4ebe5')+';color:#23483d;border-radius:8px;padding:8px 11px;text-align:center;min-width:55px"><div style="font-size:17px;font-weight:750">'+glE(word)+'</div><small style="display:block;font-weight:400;color:#405b52">'+glE(role)+'</small></div>').join('')+'</div><small style="display:block;font-weight:400">'+glE(translation)+'</small><div style="margin-top:9px;font-weight:600">'+glE(rule)+'</div><div style="margin-top:8px;font-weight:400">'+errors.split(' | ').filter(Boolean).map(e=>'<div style="margin-top:3px">· '+glE(e)+'</div>').join('')+'</div>';}
function glQuestionFeedback(x){
 const key=x[0],answer=String(x[10]||'').toLowerCase(),question=String(x[9]||'');
 const row=(label,body)=>'<div style="margin-top:7px"><span style="font-weight:700">'+label+'</span><div style="font-weight:400">'+body+'</div></div>';
 if(key==='how'&&answer==='många'&&/böcker/i.test(question))return '<div style="margin-top:7px;font-weight:600">Hur många böcker har du?</div><small>¿Cuántos libros tienes?</small>'+row('✓ Hur många + sustantivo contable en plural','Böcker es el plural de bok; los libros se pueden contar.')+row('✗ Hur mycket','Cantidad no contable: Hur mycket vatten? — ¿Cuánta agua?')+row('✗ Hur länge','Duración: ¿Cuánto tiempo?');
 if(key==='preptime'&&answer==='om'&&/två dagar/i.test(question))return (typeof glTimeMiniPath==='function'?glTimeMiniPath():'')+'<div style="margin-top:7px;font-weight:600">Vi ses om två dagar.</div><small>Nos vemos dentro de dos días.</small>'+row('✓ om + tiempo','Indica cuánto falta para un momento futuro.')+row('✗ i + tiempo','Indica duración: i två dagar = durante dos días.')+row('✗ för … sedan','Indica cuánto tiempo ha pasado: för två dagar sedan = hace dos días.');
 return glVisualQuestionFeedback(x)||'<p>'+glE(x[4])+'</p>';
}
const GL_PRONOUN_IDS=['personal','poss','reflexive','reflexverbs','demonstrative','indef','relative','both'];
function glPronounPage(head){
 const rows=[['jag','mig','min','mitt','mina','mig','min / mitt / mina'],['du','dig','din','ditt','dina','dig','din / ditt / dina'],['han','honom','hans','hans','hans','sig','sin / sitt / sina'],['hon','henne','hennes','hennes','hennes','sig','sin / sitt / sina'],['hen','hen','hens','hens','hens','sig','sin / sitt / sina'],['den','den','dess','dess','dess','sig','sin / sitt / sina'],['det','det','dess','dess','dess','sig','sin / sitt / sina'],['vi','oss','vår','vårt','våra','oss','vår / vårt / våra'],['ni','er','er','ert','era','er','er / ert / era'],['de','dem','deras','deras','deras','sig','sin / sitt / sina'],['man','en','ens','ens','ens','sig','sin / sitt / sina']];
 const colors=['#dce8f4','#e4eee6','#eee7f5','#eee7f5','#eee7f5','#f5e5e9','#e1ece0'];
 const table='<div style="overflow-x:auto;border-radius:10px"><table style="border-collapse:collapse;width:100%;min-width:630px;font-size:13px;text-align:center"><thead><tr><th rowspan="2" style="background:'+colors[0]+';padding:6px">Subjekt</th><th rowspan="2" style="background:'+colors[1]+';padding:6px">Objekt</th><th colspan="3" style="background:'+colors[2]+';padding:6px">Possessiva</th><th rowspan="2" style="background:'+colors[5]+';padding:6px">Reflexiva</th><th rowspan="2" style="background:'+colors[6]+';padding:6px">Posesivo del propio sujeto</th></tr><tr>'+['En','Ett','Plural'].map(t=>'<th style="background:#eee7f5;padding:6px">'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>'<td style="padding:6px;border-bottom:1px solid #dfe5df;background:'+colors[i]+';color:#25483f;'+(i===0?'font-weight:700;':'')+'">'+glE(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const names={personal:'Personliga pronomen',poss:'Possessiva pronomen',reflexverbs:'Reflexiva pronomen',reflexive:'Sin, sitt, sina',demonstrative:'Demonstrativa pronomen',indef:'Indefinita pronomen',relative:'Relativa pronomen · som y där',both:'Både / båda'};
 const examples=(x,skip=[])=>'<div class="gl-examples">'+x[6].map((e,i)=>skip.includes(i)?'':'<div><strong lang="sv">'+glE(e)+'</strong><small>'+glE(x[7][i])+'</small></div>').join('')+'</div>';
 const body=x=>{
 const lines=(...items)=>items.map(t=>'<p style="margin:8px 0">'+t+'</p>').join('');
 if(x[0]==='personal')return lines('<b>Subjekt</b> · De quién o de qué se dice algo.','<b>Objekt</b> · A quién o a qué se dirige la acción.','<b>Después de una preposición</b> se usa la forma de objeto.')+examples(x)+lines('<b>De</b> es sujeto y <b>dem</b> es objeto. Ambas formas suelen pronunciarse <i>dom</i>.','<b>Hen</b> también se usa como objeto. La variante <i>henom</i> es menos frecuente.','<b>Den / det</b> retoman una palabra en <i>en</i> o <i>ett</i>. En plural, <b>de / dem</b>.')+examples({6:['Var är bilen? Den står här.','Var är huset? Jag ser det.'],7:['¿Dónde está el coche? Está aquí.','¿Dónde está la casa? La veo.']});
 if(x[0]==='poss')return lines('<b>Concordancia</b> · Elige la forma según lo que se posee.','<b>Invariables</b> · Hans, hennes, hens, dess y deras mantienen la misma forma.','<b>Sustantivo</b> · Usa la forma indefinida. Se dice <i>min bok</i>, nunca <s>min boken</s>.')+glAuditTable([['En','Ett','Plural'],['min bil','mitt hus','mina skor']])+examples(x);
 if(x[0]==='reflexive')return gl138Intro('reflexive')+examples(x,[2,5,6]);
 if(x[0]==='reflexverbs')return gl162Reflexive().replace(glButton('personal','open','↗ Subjekt och objekt'),'').replace(glButton('reflexive','open','↗ Sin, sitt, sina'),'');
 if(x[0]==='indef')return gl161Quantity()+a2Style+'<div class="a232"><details class="af"><summary>Ingen o inte någon</summary>'+glAuditTable([['Estructura','Ejemplo','Español'],['Un verbo','Jag har ingen bil.','No tengo coche.'],['Dos verbos','Jag vill inte ha någon bil.','No quiero tener coche.'],['Bisats','Hon säger att hon inte har någon bil.','Dice que no tiene coche.']])+'</details></div>'+'<h3>Con sustantivo o sin él</h3>'+lines('Si ya sabemos de qué hablamos, el pronombre puede ir solo. Conserva el género y el número.')+examples({6:['Har du några pennor? Ja, jag har några.','Kom någon? Nej, ingen kom.','Vill du ha något?'],7:['¿Tienes bolígrafos? Sí, tengo algunos.','¿Vino alguien? No, no vino nadie.','¿Quieres algo?']});
 if(x[0]==='relative'){
  const cards=[
   ['Som · sujeto','Es obligatorio.',x[6][0],x[7][0]],
   ['Som · objeto','Se puede omitir.','Boken (som) jag läser är bra.','El libro que leo es bueno.'],
   ['Där · lugar','Significa «donde».',x[6][1],x[7][1]]
  ];
  return '<div class="gl-audit-cards" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))">'+cards.map(([title,rule,sv,es])=>'<div class="gl-audit-card"><b>'+glE(title)+'</b><p>'+glE(rule)+'</p><strong lang="sv">'+glE(sv)+'</strong><small>'+glE(es)+'</small></div>').join('')+'</div>'+
   '<details style="margin:12px 0"><summary>¿Cómo distingo sujeto y objeto?</summary>'+lines('En <i>en läkare som bor här</i>, quien vive aquí es la médica. <b>Som</b> hace de sujeto.','En <i>boken (som) jag läser</i>, quien lee soy yo (<b>jag</b>). El libro es el objeto.')+'</details>'+
   '<details style="margin:12px 0"><summary>Där o (som) … i</summary>'+lines('<b>Där</b> es un adverbio de lugar. Si usas <i>som</i> en este ejemplo, conserva la preposición <b>i</b> al final de la relativa.')+examples(x,[0])+examples({6:['Huset (som) vi bor i är gammalt.'],7:['La casa en la que vivimos es antigua.']})+'</details>'+
   '<details style="margin:12px 0"><summary>¿Dónde va inte?</summary>'+lines('Antes del verbo conjugado de la subordinada.')+examples({6:['Jag har en vän som inte äter kött.'],7:['Tengo un amigo que no come carne.']})+'</details>'+
   '<details><summary>Para reconocer otras formas</summary>'+lines('<b>Vars</b> expresa posesión.','<b>Vilken / vilket / vilka</b> suelen aparecer en textos formales. <i>Vilket</i> también puede retomar toda una idea.','<b>Vad</b> aparece en expresiones como <i>allt vad jag vet</i> (todo lo que sé).')+examples({6:['Jag har en vän vars syster bor i Umeå.','Bussen var sen, vilket gjorde mig stressad.'],7:['Tengo una amiga cuya hermana vive en Umeå.','El autobús llegó tarde, lo cual me estresó.']})+'</details>';
 }
 return glAuditIntro(x)+'<p>'+glE(x[4])+'</p>'+examples(x);
 };
 const sections=GL_PRONOUN_IDS.map(id=>{const x=GL.find(y=>y[0]===id);if(!x)return '';const st=glStatus(id);return '<details class="gl-pronoun-part" '+(id===glOpen?'open':'')+' style="border:1px solid var(--line,#dce5df);border-radius:10px;padding:12px;margin:10px 0"><summary style="cursor:pointer;font-weight:750">'+glE(names[id])+(st.archived?' · ✓ Me la sé':'')+(st.star?' · ★':'')+'</summary><div style="margin-top:10px">'+body(x)+'<div class="gl-actions">'+glButton(id,'practice-one','Öva ↗','btn btn-dark')+glButton(id,'star',st.star?'★ Favorita':'☆ Favorita')+glButton(id,'read',st.read?'✓ Leída':'Marcar como leída')+(st.archived?glButton(id,'restore','↻ Recuperar para repasar'):'')+'</div><details class="gl-source"><summary>Referencia y notas</summary>'+glE(x[12])+(x[0]==='relative'?' · På svenska! 1, Studiebok, p. 59 · Rivstart ÖB, pp. 176–177 · A2.2, cap. 16 · Ampliación: Nationalencyklopedin, Relativa pronomen.':x[0]==='indef'?' · Rivstart ÖB, p. 186 · TB 280–281 · Gastón A2.1, PDF 119–122.':'')+'</details></div></details>'}).join('');
 return head+'<section class="card gl-lesson"><div class="gl-top">'+glButton('','back','‹ Biblioteca','btn btn-sm btn-plain')+'</div><div class="eyebrow">A1–A2 · PRONOMEN</div><div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin:6px 0 16px"><h2 style="margin:0">Pronomen</h2>'+glButton('personal','unit','Repasar esta unidad ↗','btn btn-dark')+'</div><h3>Tabla general</h3>'+table+sections+'</section>';
}
const GL_GENUS_HINTS=[
 ['Familia','mamma','madre'],['Familia','pappa','padre'],['Familia','bror','hermano'],['Familia','syster','hermana'],['Familia','son','hijo'],['Familia','dotter','hija'],
 ['Personas','kvinna','mujer'],['Personas','man','hombre'],['Profesiones','läkare','médico/a'],['Animales','hund','perro'],['Animales','katt','gato'],
 ['-a','flicka','niña'],['-are','lärare','profesor/a'],['-ska','sjuksköterska','enfermero/a'],['-ion','station','estación'],['-dom','sjukdom','enfermedad'],
 ['-het','möjlighet','posibilidad'],['-else','händelse','acontecimiento'],['-ing','tidning','periódico']
];
const GL_GENUS_ETT=[
 ['barn','niño/a','Familia'],['syskon','hermano/a','Familia'],['barnbarn','nieto/a','Familia'],['syskonbarn','sobrino/a','Familia'],
 ['djur','animal','Animales'],['lejon','león','Animales'],['husdjur','mascota','Animales'],['öga','ojo','Final en -a']
];
// The separator marks the part to emphasize, never part of an answer.
const glFormsRows=[
 ['1 · -or','en flicka','flicka|n','flick|or','flickor|na','niña'],
 ['1 · -or','en fråga','fråga|n','fråg|or','frågor|na','pregunta'],
 ['2 · -ar','en bil','bil|en','bil|ar','bilar|na','coche'],
 ['2 · -ar','en tidning','tidning|en','tidning|ar','tidningar|na','periódico'],
 ['3 · -er','en telefon','telefon|en','telefon|er','telefoner|na','teléfono'],
 ['3 · -er','en katt','katt|en','katt|er','katter|na','gato'],
 ['4 · -r','en sko','sko|n','sko|r','skor|na','zapato'],
 ['4 · -r','en serie','serie|n','serie|r','serier|na','serie'],
 ['5 · -n','ett äpple','äpple|t','äpple|n','äpplen|a','manzana'],
 ['5 · -n','ett möte','möte|t','möte|n','möten|a','reunión'],
 ['6a · Ø','ett hus','hus|et','hus','hus|en','casa'],
 ['6a · Ø','ett barn','barn|et','barn','barn|en','niño/a'],
 ['6b · Ø','en lärare','lärare|n','lärare','lärar|na','profesor/a'],
 ['6b · Ø','en läkare','läkare|n','läkare','läkar|na','médico/a'],
 ['3 · -er','en bok','bok|en','b|öcker','böcker|na','libro'],
 ['3 · -er','en hand','hand|en','h|änder','händer|na','mano'],
 ['3 · -er','en fot','fot|en','f|ötter','fötter|na','pie'],
 ['Extra','en man','man|nen','m|än','män|nen','hombre'],
 ['Extra','ett öga','öga|t','ög|on','ögon|en','ojo'],
 ['Extra','ett öra','öra|t','ör|on','öron|en','oreja']
];
const glPresentPatterns=[
 ['Grupp 1','-ar','Añade <b>-r</b> al infinitivo en -a.','#fbe8ed','#953556',[
 ['prata','prat|ar','hablar','Vi pratar svenska.','Hablamos sueco.'],
 ['jobba','jobb|ar','trabajar','Jag jobbar i dag.','Hoy trabajo.'],
 ['arbeta','arbet|ar','trabajar','Vi arbetar i dag.','Trabajamos hoy.']]],
 ['Grupp 2a / 2b','-er','Cambia la <b>-a</b> final por <b>-er</b>.','#eeeafb','#744090',[
 ['ringa','ring|er','llamar','Hon ringer sin syster.','Llama a su hermana.'],
 ['köpa','köp|er','comprar','Vi köper mat.','Compramos comida.'],
 ['läsa','läs|er','leer','Jag läser en bok.','Leo un libro.']]],
 ['Grupp 3','-r','Añade <b>-r</b> tras la vocal larga.','#e3effc','#245d93',[
 ['bo','bo|r','vivir','Hon bor i Sverige.','Vive en Suecia.'],
 ['tro','tro|r','creer','Jag tror det.','Eso creo.'],
 ['må','må|r','sentirse','Hur mår du?','¿Cómo estás?']]],
 ['Grupp 4','Varía','Aprende cada verbo con su presente.','#def4ec','#126451',[
 ['skriva','skriv|er','escribir','Du skriver ett brev.','Escribes una carta.'],
 ['gå','gå|r','ir a pie','Vi går hem.','Vamos a casa.'],
 ['vara','|är','ser / estar','De är hemma.','Están en casa.']]]
];
function glPresentLesson(){
 const cards=glPresentPatterns.map(([group,end,rule,bg,ink,verbs])=>
 '<div style="border:1px solid #dfe7e2;border-radius:12px;overflow:hidden;text-align:center;line-height:1.45;font-size:14px"><div style="background:'+bg+';padding:10px"><b>'+group+'</b><strong style="display:block;font-size:22px;color:'+ink+'">'+end+'</strong></div><div style="padding:8px;min-height:3em;box-sizing:content-box;background:#f7f9f6">'+rule+'</div>'+
 verbs.map(([inf,pres,es])=>'<div style="padding:10px 0;border-top:1px solid #e6ebe7"><span lang="sv">'+inf+' → '+pres.replace('|','<b style="color:'+ink+'">')+'</b></span><small style="display:block;color:#546960">'+es+'</small></div>').join('')+'</div>').join('');
 const notes=[
 ['Grupp 2 · ¿Por qué kör y no körer?','Si la raíz de un verbo del grupo 2 termina en <b>r</b>, se queda tal cual.','köra → kör · conducir','lära → lär · enseñar','höra → hör · oír'],
 ['Grupp 4 · Más formas frecuentes','La terminación del presente por sí sola no indica el grupo.','ha → har · tener','göra → gör · hacer','äta → äter · comer','se → ser · ver'],
 ['Infinitiv o presens','Con un hjälpverb, el segundo verbo va en infinitivo.','Jag <b>läser</b>. · Leo.','Jag vill <b>läsa</b>. · Quiero leer.']
 ].map(([title,rule,...examples])=>'<details style="padding:12px 0;border-bottom:1px solid #dae5df"><summary style="cursor:pointer;font-weight:700">'+title+'</summary><p>'+rule+'</p>'+examples.map(e=>'<div>'+e+'</div>').join('')+'</details>').join('');
 return '<section class="gl-foundations"><h3>Una forma para todas las personas</h3><div class="gl150-note" lang="sv">Jag <b>läser</b> · Du <b>läser</b> · Hon <b>läser</b> · Vi <b>läser</b> · Ni <b>läser</b> · De <b>läser</b></div>'+
 '<h3>Infinitiv → Presens</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:8px">'+cards+'</div>'+notes+
 '<h3>¿Cuándo se usa?</h3><div class="gl150-wrap"><table class="gl150-table"><thead><tr><th>Uso</th><th>Svenska</th><th>Español</th></tr></thead><tbody>'+
 [['Nu','Jag <b>läser</b> nu.','Ahora estoy leyendo.'],['Rutina','Jag <b>läser</b> varje kväll.','Leo cada noche.'],['Hecho','Oslo <b>ligger</b> i Norge.','Oslo está en Noruega.'],['Horario futuro','Bussen <b>går</b> om fem minuter.','El autobús sale en cinco minutos.']].map(([label,sv,es])=>'<tr><th scope="row">'+label+'</th><td lang="sv">'+sv+'</td><td>'+es+'</td></tr>').join('')+
 '</tbody></table></div><div class="gl-actions">'+glButton('groups','open','Verbgrupper ↗')+glButton('modal','open','Hjälpverb och infinitiv ↗')+'</div></section>';
}
function glPresentPractice(){
 const sets=glPresentPatterns.map(([group,,rule,,,verbs])=>[group,rule.replace(/<[^>]+>/g,''),verbs]);
 sets.push(['Grupp 2a','La raíz termina en r y no añade -er.',[['köra','kör','conducir','Hon kör bil.','Ella conduce.'],['höra','hör','oír','Jag hör dig.','Te oigo.'],['lära','lär','enseñar','Vi lär oss svenska.','Aprendemos sueco.']]]);
 const past={prata:'pratade',jobba:'jobbade',arbeta:'arbetade',ringa:'ringde',köpa:'köpte',läsa:'läste',bo:'bodde',tro:'trodde',må:'mådde',skriva:'skrev',gå:'gick',vara:'var',köra:'körde',höra:'hörde',lära:'lärde'};
 return sets.flatMap(([group,rule,verbs])=>verbs.map(([inf,pres,,sv,hint])=>{
  const answer=pres.replace('|','');
  return {key:'present',prompt:sv.replace(answer,'_____')+' ('+inf+' · presens)',hint,answer,wrong:[inf,past[inf]],why:group+' · '+inf+' → '+answer+'. '+rule};
 }));
}

function glNounFormsLesson(){
 const groups=glFormsRows.slice(0,14).filter((_,i)=>i%2===0);
 const cues=['Final <b>-a</b><br>Quita la a','Una sílaba<br>o <b>-ing, -is</b>','Acento final<br><b>-ion, -ist</b>','Otra vocal<br>final','Vocal<br>final','Consonante<br>final','Profesiones<br><b>-are, -iker</b>'];
 const art=(word)=>word.replace(/\|(.+)$/,'<strong>$1</strong>');
 const grid=`<style>
 .nf226{container-type:inline-size;margin:12px 0 20px}
 .nf226 .nfboard{display:grid;grid-template-columns:repeat(7,minmax(102px,1fr));gap:5px;margin:14px 0}
 .nf226 .nfcol{border:1px solid #dfe7e2;border-radius:12px;overflow:hidden;text-align:center;color:#23483f;font-size:14px;line-height:1.45;background:white}
 .nf226 .nfhead{padding:10px 1px;background:var(--wash);font-size:13px;font-weight:700}
 .nf226 .nfend{display:block;color:var(--ink);font-size:24px;line-height:1.3}
 .nf226 .nfcue{font-size:13px;padding:10px 0;min-height:3em;box-sizing:content-box;background:#f8faf7}
 .nf226 .nfpair{padding:12px 0;border-top:1px solid #e6ebe7}
 .nf226 .nfpair strong{color:var(--ink);font-weight:850}
 .nf226 .nfpair small{display:block;color:#63736e;font-size:12px;margin-top:5px}
 .nf226 input{position:absolute;opacity:0;width:1px;height:1px}
 .nf226 label{display:inline-block;padding:7px 13px;background:#edf3ee;border-radius:9px;cursor:pointer;font-size:14px;font-weight:bold}
 .nf226 input:checked+label{background:#1b5649;color:white}
 .nf226 input:focus-visible+label{outline:2px solid #ad6812}
 #nfob:checked~.nfboard .nfdef,#nfdef:checked~.nfboard .nfob{display:none}
 .nf226 .nfboard{overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:5px}
 .nf226 .nfcol{scroll-snap-align:start}
 .nf226 .nfsing,.nf226 .nfchanges,.nf226 .nfwords{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
 .nf226 .nfchanges,.nf226 .nfwords{grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
 .nf226 .nfchange,.nf226 .nfwords>div{background:#f3f7f3;border-radius:12px;padding:12px;font-size:14px;line-height:1.55}
 .nf226 .nfchange:nth-child(2){background:#fef6e6}
 .nf226 .nfchange:nth-child(3){background:#eff2fc}
 .nf226 .nfchange>div:first-of-type{margin:6px 0 10px}
 .nf226 .nfchange b,.nf226 .nfwords b{color:#145c50}
 .nf226 .nfspecial{border-top:1px solid #dfe7df;padding:12px 0}
 .nf226 .nfspecial summary{cursor:pointer;font-weight:700;color:#20574b}
 .nf226 .nfwords{margin-top:10px}
 .nf226 .nfwords small{color:#526a63}
 @container(max-width:620px){.nf226 .nfsing{grid-template-columns:repeat(2,minmax(0,1fr))}}
 </style><div class="nf226"><input type="radio" name="nfmode" id="nfob" checked><label for="nfob">Obestämd</label> <input type="radio" name="nfmode" id="nfdef"><label for="nfdef">Bestämd</label>
 <div class="nfboard" tabindex="0" aria-label="Grupos del plural">`+groups.map(([name],i)=>{
  const [num,end]=name.split(' · ');
  const [ink,wash]=[['#a33754','#fbe8ed'],['#773c94','#f2eafb'],['#285ca2','#e8effc'],['#0b705c','#def4ec'],['#915706','#fff0cc'],['#915706','#fff0cc'],['#773c94','#f2eafb']][i];
  const pair=([,a,b,c,d,es])=>'<div class="nfpair"><div lang="sv" class="nfob">'+a+'<br>'+art(c)+'</div><div lang="sv" class="nfdef">'+art(b)+'<br>'+art(d)+'</div><small>'+es+'</small></div>';
  return '<div class="nfcol" style="--ink:'+ink+';--wash:'+wash+'"><div class="nfhead">Grupp '+num+'<span class="nfend nfob">'+end+'</span><span class="nfend nfdef">'+(['-na','-na','-na','-na','-a','-en','-na'][i])+'</span>'+([4,5].includes(i)?'Ett-ord':'En-ord')+'</div><div class="nfcue">'+cues[i]+'</div>'+glFormsRows.slice(i*2,i*2+2).map(pair).join('')+'</div>';
 }).join('')+'</div><small>Singular → plural · Ø = sin cambio. Las pistas son orientativas.</small></div>';
 const singular=[
 ['En-ord','Consonante','-en','en bil → bil|en'],
 ['En-ord','Vocal','-n','en flicka → flicka|n'],
 ['Ett-ord','Consonante','-et','ett hus → hus|et'],
 ['Ett-ord','Vocal','-t','ett äpple → äpple|t']
 ].map(([type,rule,end,example])=>'<div class="nfcol" style="'+(type==='En-ord'?'--ink:#a33754;--wash:#fbe8ed':'--ink:#915706;--wash:#fff0cc')+'"><div class="nfhead">'+type+' · '+rule+'<span class="nfend">'+end+'</span></div><div class="nfpair">'+art(example)+'</div></div>').join('');
 const changes=[
 ['Solo -n','En-ord en <b>-el, -er, -or</b> sin acento final.','nyckel → nyckel<b>n</b>','vinter → vinter<b>n</b>','dator → dator<b>n</b>'],
 ['Cae la e','Muchos ett-ord en <b>-er</b> pierden la e antes de <b>-et</b>.','fönst<del>e</del>r → fönstr<b>et</b>','papp<del>e</del>r → pappr<b>et</b>'],
 ['Se duplica m o n','Si el sonido final es largo, se duplica entre vocales.','rum → ru<b>mm</b>et','program → progra<b>mm</b>et','man → ma<b>nn</b>en']
 ].map(([title,rule,...examples])=>'<div class="nfchange"><strong>'+title+'</strong><div>'+rule+'</div><div lang="sv">'+examples.join('<br>')+'</div></div>').join('');
 const special=(title,rows)=>'<details class="nfspecial"><summary>'+title+'</summary><div class="nfwords">'+rows.map(([a,b,c,d,es])=>'<div><small>'+es+'</small><div lang="sv">'+a+' → '+b+'<br><b>'+c+'</b> → '+d+'</div></div>').join('')+'</div></details>';
 return '<section class="gl-foundations"><h3>Singular och plural</h3>'+
 '<div class="gl150-note"><b>Obestämd</b> · un coche / coches<br><b>Bestämd</b> · el coche / los coches</div>'+grid+
 '<div class="gl150-note"><b>2</b> · También -dom (sjukdomar). Cae la e en pojke → pojkar y cykel → cyklar.<br><b>3</b> · También -het (nyheter) y algunos ett-ord (kafé → kaféer).<br><b>6b</b> · En -are cae la e antes de -na (lärare → lärarna).</div>'+
 '<div class="nf226"><h3>Singular · Bestämd form</h3><div class="nfsing">'+singular+'</div>'+
 '<h3>¿Cuándo cambia la escritura?</h3><div class="nfchanges">'+changes+'</div>'+
 '<h3>Plural · Formas especiales</h3>'+
 special('Pérdida de vocal · cykel → cyklar',[
 ['en cykel','cykeln','cyklar','cyklarna','bicicleta'],['en nyckel','nyckeln','nycklar','nycklarna','llave'],['en syster','systern','systrar','systrarna','hermana'],['en vinter','vintern','vintrar','vintrarna','invierno'],['en morgon','morgonen','morgnar','morgnarna','mañana'],['en sommar','sommaren','somrar','somrarna','verano'],['en semester','semestern','semestrar','semestrarna','vacaciones'],['en teater','teatern','teatrar','teatrarna','teatro']])+
 special('Cambio de vocal · bok → böcker',[
 ...glFormsRows.slice(14,17).map(r=>r.slice(1).map(w=>w.replace('|',''))),
 ['en dotter','dottern','döttrar','döttrarna','hija'],['en son','sonen','söner','sönerna','hijo'],['en bror','brodern','bröder','bröderna','hermano'],['en natt','natten','nätter','nätterna','noche'],['en stad','staden','städer','städerna','ciudad'],['en tand','tanden','tänder','tänderna','diente'],['en strand','stranden','stränder','stränderna','playa'],['en bokstav','bokstaven','bokstäver','bokstäverna','letra'],['ett land','landet','länder','länderna','país']])+
 special('Otros cambios · öga → ögon',[
 ['ett öga','ögat','ögon','ögonen','ojo'],['ett öra','örat','öron','öronen','oreja'],['en man','mannen','män','männen','hombre'],['ett museum','museet','museer','museerna','museo'],['ett fönster','fönstret','fönster','fönstren','ventana'],['ett huvud','huvudet','huvuden','huvudena','cabeza']])+
 '</div><div class="gl-actions">'+glButton('noun','open','En eller ett ↗')+'</div></section>';
}
function glFormNote(word,forms,i){
 const [sing,pl,def]=forms;
 if(!i)return word==='en man'?['Cambio de escritura','La n larga se duplica entre vocales. Man → mannen.']:null;
 const noun=word.split(' ')[1];
 if(noun==='öga'||noun==='öra')return ['Excepción · Grupp 5',noun+' → '+pl+' · La -a cambia a -on.',i===2?pl+' + en → '+def+' · Aquí se añade -en en lugar de -a.':'El plural regular del grupo suele añadir -n.'];
 if(noun==='man')return ['Plural irregular','man → män · La a cambia a ä.',i===2?'En männen se duplica la n antes de -en.':''];
 const change={bok:'o → ö y k → ck',hand:'a → ä',fot:'o → ö y t → tt'}[noun];
 if(change)return ['Cambio de raíz · Grupp 3',noun+' → '+pl+' · '+change,i===2?pl+' + na → '+def:''];
 if(i===2&&noun.endsWith('are'))return ['Cambio de escritura · Grupp 6b',pl+' → '+def+' · Cae la e antes de -na.'];
 return null;
}
function glFormsQuestions(){
 return glFormsRows.flatMap(([,word,...cells])=>{
  const forms=cells.slice(0,3).map(v=>v.replace('|',''));
  return forms.map((answer,i)=>({key:'nounforms',prompt:word+' · '+['Singular bestämd','Plural obestämd','Plural bestämd'][i]+' → _____',answer,wrong:forms.filter(v=>v!==answer),formNote:glFormNote(word,forms,i),why:[word,...forms].join(' → ')}));
 });
}

function glGenusLesson(){
 const link=(id,label)=>glButton(id,'open',label+' ↗');
 const table=(headers,rows,styles)=>{
  const groups=[];
  for(const row of rows){
   if(groups.at(-1)?.[0][0]!==row[0])groups.push([]);
   groups.at(-1).push(row);
  }
  return '<div class="gl150-wrap" tabindex="0"><table class="gl150-table"><thead><tr>'+headers.map(h=>'<th scope="col">'+glE(h)+'</th>').join('')+'</tr></thead>'+
   groups.map((group,n)=>'<tbody'+(n&&group.length>1?' style="border-top:2px solid #90aaa0"':'')+'>'+group.map(([label,...cells],j)=>'<tr>'+(j?'':'<th class="gl152-type" scope="rowgroup" rowspan="'+group.length+'" style="vertical-align:middle">'+glE(label)+'</th>')+cells.map((v,i)=>'<td class="'+styles[i]+'">'+glE(v)+'</td>').join('')+'</tr>').join('')+'</tbody>').join('')+'</table></div>';
 };
 return '<section class="gl-foundations"><h3>Genus · Género gramatical</h3>'+
 '<div class="gl150-note"><ul style="padding-left:1.2em;margin:0;line-height:1.7"><li><b>Utrum</b> · Género común (en-ord). Aproximadamente el 80 % de los sustantivos.</li><li><b>Neutrum</b> · Género neutro (ett-ord).</li><li>Aprende el artículo y el plural juntos. Por ejemplo, <b>en bok → böcker</b> y <b>ett hus → hus</b>.</li></ul></div>'+
 '<h3>¿Cómo cambia la forma?</h3>'+table(['Genus','Obestämd','Bestämd','Pronomen','Adjektiv','Español'],[
 ['En','en bok','boken','den','en fin bok','un libro bonito'],
 ['En','en stol','stolen','den','en ny stol','una silla nueva'],
 ['Ett','ett hus','huset','det','ett fint hus','una casa bonita'],
 ['Ett','ett fönster','fönstret','det','ett nytt fönster','una ventana nueva']
 ],['gl150-v','gl152-object','gl150-s','gl150-sa',''])+
 '<h3>En-ord · Personas, familia y animales</h3><p>La mayoría de los nombres de personas, familiares, profesiones y animales llevan <b>en</b>.</p>'+
 table(['Grupo','Ejemplo','Español'],GL_GENUS_HINTS.filter(([h])=>!h.startsWith('-')).map(([h,sv,es])=>[h,'en '+sv,es]),['gl150-v',''])+
 '<details style="margin:12px 0"><summary style="cursor:pointer"><b>Terminaciones frecuentes de en-ord</b></summary>'+
 table(['Final','Ejemplo','Español'],GL_GENUS_HINTS.filter(([h])=>h.startsWith('-')).map(([h,sv,es])=>[h,'en '+sv,es]),['gl150-v',''])+'</details>'+
 '<h3>Ett-ord · Excepciones que conviene aprender</h3>'+
 table(['Grupo','Ejemplo','Español'],GL_GENUS_ETT.map(([sv,es,h])=>[h,'ett '+sv,es]),['gl150-v',''])+
 '<div class="gl150-note"><b>¿Empieza o termina en barn?</b><p>En los compuestos, el último sustantivo suele determinar el género.</p><ul style="padding-left:1.2em;margin:0"><li>ett barn → ett barn<b>barn</b> · nieto/a</li><li>en bok → en barn<b>bok</b> · libro infantil</li><li>ett djur → ett hus<b>djur</b> · mascota</li></ul></div>'+
 '<h3>¿Cómo reconocer un ett-ord?</h3>'+
 table(['Pista','Forma conocida','Singular'],[
 ['Bestämd singular · -et','huset','ett hus'],['Bestämd singular · -t','äpplet','ett äpple'],
 ['Plural con -n añadida','kvitto → kvitton','ett kvitto'],['Plural sin cambio','hus → hus','ett hus']
 ],['gl152-object','gl150-v'])+
 '<div class="gl-tip"><b>Son pistas.</b> El plural sin cambio también aparece en <b>en lärare → lärare</b>. Y algunos ett-ord cambian en plural, como <b>ett land → länder</b>.</div>'+
 '<div class="gl-actions">'+link('adj','Kongruens')+link('personal','Pronomen')+link('nounforms','Substantivets fyra former')+'</div></section>';
}
function glGenusQuestions(){
 const rows=[...GL_GENUS_HINTS.map(([hint,sv,es])=>[sv,es,'en',hint]),...GL_GENUS_ETT.map(([sv,es])=>[sv,es,'ett']),['fönster','ventana','ett'],['bok','libro','en'],['barnbok','libro infantil','en','Compuesto'],['äpple','manzana','ett'],['kvitto','recibo','ett'],['land','país','ett']];
 const clues={barnbok:'Termina en bok → en bok.',barnbarn:'Termina en barn → ett barn.',syskonbarn:'Termina en barn → ett barn.',husdjur:'Termina en djur → ett djur.',barn:'Ett barn es una excepción entre los nombres de personas.',syskon:'Ett syskon es una excepción entre los términos de parentesco.',lejon:'Aunque muchos animales llevan en, se dice ett lejon.',öga:'La terminación -a también aparece en ett öga.',land:'Ett land → flera länder.'};
 const qs=rows.map(([sv,es,answer,hint])=>({key:'noun',prompt:'_____ '+sv,answer,wrong:[answer==='en'?'ett':'en'],hint:es,why:clues[sv]||(hint?'En '+sv+' · '+(hint.startsWith('-')?'La terminación '+hint+' suele indicar en.':'En este grupo predominan los en-ord.'):'Aprende el artículo junto con la palabra → '+answer+' '+sv+'.')}));
 for(const [prompt,answer,other,hint,why] of [
 ['Huset → _____ hus','ett','en','La casa → una casa','Huset termina en -et en bestämd singular.'],
 ['Äpplet → _____ äpple','ett','en','La manzana → una manzana','Äpple añade -t en bestämd singular.'],
 ['Två kvitton → _____ kvitto','ett','en','Dos recibos → un recibo','Kvitto añade -n en plural.'],
 ['Två lärare → _____ lärare','en','ett','Dos profesores → un profesor','Los sustantivos en -are suelen llevar en y conservar la misma forma en plural.'],
 ['Var är boken? _____ ligger här.','Den','Det','¿Dónde está el libro? Está aquí.','En bok → boken → den.'],
 ['Var är huset? _____ ligger där.','Det','Den','¿Dónde está la casa? Está allí.','Ett hus → huset → det.'],
 ['En _____ bok.','fin','fint','Un libro bonito.','En bok → fin.'],
 ['Ett _____ hus.','fint','fin','Una casa bonita.','Ett hus → fint.'],
 ['Ett _____ fönster.','nytt','ny','Una ventana nueva.','Ett fönster → nytt.']
 ])qs.push({key:'noun',prompt,answer,wrong:[other],hint,why});
 return qs;
}
function grammarLibraryPage(){
 const head=topbar()+'<div class="page-head"><div><div class="eyebrow">SVENSK GRAMMATIK</div><h1>Grammatik<span class="gl-spark"> ✦</span></h1></div><button type="button" class="btn btn-soft sp-entry" data-sp-home>✦ Språktips</button></div>';
 if(glRun?.unit)return glUnitPage(head);if(glRun){const r=glRun,x=r.rows[r.i];if(!x)return head+'<section class="card gl-lesson gl-center"><h2>✦ Bra jobbat!</h2><p>'+r.score+' / '+r.rows.length+' correctas</p>'+glButton('','back','Tillbaka')+'</section>';return head+'<section class="card gl-lesson"><div class="gl-top"><span class="eyebrow">'+glE(x[2])+' · '+(r.i+1)+' / '+r.rows.length+'</span>'+glButton('','back','✕','btn btn-sm btn-plain')+'</div><div class="progress-track"><div class="progress-fill" style="width:'+(100*r.i/r.rows.length)+'%"></div></div><h2 lang="sv">'+glE(x[9])+'</h2><div class="gl-options">'+r.options.map((o,i)=>'<button type="button" data-gl-answer="'+i+'" class="gl-choice '+(r.answer!==null?(o===x[10]?'right':i===r.answer?'wrong':''):'')+'" '+(r.answer!==null?'disabled':'')+'>'+glE(o)+'</button>').join('')+'</div>'+(r.answer!==null?'<div class="gl-rule"><strong>'+(r.options[r.answer]===x[10]?'Rätt!':'Inte riktigt!')+'</strong>'+glQuestionFeedback(x)+'</div>'+glRatingButtons(r.options[r.answer]===x[10]):'')+'</section>'}
 if(GL_PRONOUN_IDS.includes(glOpen))return glPronounPage(head);
 const x=GL.find(y=>y[0]===(glOpen==='inte'?'v2':glOpen));
 if(x){const st=glStatus(x[0]),lesson=x[1]==='A2'?a2Lesson(x):'';return head+'<section class="card gl-lesson"><div class="gl-top">'+glButton('','back','‹ Biblioteca','btn btn-sm btn-plain')+glButton(x[0],'star',st.star?'★':'☆','sveko-favorite '+(st.star?'selected':''))+'</div><div class="eyebrow">'+glE((x[0]==='satstyper'?'A1–A2':x[1])+' · '+x[2])+'</div><h2>'+glE(x[0]==='cause'?'För / därför att / eftersom / därför':x[3])+'</h2>'+(lesson||(x[0]==='present'?glPresentLesson():x[0]==='nounforms'?glNounFormsLesson():x[0]==='noun'?glGenusLesson():GL_ORDER_PATH.includes(x[0])&&x[0]!=='v2'?glOrderLesson(x):((x[0]==='adverbadj'?gl179AdverbComparison():x[0]==='adj'?gl174Adjectives():x[0]==='adjdef'?gl156Definiteness():x[0]==='biff'?glBiffBasics():x[0]==='cause'?glCauseIntro():x[0]==='kan-far'?glKanFarIntro():x[0]==='modal'?glModalIntro():x[0]==='imperative'?glImperativeIntro():x[0]==='preploc'?glSpatialPrepositions():x[0]==='place'?glPlaceIntro():glAuditHas(x)?glAuditIntro(x):x[13]?glFoundation(x):'<p class="gl-explain">'+glE(x[4])+'</p>')+(['adverbadj','adj','adjdef','biff','modal','imperative','preploc'].includes(x[0])?'':x[0]==='cause'?glCauseExamples():glAuditHas(x)?'':'<div class="gl-rule"><small>REGLA EN UN VISTAZO</small><div>'+glVisualScheme(x)+'</div></div>')+(['adverbadj','adj','biff','reciprocal'].includes(x[0])?'':glVisualCompare(x))+(x[0]==='modal'?'<div class="gl-actions">'+glButton('kan-far','open','Kan / får ↗')+'</div>':'')+(['coord','v2','adverbadj','adj','cause','adjdef','biff','reciprocal','modal','imperative','preploc'].includes(x[0])?'':'<h3>Exempel</h3><div class="gl-examples">'+x[6].map((e,i)=>'<div><strong lang="sv">'+(x[0]==='goodat'?gl146HighlightAtt(e):glE(e))+'</strong><small>'+glE(x[7][i])+'</small></div>').join('')+'</div>')+(['adverbadj','adj','comparison','adjdef','biff','reciprocal','how','imperative','preploc'].includes(x[0])?'':'<div class="gl-tip"><small>△ OJO</small>'+(x[0]==='goodat'?glVisualError(x[8]).replace(/\batt\b/g,'<mark class="gl146-att">att</mark>'):glVisualError(x[8]))+'</div>'))))+'<div class="gl-actions">'+glButton(x[0],'unit','Repasar esta unidad ↗','btn btn-dark')+glButton(x[0],'practice','Öva ↗')+glButton(x[0],'read',st.read?'✓ Leída':'Marcar como leída')+(st.archived?glButton(x[0],'restore','↻ Recuperar para repasar'):'')+'</div><details class="gl-source"><summary>Referencia y notas</summary>'+glE(x[12].replace('; Rivstart TB A1/A2 p. 183',''))+(a2Refs[x[0]]?' · '+glE(a2Refs[x[0]].replace('TB ','Rivstart A1/A2, Textbok pp. ')):'')+(x[0]==='preploc'?' · Rivstart A1/A2, Textbok, p. 283 · Rumsprepositioner y På eller i?':x[0]==='modal'?' · Rivstart A1/A2, Textbok, pp. 271 y 273 · Övningsbok, p. 42.':x[0]==='present'?' · Rivstart A1/A2, Textbok, pp. 270–272 · Gastón, A1.1, pp. 6 y 40 (posición del verbo).':x[0]==='noun'?' · På svenska! 1, Studiebok, p. 49 · Rivstart A1/A2, Textbok, pp. 24, 36, 59 y 273–274 · Övningsbok, pp. 19–20, 48 y 62.':x[0]==='questions'?' · På svenska! 1, Studiebok, p. 44.':'')+'</details></section>'}
 const rows=glFiltered(),cats=[...new Set(GL.map(x=>x[2]))];
 return head+'<section class="gl-hero"><div><small>MIN GRAMMATIK</small><h2>Lite bättre varje dag.</h2></div>'+glButton('','mixed','✦ Repaso mixto','btn btn-primary')+'</section><div class="gl-controls"><input class="field" id="glSearch" placeholder="Buscar: V2, sin, adverbios…" value="'+glE(glQuery)+'"><select class="field" id="glLevel" aria-label="Nivel">'+[['all','Todos los niveles'],['A1','A1'],['A2','A2'],['B1','B1 · Avanzar']].map(([k,v])=>'<option value="'+k+'" '+(glLevel===k?'selected':'')+'>'+v+'</option>').join('')+'</select><select class="field" id="glCategory" aria-label="Tema">'+['all',...cats].map(c=>'<option value="'+glE(c)+'" '+(glCategory===c?'selected':'')+'>'+glE(c==='all'?'Todos los temas':c)+'</option>').join('')+'</select></div><div id="glResults">'+glResults(rows)+'</div><div class="gl-actions"><button class="btn btn-plain" data-nav="grammar">Banco de ejercicios anterior ↗</button></div>';
}
function glResults(rows){
 const nested=GL_ORDER_PATH.slice(1);
 const overview=GL.find(x=>x[0]==='satstyper');
 const search=glQuery.trim();
 if(!search)rows=rows.filter(x=>!a2Children[x[0]]||!rows.some(p=>p[0]===a2Children[x[0]]));
 const showOverview=rows.includes(overview)||(!search&&rows.some(x=>nested.includes(x[0])))||
  (glLevel==='A2'&&['all','Ordföljd'].includes(glCategory)&&norm(overview[3]).includes(norm(search)));
 if(showOverview){
  rows=rows.filter(x=>x!==overview&&(search||!nested.includes(x[0])));
  rows=[[overview[0],'A1–A2',...overview.slice(2)],...rows];
 }
 const pron=rows.filter(x=>GL_PRONOUN_IDS.includes(x[0]));rows=rows.filter(x=>x[0]!=='inte'&&!GL_PRONOUN_IDS.includes(x[0]));if(pron.length){const base=[...pron[0]];base[0]='personal';base[1]='A1–A2';base[2]='Pronomen';base[3]='Pronomen';rows=[base,...rows]}return rows.length?'<div class="gl-grid">'+rows.map(x=>{const st=x[0]==='personal'?{star:GL_PRONOUN_IDS.some(id=>glStatus(id).star),archived:GL_PRONOUN_IDS.every(id=>glStatus(id).archived)}:glStatus(x[0]);return '<button type="button" class="gl-tile" data-gl-action="open" data-gl-id="'+glE(x[0])+'"><span class="gl-meta">'+glE(x[2])+' <span>'+glE(x[1])+'</span></span><strong>'+glE(x[0]==='v2'?'Påstående · '+x[3]:x[3])+'</strong>'+(x[0]==='definite'?'<small>Incluye Artikellös form</small>':x[0]==='particles'?'<small>Incluye Ta med eller ha med</small>':'')+(st.archived?'<small>✓ Me la sé</small>':'')+(st.star?'<span class="gl-saved" aria-label="Favorita" title="Favorita">★</span>':'')+'</button>'}).join('')+'</div>':'<p class="muted">No hay lecciones con estos filtros.</p>'}
function glSchedule(st,rating,now=Date.now()){
 const day=86400000,interval=Math.max(0,Number(st.interval)||0);
 const next={...st,lastRated:now,lastRating:rating,archived:rating==='master'};
 if(rating==='master')return {...next,due:null};
 if(rating==='again')return {...next,interval:0,due:now+300000};
 if(rating==='hard')return {...next,interval:Math.max(.5,interval*.7),due:now+1800000};
 const days=rating==='easy'?Math.max(4,Math.round(interval*2.5)):Math.max(1,Math.round(interval*1.8));
 return {...next,interval:days,due:now+days*day};
}
function glDueRows(rows,now=Date.now()){
 return shuffle([...rows]).filter(x=>{const st=glStatus(x[0]);return !st.archived&&(!st.due||st.due<=now)}).sort((a,b)=>{
 const x=glStatus(a[0]),y=glStatus(b[0]);const rank=z=>z.lastRating==='again'?0:z.lastRating==='hard'?1:z.due?2:3;
 return rank(x)-rank(y)||(x.due||0)-(y.due||0)||((y.seen||0)-(y.correct||0))-((x.seen||0)-(x.correct||0));
 });
}
function glRatingButtons(correct){
 const ratings=[['again','↻ Otra vez','5 minutos'],['hard','◔ Difícil','30 minutos'],['good','✓ Bien','Más tarde'],['easy','✦ Fácil','Aún más tarde'],['master','★ Me la sé','No mostrar más']];
 return '<div class="gl-rating-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,112px),1fr));gap:8px;margin-top:12px">'+ratings.map(([k,label,sub])=>'<button type="button" class="btn '+(k==='again'?'btn-plain':k==='master'?'btn-soft':'btn-plain')+'" data-gl-action="rate-'+k+'" data-gl-id="" '+(!correct&&['easy','master'].includes(k)?'disabled title="Primero acierta la regla"':'')+' style="white-space:normal;min-height:70px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;'+(k==='again'?'background:#faeeee;color:#a05258;':k==='master'?'background:#e1efe4;':'')+'"><strong>'+label+'</strong><small style="font-weight:400">'+sub+'</small></button>').join('')+'</div>';
}
function glStart(rows){if(!rows.length)return toast('No hay lecciones disponibles.');glRun={rows:[...rows],i:0,score:0,answer:null,options:[]};glPrepare();render()}
function glPrepare(){const x=glRun.rows[glRun.i];glRun.answer=null;glRun.options=x?shuffle([x[10],...x[11]]):[]}
document.addEventListener('input',ev=>{if(ev.target.id==='glSearch'){glQuery=ev.target.value;const e=document.getElementById('glResults');if(e)e.innerHTML=glResults(glFiltered())}});
document.addEventListener('change',ev=>{if(ev.target.id==='glLevel'){glLevel=ev.target.value;render()}if(ev.target.id==='glCategory'){glCategory=ev.target.value;render()}});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-gl-action]'),a=ev.target.closest('[data-gl-answer]');if(!b&&!a)return;if(page!=='grammar-library')return;if(glRun?.unit||b?.dataset.glAction==='unit')return glUnitEvent(b,a);if(a&&glRun&&glRun.answer===null){const r=glRun,x=r.rows[r.i],i=Number(a.dataset.glAnswer),correct=r.options[i]===x[10];r.answer=i;r.score+=Number(correct);const st=glStore()[x[0]]||{};glStore()[x[0]]={...st,seen:(st.seen||0)+1,correct:(st.correct||0)+Number(correct),...(!correct?{due:Date.now()+300000,lastRating:'again',archived:false}:{})};const activity=todayActivity();activity.reviews++;activity.correct=(activity.correct||0)+Number(correct);save();render();return}if(!b)return;const id=b.dataset.glId,act=b.dataset.glAction;if(act==='open'){glOpen=id==='inte'?'v2':id;glRun=null;render();window.scrollTo(0,0)}else if(act==='back'){glOpen='';glRun=null;render()}else if(act==='star'||act==='read'){const st=glStatus(id);glStore()[id]={...st,[act]:!st[act]};if(act==='star'&&typeof SP_GRAMMAR_MAP!=='undefined'&&db.settings.spraktips){for(const [i,target] of Object.entries(SP_GRAMMAR_MAP))if(target===id)delete db.settings.spraktips[i]}save();render()}else if(act==='practice'){glStart(GL.filter(x=>x[0]===id||(id==='v2'&&x[0]==='inte')||(id==='personal'&&GL_PRONOUN_IDS.includes(x[0]))))}else if(act==='practice-one'){glStart(GL.filter(x=>x[0]===id))}else if(act==='mixed'){const rows=glDueRows(glFiltered());if(!rows.length)return toast('No tienes reglas pendientes ahora. Puedes practicar una ficha desde la biblioteca.');glStart(rows.slice(0,10))}else if(act==='restore'){const st=glStatus(id);glStore()[id]={...st,archived:false,due:Date.now()};save();render()}else if(act.startsWith('rate-')&&glRun&&glRun.answer!==null){const r=glRun,x=r.rows[r.i],rating=act.slice(5),correct=r.options[r.answer]===x[10];if(!['again','hard','good','easy','master'].includes(rating)||(!correct&&['easy','master'].includes(rating)))return;glStore()[x[0]]=glSchedule(glStatus(x[0]),!correct&&rating==='good'?'again':rating);r.i++;glPrepare();save();render()}});

// Each row selects a bilingual example, the missing expression and two alternatives.
// Derive exercises from the existing banks. Keys are stable across sessions.
function glExtraPractice(id){
 const result=[];
 const order=window.SVEKO_ORDER_BANK?.levels||{};
 const grammar=window.SVEKO_GRAMMAR_BANK?.levels||{};
 const add=(source,answer,wrong,why)=>{
  if(!source?.sentence.includes(answer))return;
  result.push({key:id,prompt:source.sentence.replace(answer,'_____'),answer,wrong,hint:source.translation,why});
 };
 const biff='En la bisats, el satsadverbial va antes de V1.';
 const v2='El fundament ocupa la primera posición. Después vienen V1 y el sujeto.';
 const indirect='Dentro de la bisats, el sujeto va antes de V1.';
 const groups={
  biff:[['A2',1,['inte mår','inte kan','inte går','inte arbetar','inte har','inte är','aldrig dricker','ofta läser','inte känner','inte behöver'],biff],
        ['A2',11,['lagar jag','tar vi','stannar jag','kan vi','kan du','går vi','går jag','börjar vi','tvättar vi','åker vi'],v2]],
  v2:[['A1',1,['pluggar jag','läser hon','arbetar min syster','går vi','äter vi','bor min kompis','ska vi','vill jag','cyklar jag'],v2],['A1',18,['dricker inte','arbetar inte','kan inte','brukar ofta','är alltid','vill inte'],'En estos ejemplos el satsadverbial sigue a V1.']],
  questions:[['A1',10,['heter din lärare','bor din mamma','börjar din lektion','studerar du','mår du','Kan du','Vill du','Bor ni'],'En esta pregunta directa, V1 precede al sujeto.']],
  indirect:[['A2',31,['min jacka ligger','filmen börjar','jag vill','tåget är','vi ska','närmaste apotek ligger','läkaren kommer','du brukar'],indirect]]
 };
 for(const [level,start,chunks,why] of groups[id]||[]){
  chunks.forEach((chunk,i)=>{
   const src=order[level]?.find(x=>x.id===level.toLowerCase()+'-o'+String(start+i).padStart(3,'0'));
   if(id==='biff'&&i===0)return;
   const parts=chunk.split(' '),verb=id==='indirect'?parts.pop():parts.shift(),other=parts.join(' ');
   const reversed=id==='indirect'?verb+' '+other:other+' '+verb.toLowerCase();
   const swap=/^[A-Z]/.test(verb)?reversed[0].toUpperCase()+reversed.slice(1):reversed;
   const infinitive=word=>({är:'vara',har:'ha',kan:'kunna',ska:'skola',går:'gå',vill:'vilja',tar:'ta',bor:'bo',mår:'må',heter:'heta',läser:'läsa',dricker:'dricka',ligger:'ligga',kommer:'komma',vet:'veta',känner:'känna',behöver:'behöva',äter:'äta',åker:'åka',säger:'säga'})[word.toLowerCase()]||word.slice(0,-1);
   const lemma=infinitive(verb);
   const bad=id==='biff'&&start===1?verb+' '+infinitive(other):id==='indirect'?other+' '+lemma:(/^[A-Z]/.test(verb)?lemma[0].toUpperCase()+lemma.slice(1):lemma)+' '+other;
   add(src,chunk,[swap,bad],why);
  });
 }
 const sets={
  indirect:['A2','78 79 153','var när varför'],
  questions:['A1','18 19 20 21 22 23 24 115','Var När Vem Varför Hur Vad'],
  satstyper:['A1','19 20 21 23 24 66 67 68 69 116','Vad Vem Hur Varför När'],
  imperative:['A1','66 67 68 69 116',''],uppmaningar:['A1','66 67 68 69 116',''],
  noun:['A1','35 36 37 38 99 100','en ett den'],
  nounforms:['A2','34 35 36 37 38 39 40 41 132 133 134 135',''],
  definite:['A1','39 40 41 42 43 44 101 102',''],
  adj:['A1','52 53 54 55 56 57 58 60 107 108 109 111 112',''],
  adjdef:['A2','42 43 44 51 53 54 55 56',''],
  comparison:['A2','57 58 59 60 61 62 63 64 141 142 143 144',''],
  place:['A2','100 101 102 103 104 105 106 107 164 165 166 167','hem hemma hit här dit där'],
  preptime:['A2','110 118 168 169 170 171 172 173','i om på för'],
  preploc:['A1','76 77 122','i på från till'],
  subj:['A2','70 71 72 73 74','när medan innan om eftersom'],
  coord:['A2','76 115 116 162 163','men utan både varken'],
  cause:['A2','70 77 151 152','eftersom därför för'],
  opinions:['A2','178 179 180','tycker tänker tror'],
  how:['A1','21 22 25 26','När Hur Vad'],
  modal:['A1','61 62 63 64 113 114',''],
  present:['A1','1 2 3 4 5 6 7 8 9 10 11 12 87 88 89',''],
  past:['A2','1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26',''],
  groups:['A2','121 122 123 124 125 126 127 128 129 130',''],
  reciprocal:['A2','93 158 159','varandra sig ses'],
  future:['A2','27 28','ska tänker kommer att'],
  frequency:['A2','117 119 174','varje varannan på'],
  time:['A2','175 176 177','i om på för'],
  take:['A2','181 182','ta har tar'],
  goodat:['A2','183','i på av']
 };
 const families=[
 'Lyssna Lyssnar Lyssnade','Skriv Skriver Skriva','Kom Kommer Komma','Tala Talar Talade','Stäng Stänger Stänga',
 'röd rött röda','stor stort stora','liten litet små lilla','gul gult gula','dyr dyrt dyra','intressant intressanta intressantare','ny nytt nya',
 'bok böcker böckerna','barn barnen barnet','vän vänner vännerna','fönster fönstren fönstret','bil bilar bilarna','tidning tidningar tidningarna','äpple äpplen äpplena','nyckel nycklar nycklarna',
 'Bilarna Bilar Bilen','Böckerna Böcker Boken','Husen Hus Huset','Barnen Barn Barnet','Äpplena Äpplen Äpplet','Nycklarna Nycklar Nyckeln',
 'Katten Katt Katter','Äpplet Äpple Äpplen','Boken Bok Böcker','Rummet Rum Rummen','Väskan Väska Väskor','Jobbet Jobb Jobben','Läraren Lärare Lärarna','Fönstret Fönster Fönstren',
 'stor större störst största','liten mindre minst minsta','bra bättre bäst bästa','gammal äldre äldst äldsta','billig billigare billigast','lång längre längst','ung yngre yngst','dålig sämre sämst sämsta',
 'arbetar arbetade arbetat','bor bodde bott','går gick gått','får fick fått','kommer kom kommit','äter åt ätit','dricker drack druckit','skriver skrev skrivit','köper köpte köpt','ringer ringde ringt','är var varit','har hade haft','gör gjorde gjort','ser såg sett','sover sov sovit sova','springer sprang sprungit','tar tog tagit','sitter satt suttit','ger gav gett','springer sprang sprungit','väljer valde valt','läser läste läst','träffar träffade träffat','glömmer glömde glömt','lär lära lärt','reser resa rest','pratar prata pratat','förstår förstå förstått',
 'Vart Var Varifrån','framme fram hem','inne in ute ut','ses ser sett'
 ].map(t=>t.split(' '));
 if(sets[id]){
  const [level,nums,pool]=sets[id];
  for(const num of nums.split(' ')){
   const src=grammar[level]?.find(x=>x.id===level.toLowerCase()+'-g'+num.padStart(3,'0'));
   if(!src)continue;
   const answer=src.answer;
   const family=['indirect','questions','satstyper','how'].includes(id)&&!['Lyssna','Skriv','Kom','Tala','Stäng'].includes(answer)?null:families.find(f=>f.includes(answer));
   const custom={ 'a2-g027':['skulle ha','ska att'],'a2-g028':['tänka','tänkte att'],'a2-g179':['tänka','tänkt'],'a2-g077':['Eftersom','För att'],'a2-g152':['eftersom','för att'],'a2-g070':['därför','trots'],'a2-g151':['därför','på grund av'],'a2-g164':['fram','hit'],'a2-g165':['framme','här'],'a2-g166':['ut','in'],'a2-g167':['ute','inne'],'a2-g117':['bruka','brukat'],'a2-g163':['Både','Bådas'],'a2-g051':['svart','svartare än'],'a1-g035':['ett','det'],'a1-g036':['en','den'],'a1-g037':['ett','det'],'a1-g038':['en','den'],'a1-g099':['en','den'],'a1-g100':['ett','det']};
   const wrong=custom[src.id]||(family||pool.split(' ')).filter(t=>t&&t.toLowerCase()!==answer.toLowerCase()).slice(0,2).map(t=>/^[A-Z]/.test(answer)?t[0].toUpperCase()+t.slice(1):t);
   if(wrong.length===2&&src.sentence.includes('_____'))result.push({key:id,prompt:src.sentence.replace(/ +([.?!)])/g,'$1'),answer,wrong,hint:src.translation,why:src.why});
  }
 }
 // Additional contrasts for lessons without a dedicated bank topic.
 const contrasts={
  biff:['Jag vet att hon _ komma.|inte vill|vill inte|inte vilja|Sé que ella no quiere venir.','Eftersom det regnar _ inne.|äter vi|vi äter|äta vi|Como llueve, comemos dentro.'],
  utrop:['Vad _!|roligt|roliga|rolig|¡Qué divertido!','Så _!|fint|fina|fin|¡Qué bonito!','Vilken _ dag!|fin|fint|fina|¡Qué día tan bonito!','Vilket _ hus du har!|fint|fin|fina|¡Qué casa tan bonita tienes!','Vilka _ hus!|fina|fin|fint|¡Qué casas tan bonitas!'],
  indirect:['Vet du _ kan komma?|ifall hon|hon ifall|om att hon|¿Sabes si puede venir?','Jag undrar varför _ kommer.|hon inte|inte hon|hon att|Me pregunto por qué no viene.','Jag undrar vem _ ringer.|du|du som|dig|Me pregunto a quién llamas.','Vet du _ här?|vem som bor|vem bor|vem som bo|¿Sabes quién vive aquí?','Hon frågar _ tåget går.|när|om när|att när|Pregunta cuándo sale el tren.','Jag undrar _ bussen inte kommer.|varför|att varför|varför att|Me pregunto por qué no viene.'],
  uppmaningar:['_ dit!|Gå inte|Går inte|Gå att|¡No vayas allí!','_ mig i kväll!|Ring|Ringer|Ringa|¡Llámame esta noche!','_ fönstret!|Stäng inte|Stänger inte|Stänga inte|¡No cierres la ventana!'],
  bare:['Vi åker _ till skolan.|buss|en bussen|ett buss|Vamos al colegio en autobús.','Hon är _ .|läkare|en läkaren|ett läkare|Es médica.','Min mamma är _ .|lärare|en läraren|ett lärare|Mi madre es profesora.','Jag är _ .|student|ett student|en studenten|Soy estudiante.','Vi åker _ till jobbet.|tåg|en tåg|ett tåget|Vamos al trabajo en tren.'],
  gen:['Det är _ bok.|Eriks|Erik|Erik är|Es el libro de Erik.','_ bil är ny.|Annas|Anna|Anna är|El coche de Anna es nuevo.','Det är Annas _.|bok|boken|en bok|Es el libro de Anna.','Jag ser Eriks _.|hus|huset|ett hus|Veo la casa de Erik.'],
  att:['Hon gillar _ promenera.|att|på att|för att|Le gusta pasear.','Jag vill _ svenska.|lära mig|att lära mig|lär mig|Quiero aprender sueco.','Jag är bra på _ läsa.|att|för att|om|Se me da bien leer.','Vi måste _ mat.|köpa|att köpa|köpt|Tenemos que comprar comida.'],
  passive:['Boken _ i går.|lästes|läst|läses|El libro se leyó ayer.','Breven har _.|skickats|skickades|skickas|Se han enviado las cartas.','Dörren ska _ nu.|stängas|stängdes|stängs|La puerta debe cerrarse ahora.','Fönstret är _.|stängt|stängda|stängs|La ventana está cerrada.'],
  conditional:['Om jag _ tid skulle jag resa.|hade|haft|ha|Si tuviera tiempo, viajaría.','Jag skulle _ ha te.|vilja|vill|ville|Querría té.','Om jag kunde _ jag komma.|skulle|ska att|skulle att|Si pudiera, vendría.','Jag skulle gärna _ svenska.|lära mig|lär mig|lärde mig|Me gustaría aprender sueco.'],
  particles:['Hon tar _ sig jackan.|på|upp|ut|Se pone la chaqueta.','Hon tar _ sig skorna.|av|på|upp|Se quita los zapatos.','Renate äter _ maten.|upp|av sig|på sig|Renate se acaba la comida.','Jag vill _ tidigt.|stiga upp|upp stiga|stiger upp|Quiero levantarme temprano.'],
  transitive:['Jag _ boken på bordet.|lägger|ligger|ligga|Pongo el libro en la mesa.','Glaset _ på bordet.|står|ställer|ställa|El vaso está sobre la mesa.','Jag _ glaset på bordet.|ställer|står|stå|Pongo el vaso sobre la mesa.','Hon _ på stolen.|sitter|sätter|sätta|Está sentada en la silla.'],
  adverbadj:['Hon sjunger _.|vackert|vacker|vackra|Canta de maravilla.','Hon är _.|snabb|snabbt|snabba|Ella es rápida.','De springer _.|snabbt|snabba|snabb|Corren rápido.','Han talar _.|tydligt|tydlig|tydliga|Habla con claridad.','De är _.|snabba|snabbt|snabb|Son rápidos.'],
  before:['_ bodde jag i stan.|Förr|Före|Förr än|Antes vivía en la ciudad.','Vi ses _ mötet.|före|förr|för att|Nos vemos antes de la reunión.','Jag duschar _ jag går till jobbet.|innan|förr|före att|Me ducho antes de ir a trabajar.','Ring mig _ du kommer hem.|innan|före|förr|Llámame antes de llegar a casa.'],
  numbers:['Det är den _ april.|fjärde|fyra|fyran|Es el cuatro de abril.','Klockan är halv _.|åtta|åttonde|åttan|Son las siete y media.','Det är den _ maj.|första|ett|en|Es el uno de mayo.','Hon bor på _ våningen.|andra|två|tvåan|Vive en la segunda planta.','Det är den _ juni.|sjätte|sex|sexan|Es el seis de junio.'],
  short:['Läser du? Ja, det _ jag.|gör|är|har|¿Lees? Sí.','Är du trött? Ja, det _ jag.|är|gör|har|¿Estás cansada? Sí.','Har du ätit? Ja, det _ jag.|har|gör|är|¿Has comido? Sí.','Vill du resa? Ja, det _ jag.|vill|gör|har|¿Quieres viajar? Sí.'],
  similar:['Vi har _ åsikter.|olika|olikt|annorlunda än|Tenemos opiniones diferentes.','De är _ varandra.|lika|lik|likt|Se parecen.','Hon är _ sin mamma.|lik|likt|lika|Se parece a su madre.','Vi har _ bok.|samma|samt|samma en|Tenemos el mismo libro.'],
  goodat:['Hon är bra _ att förklara.|på|i|till|Se le da bien explicar.','Hon är bra på _ laga mat.|att|för att|på|Se le da bien cocinar.','Jag är dålig på _ simma.|att|i|på|Se me da mal nadar.'],
  'kan-far':['Jag _ simma. (habilidad)|kan|får|måste|Sé nadar.','_ du spela piano? (habilidad)|Kan|Får|Ska|¿Sabes tocar el piano?','Man _ inte röka här. (prohibición)|får|vill|behöver|Está prohibido fumar aquí.','_ jag gå hem? (permiso)|Får|Vill|Måste|¿Tengo permiso para irme a casa?'],
  lagom:['Jackan är _ liten.|för|tillräckligt|lagom|La chaqueta es demasiado pequeña.','Är rummet _ stort?|tillräckligt|för|aldrig|¿Es la habitación suficientemente grande?','Kaffet är _ varmt.|lagom|för|alldeles för|El café está a la temperatura justa.','Jackan är lagom _.|stor|stort|stora|La chaqueta es de la talla justa.'],
  take:['Jag har _ mig min bok.|med|till|av|Llevo mi libro conmigo.','Ta med _ nycklarna!|dig|sig|mig själv|¡Llévate las llaves!'],
  future:['I morgon kommer vi _ resa.|att|ska|för att|Mañana viajaremos.'],
  opinions:['Jag _ på dig.|tänker|tycker|anser|Pienso en ti.']
 };
 for(const line of contrasts[id]||[]){
  const [sentence,answer,a,b,hint]=line.split('|');
  result.push({key:id,prompt:sentence.replace('_','_____').replace(' .','.'),answer,wrong:[a,b],hint,why:id==='biff'&&answer==='äter vi'?v2:GL.find(x=>x[0]===id)[4]});
 }
 return result;
}

const GL_UNIT_GAPS={
 satstyper:['0|Du läser|Du läsa|Du läst','2|läser du|du läser|läsa du','3|Läs|Läser|Läste'],
 uppmaningar:['0|Öppna|Öppnar|Öppnade','1|inte|ingen|inget','2|Läs|Läser|Läste'],
 utrop:['2|Vilken|Vilket|Vilka','3|Vilket|Vilken|Vilka','4|Vilka|Vilken|Vilket'],
 v2:['1|läser jag|jag läser|läsa jag'],inte:['0|läser inte|inte läser|läsa inte'],
 questions:['0|bor du|du bor|bo du'],biff:['0|inte mår|mår inte|inte må'],
 indirect:['0|tåget går|går tåget|tåget gå'],noun:['0|En|Ett|Ettan'],
 nounforms:['1|äpplena|äpplarna|äpplorna'],definite:['0|Hunden|Hundet|Hunda'],
 bare:['1|buss|en bussen|ett buss'],gen:['0|Annas|Anna|Anna’s'],
 present:['0|arbetar|arbeta|arbetat'],groups:['2|skrev|skrivde|skrivit'],
 past:['1|ätit|åt|äta'],future:['0|flytta|flyttar|flyttat'],
 modal:['0|lära|lär|lärt'],att:['0|för att|för på|att för'],
 imperative:['1|Gå|Går|Gick'],reciprocal:['0|varandra|varandras|sig själva','1|pussas|pussades|pussats'],
 passive:['0|stängs|stängt|stängts'],conditional:['0|skulle jag|jag skulle|jag ska'],
 particles:['0|upp|ut|in'],transitive:['1|ligger|lägger|lägga'],
 adj:['1|litet|liten|små'],adjdef:['1|röda|röd|rött'],
 comparison:['0|större|störst|stor'],adverbadj:['1|snabbt|snabb|snabba'],
 personal:['0|henne|hon|hennes','1|oss|vi|vår'],
 poss:['1|Vårt|Vår|Våra','3|mina|min|mitt'],
 reflexive:['1|sitt|sin|sina','5|hennes|sin|sitt'],
 reflexverbs:['0|sig|mig|dig','1|dig|sig|er','2|er|dig|oss','3|mig|sig|oss'],
 indef:['0|några|någon|något','1|inga|ingen|inget'],
 demonstrative:['1|Dessa|Denna|Detta'],relative:['1|där|som|vars','0|som|där|vars'],
 both:['1|både|båda|bägge'],place:['2|Varifrån|Vart|Varför'],
 time:['1|börjar kursen|kursen börjar|börja kursen'],frequency:['1|på|till|om'],
 before:['1|innan|före|förr'],how:['0|länge|många|ofta'],
 preploc:['1|till|från|hos'],preptime:['0|i|om|för'],
 coord:['1|utan|både|för att'],cause:['1|går jag|jag går|gå jag'],
 subj:['1|trots att|före|därför'],numbers:['0|tredje|tre|tretton'],
 opinions:['6|tycker om|tror på|tycker att'],take:['0|med|av|emot'],
 short:['1|kan|gör|är'],similar:['1|annorlunda|olika som|annan'],
 goodat:['1|på|för|av'],'kan-far':['2|Får|Måste|Vill'],
 lagom:['3|stort|stor|stora']
};
function glUnitQuestions(id,all=false){
 const pron=GL_PRONOUN_IDS.includes(id);
 const ids=pron?GL_PRONOUN_IDS:id==='v2'?['v2','inte']:[id];
 const items=[];
 for(const key of ids){
  const x=GL.find(y=>y[0]===key);
  items.push({key,prompt:x[9],answer:x[10],wrong:x[11],why:x[4]});
  const gaps=GL_UNIT_GAPS[key].map(line=>{
   const [i,answer,...wrong]=line.split('|');
   return {key,prompt:x[6][i].replace(answer,'_____'),answer,wrong,hint:x[7][i],why:x[4]};
  });
  items.push(...(pron&&!all?shuffle(gaps).slice(0,1):gaps));
 }
 if(pron){
  items.push(
   {key:'indef',prompt:'Jag vill inte ha _____ bil.',answer:'någon',wrong:['något','några'],why:'Bil es en-ord.'},
   {key:'indef',prompt:'Hon säger att hon _____ bil.',answer:'inte har någon',wrong:['har inte någon','inte har något'],why:'En la bisats, inte va antes de har. Bil es en-ord.'},
   {key:'relative',prompt:'Jag har en granne _____ son bor här.',answer:'vars',wrong:['som','där'],why:'Vars indica posesión.'},
   {key:'personal',prompt:'Var är huset? Jag ser _____.',answer:'det',wrong:['den','de'],why:'Ett hus se retoma con det.'},
   {key:'indef',prompt:'Har du pennor? Ja, jag har _____.',answer:'några',wrong:['någon','något'],why:'Några sustituye a pennor, que está en plural.'},
   {key:'relative',prompt:'Jag har en vän som _____ kött.',answer:'inte äter',wrong:['äter inte','inte äta'],why:'Som introduce una subordinada. Inte precede al verbo conjugado.'},
   {key:'relative',prompt:'Boken _____ jag läser är bra.',answer:'Se puede usar som u omitirlo',wrong:['solo som','solo där'],why:'Jag es el sujeto. Som representa el objeto y puede omitirse.',solution:'Boken (som) jag läser är bra.'});
 }
 const extra={
 questions:[['_____ inte läsa? (ja/nej)','Vill du','Du vill','Vill att du','V1 va antes del sujeto y después va inte.'],['Vem _____ läsa?','vill','vill vem','vilja','Vem ya es el sujeto.']],
 indirect:[['Jag undrar _____ du kommer. (si)','om','att','som','Om e ifall introducen preguntas indirectas de sí o no.'],['Jag undrar vem _____ kommer.','som','om','att','Vem es el sujeto de la bisats.']],
 biff:[['När jag kommer hem _____ mat.','lagar jag','jag lagar','laga jag','La bisats ocupa el fundament. El verbo conjugado viene justo después.'],['Jag har en vän som _____ fisk.','inte äter','äter inte','inte äta','En una relativa bisats, inte va delante del verbo conjugado.']]
 };
 for(const [prompt,answer,a,b,why] of extra[id]||[])items.push({key:id,prompt,answer,wrong:[a,b],why});
 const known=new Set(items.map(q=>q.prompt.split(' (')[0]));
 for(const q of glExtraPractice(id)){
  const signature=q.prompt.split(' (')[0];
  if(known.has(signature))continue;
  known.add(signature);items.push(q);
 }
 if(id==='noun'){
  for(const q of items)q.wrong=[q.answer==='En'?'Ett':q.answer==='en'?'ett':'en'];
  items.push(...glGenusQuestions());
 }
 if(typeof a2Review==='function')items.push(...a2Review(id));
 if(id==='preploc')items.push(...glSpatialPractice());
 if(id==='modal')items.push(...glModalPractice());
 if(id==='present')items.push(...glPresentPractice());
 if(id==='nounforms')items.push(...glFormsQuestions());
 return shuffle(items);
}
function glUnitFeedback(q,correct){
 const mark=word=>'<mark style="background:#c9e8d9;color:#164c40;border-radius:4px;padding:1px 4px;font-weight:700">'+glE(word)+'</mark>';
 const tips={
  personal:{dem:'Después de på, de cambia a dem.',henne:'La forma de objeto de hon es henne.',oss:'Después de på, vi cambia a oss.',det:'Ett hus → det.'},
  poss:{Mina:'Skor está en plural → mina.',Vårt:'Ett rum → vårt.',mina:'Pennorna está en plural → mina.'},
  reflexive:{sin:'Hon lee su propio libro. En bok → sin bok.',sitt:'Han lleva su propio paraguas. Ett paraply → sitt paraply.'},
  reflexverbs:{oss:'Vi → oss. Nos acostamos.',sig:'Daniel → sig. Se siente enfermo.',dig:'Du → dig. Te quitas la ropa.',er:'Ni → er. Os sentáis.',mig:'Jag → mig. Me concentro.'},
  indef:{inga:'Usa inga para negar un sustantivo en plural.',några:q.prompt.startsWith('Har du pennor')?'Några sustituye a pennor, en plural.':'Frågor es plural → några.'},
  demonstrative:{Det:'Ett äpple → det här äpplet.',Dessa:'Dessa va con el plural sin artículo → dessa böcker.'},
  relative:{som:'Som es el sujeto de la relativa. Aquí es obligatorio.',där:'Där equivale a «donde». Indica el lugar en el que vivimos.','inte äter':'En la subordinada, inte va delante de äter.'},
  both:{Båda:'Båda två significa «los dos».',både:'Både … och une dos cosas que te gustan.'},
  reciprocal:{ses:'Vi ses significa «nos vemos».',varandra:'Varandra significa «el uno al otro».',pussas:'La terminación -s expresa que se besan mutuamente.'}
 };
 const status='<div role="status" style="margin:14px 0;font-weight:400;line-height:1.5"><b>'+(correct?'✓ Rätt!':'Revisa la respuesta')+'</b>';
 if(q.key==='reflexive'&&q.answer==='hennes'){
  return status+'<div class="gl-audit-cards" style="margin-top:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))">'+
   '<div class="gl-audit-card"><b>¿Quiénes van al cine?</b><p lang="sv">Åsa och '+mark('hennes')+' pojkvän går på bio.</p>Åsa y su novio forman el sujeto.</div>'+
   '<div class="gl-audit-card"><b>¿Con quién va Åsa?</b><p lang="sv">Åsa går på bio med '+mark('sin')+' pojkvän.</p>Solo Åsa es el sujeto. Sin se refiere a ella.</div></div></div>';
 }
 const tip=q.key==='utrop'&&/^(Vad|Så) /.test(q.prompt)?'En esta exclamación breve se usa la forma de ett.':tips[q.key]?.[q.answer]||q.why;
 const sentence=q.solution?glE(q.solution):q.prompt.split('_____').map(glE).join(mark(q.answer));
 const rule=q.formNote?'<strong>'+glE(q.formNote[0])+'</strong>'+q.formNote.slice(1).filter(Boolean).map(line=>'<div>'+glE(line)+'</div>').join(''):tip.length>145?'<details><summary>Ver la regla</summary>'+glE(tip)+'</details>':glE(tip);
 return status+'<div class="gl-audit-card" style="margin-top:8px"><div lang="sv" style="margin-bottom:5px">'+sentence+'</div>'+rule+'</div></div>';
}
function glUnitKey(q){return q.key+'|'+q.prompt}
function glUnitState(q){return db.settings.grammarUnitReviews?.[glUnitKey(q)]||{}}
function glUnitQueue(unit,now=Date.now()){
 const candidates=glUnitQuestions(unit,true);
 const available=candidates.filter(q=>!glUnitState(q).archived&&!(glUnitState(q).due>now));
 const due=q=>glUnitState(q).due||Infinity;
 if(!GL_PRONOUN_IDS.includes(unit))return available.sort((a,b)=>due(a)-due(b));
 const selected=new Set(glUnitQuestions(unit).map(glUnitKey));
 return available.sort((a,b)=>due(a)-due(b)||Number(selected.has(glUnitKey(b)))-Number(selected.has(glUnitKey(a)))).slice(0,22);
}
function glUnitRatings(q,correct){
 const labels={again:'Otra vez · 5 min',hard:'Difícil · 30 min',good:'Bien',easy:'Fácil',master:'Me la sé'};
 return (q.rating?'<p>Valoración guardada · '+labels[q.rating]+'</p>':'')+(correct?glRatingButtons(true):glRatingButtons(false).replace('data-gl-action="rate-good"','data-gl-action="rate-good" disabled'));
}
function glUnitPage(head){
 const r=glRun,q=r.rows[r.i],close=glButton('','return','‹ Volver a la unidad');
 const card=html=>head+'<section class="card gl-lesson"><div class="gl-actions">'+close+(r.i>0?glButton('','prev','← Anterior'):'')+'</div>'+html+'</section>';
 if(!r.rows.length){
  const pool=glUnitQuestions(r.unit,true),next=Math.min(...pool.map(t=>glUnitState(t).due||Infinity));
  return card('<h2>Estás al día</h2>'+(isFinite(next)?'<p>Próximo repaso en '+Math.max(1,Math.ceil((next-Date.now())/60000))+' min.</p>':'')+glButton(r.unit,'unit','Comprobar pendientes')+(pool.some(t=>glUnitState(t).archived)?glButton(r.unit,'recover-unit','Recuperar las que me sé'):''));
 }
 if(!q)return card('<h2>'+r.score+' / '+r.rows.length+' correctas</h2><div class="gl-actions">'+(r.misses.length?glButton('','retry','Repetir fallos ('+r.misses.length+')','btn btn-dark'):'')+glButton(r.unit,'unit','Repasar de nuevo')+'</div>');
 const done=r.answer!==null;
 const options=r.options.map((o,i)=>'<button type="button" data-gl-answer="'+i+'" class="gl-choice '+(done?(o===q.answer?'right':i===r.answer?'wrong':''):'')+'" '+(done?'disabled':'')+'>'+glE(o)+'</button>').join('');
 const feedback=done?glUnitFeedback(q,r.options[r.answer]===q.answer)+glUnitRatings(q,r.options[r.answer]===q.answer)+glButton('','next',r.i+1===r.rows.length?'Ver resultado':'Siguiente →','btn btn-dark'):'';
 return card('<p class="eyebrow">'+glE(GL_PRONOUN_IDS.includes(r.unit)?'Pronomen':GL.find(x=>x[0]===r.unit)[3])+' · '+(r.i+1)+' / '+r.rows.length+'</p><h2 lang="sv">'+glE(q.prompt)+'</h2>'+(q.hint?'<p>'+glE(q.hint)+'</p>':'')+'<div class="gl-options">'+options+'</div>'+feedback);
}
function glUnitEvent(b,a){
 const action=b?.dataset.glAction;
 if(action==='return'){glRun=null;render();window.scrollTo(0,0);return}
 if(action==='recover-unit'){
  for(const item of glUnitQuestions(glRun.unit,true))if(glUnitState(item).archived)delete db.settings.grammarUnitReviews[glUnitKey(item)];
  save();
 }
 if(action==='unit'||action==='retry'||action==='recover-unit'){
  const unit=action==='retry'?glRun.unit:b.dataset.glId;
  const rows=action==='retry'?shuffle(glRun.misses.map(({choice,order,rating,before,...question})=>question)):glUnitQueue(unit);
  glRun={unit,rows,misses:[],i:0,score:0,answer:null};
 }else if(a&&glRun.answer===null){
  const r=glRun,q=r.rows[r.i];
  r.answer=q.choice=Number(a.dataset.glAnswer);
  const correct=r.options[r.answer]===q.answer;
  if(correct)r.score++;else r.misses.push(q);
  const activity=todayActivity();activity.reviews++;activity.correct=(activity.correct||0)+Number(correct);
  save();render();return;
 }else if(action==='prev'&&glRun.i>0)glRun.i--;
 else if(action?.startsWith('rate-')&&glRun.answer!==null){
  const r=glRun,item=r.rows[r.i],rating=action.slice(5);
  const correct=r.options[r.answer]===item.answer;
  if(!['again','hard','good','easy','master'].includes(rating)||(!correct&&['easy','master'].includes(rating)))return;
  item.before??={...glUnitState(item)};
  item.rating=!correct&&rating==='good'?'again':rating;
  db.settings.grammarUnitReviews??={};
  db.settings.grammarUnitReviews[glUnitKey(item)]=glSchedule(item.before,item.rating);
  save();r.i++;
 }else if(action==='next'&&glRun.answer!==null)glRun.i++;
 else return;
 const q=glRun.rows[glRun.i];
 glRun.answer=q?.choice??null;
 glRun.options=q?(q.order??=shuffle([q.answer,...q.wrong])):[];
 render();window.scrollTo(0,0);
}

// Shared visual language for the A2 lessons. Keep existing progress and review IDs.
const a2Children={bare:'definite',take:'particles'};
const a2Refs={
satstyper:'TB 267–270 · Gastón A2.1, PDF 36–40',biff:'TB 268–269 · Gastón A2.1, PDF 40',indirect:'TB 268–269',
definite:'TB 275–276 · Gastón A2.1, PDF 23–24',bare:'TB 275',gen:'TB 275 · Gastón A2.2, PDF 65',
groups:'TB 270 · Gastón A2.1, PDF 69 y esquema de conjugación',past:'TB 272 · Gastón A2.1, PDF 73–74',future:'TB 272 · Gastón A2.2, PDF 22–23',
att:'TB 268 y 271',particles:'TB 104 · Gastón A2.2, PDF 18',adjdef:'TB 277–278 · Gastón A2.2, PDF 65',comparison:'TB 278–279 · Gastón A2.2, PDF 34',
adverbadj:'TB 279 · Gastón A2.2, PDF 33 y 109',place:'TB 282',time:'TB 284 · Gastón A2.2, PDF 23',frequency:'TB 235 y 283–284 · Gastón A2.2, PDF 92',before:'TB 268 y 284',preptime:'TB 283',
coord:'TB 267',cause:'TB 267–268',opinions:'Gastón A2.1, PDF 53',short:'TB 235–236 y 270 · Gastón A2.2, PDF 93–94'
};
const a2Style=`<style>
.a232{line-height:1.55;min-width:0}
.a232 h3{margin:1.15em 0 .55em}
.a232 .ag,.a232 .trees{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px;margin:12px 0}
.a232 .ac,.a232 .tree,.a232 .at{border:1px solid #dfe7df;border-radius:14px;min-width:0;overflow:hidden}
.a232 .ac>header{background:#e2f2eb;color:#20564a;padding:10px 12px;font-weight:750}
.a232 .ac:nth-child(2)>header{background:#e9edfc;color:#345785}
.a232 .ac:nth-child(3)>header{background:#fdf0dc;color:#805425}
.a232 .ac:nth-child(4)>header{background:#f1e9fa;color:#674784}
.a232 .ax{padding:10px 12px;font-size:.95em}
.a232 .ax+.ax{border-top:1px solid #e6ebe7}
.a232 .ax small{display:block;color:#546960;line-height:1.45;margin-top:3px}
.a232 .focus232{color:#155a4e;background:#d6f0e5;border-radius:4px;padding:0 2px;font-weight:750}
.a232 .ac:nth-child(2) .focus232{color:#304f85;background:#e8ecff}
.a232 .at{overflow:auto;margin:10px 0 15px}
.a232 .at table{width:100%;border-collapse:collapse;font-size:.94em}
.a232 .at th,.a232 .at td{text-align:left;padding:9px 11px;vertical-align:middle;border-bottom:1px solid #e5ebe6}
.a232 .at thead th{background:#e4efe9;color:#235249;white-space:nowrap}
.a232 .at tbody th{background:#f5f8f4;color:#235249}
.a232 .at tbody tr:last-child>*{border-bottom:0}
.a232 details.af{margin:8px 0;border:1px solid #dfe7df;padding:11px 14px;border-radius:12px}
.a232 .af>summary{cursor:pointer;color:#24564e;font-weight:750}
.a232 .af[open]>summary{margin-bottom:10px}
.a232 .al{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.a232 .an{background:#edf5ef;border-radius:12px;padding:11px 14px;margin:12px 0}
.a232 .trees{grid-template-columns:repeat(auto-fit,minmax(min(100%,335px),1fr))}
.a232 .tree{position:relative;text-align:center;padding:13px 6px}
.a232 .tree>strong{position:absolute;left:8px;top:11px;background:#edf3ee;padding:4px 8px;border-radius:8px;font-size:13px}
.a232 .tn{display:inline-block;background:var(--pale);color:#1a3531;border-radius:8px;padding:5px 3px;min-width:24%;font-size:clamp(14px,1.7vw,18px)}
.a232 .tn b,.a232 .tn small{color:var(--ink)}
.a232 .tn small{display:block;margin:0;font-size:11px;font-weight:bold}
.a232 .branches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
.a232 .branches i,.a232 .stem{display:block;font-style:normal;font-size:12px;font-weight:bold;color:#566c63}
.a232 .tree svg{width:100%;height:24px;display:block}
.a232 .gl-audit-table,.a232 .gl150-wrap{max-width:100%;overflow:auto}
</style>`;
const a2Trees=[
 ['1','prata|r','−r','prata','prata','prata|de','prata|t','=','+de','+t'],
 ['2a','ring|er','−er','ring','ring|a','ring|de','ring|t','+a','+de','+t'],
 ['2b','köp|er','−er','köp','köp|a','köp|te','köp|t','+a','+te','+t'],
 ['3','bo|r','−r','bo','bo','bo|dde','bo|tt','=','+dde','+tt'],
 ['4a','drick|er','−er','drick','drick|a','dr|a|ck','dr|u|ck|it','+a','i → a','i → u · +it'],
 ['4b','gå|r','−r','gå','gå','|gick','|gått','=','irregular','irregular']
];
function a2Tree([group,pres,cut,imp,...rest]){
 const node=(n,word)=>{
  const [name,ink,pale]=[['Presens','#aa3946','#fbe9ea'],['Imperativ','#963879','#fceaf6'],['Infinitiv','#885418','#fff1d8'],['Preteritum','#354f99','#e9edff'],['Supinum','#14664f','#def5eb']][n];
  return '<div class="tn" style="--ink:'+ink+';--pale:'+pale+'"><small>'+name+'</small><span lang="sv">'+word.split('|').map((s,i)=>i%2?'<b>'+s+'</b>':s).join('')+'</span></div>';
 };
 return '<div class="tree"><strong>Grupp '+group+'</strong>'+node(0,pres)+'<div class="stem">↓ '+cut+'</div>'+node(1,imp)+
 '<svg aria-hidden="true" viewBox="0 0 300 24" preserveAspectRatio="none" fill="none" stroke-width="2" stroke-dasharray="3 2"><path d="M150 0L50 24" stroke="#cf9733"/><path d="M150 0V24" stroke="#7584d6"/><path d="M150 0L250 24" stroke="#429977"/></svg><div class="branches">'+rest.slice(0,3).map((w,i)=>'<div><i>'+rest[i+3]+'</i>'+node(i+2,w)+'</div>').join('')+'</div></div>';
}
function a2Lesson(x){
 const key=x[0];
 const hi=t=>t.replace(/\*([^*]+)\*/g,'<span class="focus232">$1</span>');
 const ex=(sv,es='')=>'<div class="ax"><span lang="sv">'+hi(sv)+'</span>'+(es?'<small>'+es+'</small>':'')+'</div>';
 const grid=(...rows)=>'<div class="ag">'+rows.map(([t,...pairs])=>'<div class="ac"><header>'+t+'</header>'+pairs.map(r=>ex(...r)).join('')+'</div>').join('')+'</div>';
 const fold=(title,html)=>'<details class="af"><summary>'+title+'</summary>'+html+'</details>';
 const links=(...ids)=>'<div class="al">'+ids.map(id=>glButton(id,'open',GL.find(y=>y[0]===id)[3]+' ↗')).join('')+'</div>';
 const note=s=>'<div class="an">'+hi(s)+'</div>';
 const table=([headers,...rows])=>'<div class="at" tabindex="0"><table><thead><tr>'+headers.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([label,...cells])=>'<tr><th scope="row">'+hi(label)+'</th>'+cells.map(c=>'<td>'+hi(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const examples=()=>x[6].map((s,i)=>ex(s,x[7][i])).join('');
 const views={
 definite:()=>'<h3>¿Sabe la otra persona de qué hablas?</h3>'+grid(
 ['Obestämd · primera mención',['Jag såg *en hund*.','Vi un perro.'],['Jag behöver *en penna*.','Necesito un bolígrafo. Cualquiera sirve.']],
 ['Bestämd · ya se identifica',['*Hunden* var liten.','El perro era pequeño.'],['Kan du stänga *dörren*?','¿Puedes cerrar la puerta? Sabemos cuál.']])+
 table([['¿Qué lo identifica?','Svenska','Español'],['El contexto','Vi hyr en lägenhet. *Köket* är stort.','Alquilamos un piso. La cocina es grande.'],['Algo único','*Solen* skiner.','Hace sol.'],['Parte del cuerpo','Jag har ont i *huvudet*.','Me duele la cabeza.'],['Demostrativo','Den här *boken* är ny.','Este libro es nuevo.'],['Ordinal','Det är första *gången*.','Es la primera vez.']])+
 note('Con posesivo o genitivo, el nombre queda en obestämd form.<br>Min *lägenhet* är ljus. · Mi piso es luminoso.<br>Annas *bil* är ny. · El coche de Anna es nuevo.')+
 '<h3>¿Cuándo se omite en o ett?</h3>'+links('bare','adjdef','nounforms'),
 bare:()=>links('definite')+grid(
 ['Categoría',['Hon är *läkare*.','Es médica.'],['Han arbetar som *lärare*.','Trabaja de profesor.']],
 ['Descripción individual',['Hon är *en skicklig läkare*.','Es una médica competente.'],['Han är *en bra lärare*.','Es un buen profesor.']])+
 table([['Sin artículo','Svenska','Español'],['Identidad o afiliación','Hon är *buddhist*.','Es budista.'],['Actividad habitual','Vi åker *buss* till jobbet.','Vamos al trabajo en autobús.'],['Materia o concepto general','Jag gillar *musik*.','Me gusta la música.'],['Cantidad','Vi har *tre barn*.','Tenemos tres hijos.'],['Nästa / samma','*Nästa vecka* gör vi *samma sak*.','La semana que viene hacemos lo mismo.']])+
 note('También puedes individualizar a una persona. *En läkare* ringde mig. · Me llamó un médico.')+links('gen'),
 gen:()=>grid(['Genitiv · ¿de quién?',['Anna + s → *Annas* bok','El libro de Anna. Dos palabras.'],['Det är *Annas cykel*.','Es la bicicleta de Anna.']],
 ['Sammansättning · ¿qué tipo?',['sjuk + hus → ett sjuk*hus*','Un hospital. Una sola palabra.'],['Det finns ett *sjukhus* i närheten.','Hay un hospital cerca.']])+
 '<h3>Genitiv · ¿dónde va la s?</h3>'+table([['Caso','Forma','Español'],['Nombre','Erik → Erik*s* bil','El coche de Erik'],['Grupo completo','min syster → min syster*s* bil','El coche de mi hermana'],['Final en s, x o z','Lars bil · Max bok · Schweiz huvudstad','Sin otra s'],['Con adjetivo','Anna*s* ny*a* cykel','La bicicleta nueva de Anna']])+
 note('Tras el genitivo, el sustantivo va en obestämd form. Annas *cykel* · <s>Annas cykeln</s>')+
 '<h3>La última palabra determina el género y el plural</h3>'+table([['Elementos','Singular','Plural','Español'],['barn + bok','*en* barnbok','barn*böcker*','libros infantiles'],['bok + skåp','*ett* bokskåp','bok*skåp*','armarios para libros'],['arbete + dag','*en* arbet*s*dag','arbets*dagar*','jornadas laborales']])+
 fold('¿Y la s de arbetsdag?',ex('arbete → arbet*s*dag','La e final desaparece y la s enlaza los dos elementos. Aprende cada compuesto como una unidad.'))+links('adjdef'),
 groups:()=>note('Empieza por *presens* y baja a *imperativ*. Desde ahí sigue cada rama. Los colores marcan lo que cambia.')+
 '<div class="trees">'+a2Trees.map(a2Tree).join('')+'</div>'+
 fold('2a o 2b · ¿-de o -te?',note('En el grupo 2, mira la última consonante del imperativo. Con *k, p, s, t, x* suele aparecer *-te*. Con sonido sonoro suele aparecer *-de*.')+
 table([['Grupp','Imperativ','Presens','Preteritum','Supinum'],['2a','ring','ringer','ring*de*','ringt'],['2b','köp','köper','köp*te*','köpt'],['2b','läs','läser','läs*te*','läst']]))+
 fold('Kör o bor · ¿por qué son de grupos distintos?',grid(['2a · köra',['*kör* → körde → kört','La r ya está en la raíz. El presente coincide con el imperativo.']],['3 · bo',['bo*r* → bodde → bott','La r se añade a bo para formar el presente.']]))+
 fold('Más modelos · jobba, skriva, äta y sälja',table([['Grupp','Imperativ','Infinitiv','Presens','Preteritum','Supinum'],['1','jobba','jobba','jobbar','jobbade','jobbat'],['4a','skriv','skriva','skriver','skrev','skrivit'],['4a','ät','äta','äter','åt','ätit'],['4b','sälj','sälja','säljer','sålde','sålt']])+note('En 4a el supinum termina en *-it*. Aprende las formas de 4b juntas.'))+
 links('present','imperative','past'),
 past:()=>gl138Intro('past')+grid(
 ['Período cerrado',['Jag arbetade här *förra året*.','Trabajé aquí el año pasado.'],['Jag vaknade, åt och gick ut.','Me desperté, comí y salí.']],
 ['Hasta ahora',['Jag har arbetat här *sedan maj*.','Trabajo aquí desde mayo.'],['Jag har jobbat mycket *den här veckan*.','He trabajado mucho esta semana.']])+
 note('Con un momento pasado concreto usa preteritum. *I går åt jag* frukost klockan sju. · Ayer desayuné a las siete.')+links('groups','future'),
 future:()=>'<h3>Futuro · ¿plan, horario o predicción?</h3>'+grid(
 ['Plan · ska',['Vi *ska flytta* nästa år.','Nos mudaremos el año que viene.']],
 ['Horario · presens',['Kursen *börjar* på måndag.','El curso empieza el lunes.']],
 ['Predicción · kommer att',['Det *kommer att regna*.','Va a llover.']])+
 fold('Otros matices del futuro',table([['Uso','Svenska','Español'],['Intención','Jag *tänker resa*.','Tengo pensado viajar.'],['Información de otra fuente','Det *ska bli* kallt.','Dicen que hará frío.'],['Bisats temporal','När jag *kommer* hem ska jag laga mat.','Cuando llegue a casa, cocinaré.']])+note('También puedes oír *kommer bli*. Con ska el infinitivo va sin att.'))+
 '<h3>Pluskvamperfekt · ¿qué había pasado antes?</h3>'+
 grid(['1 · Hade + supinum',['Hon *hade gått*.','Ella ya se había ido.']],['2 · Preteritum',['Jag *kom*.','Llegué.']])+
 note('När jag kom *hade hon gått*. · Cuando llegué, ella ya se había ido.')+links('past','modal'),
 att:()=>'<h3>¿Qué viene después?</h3>'+table([
 ['Estructura','Svenska','Español'],['Hjälpverb + infinitiv','Jag vill *läsa*.','Quiero leer.'],['Att + infinitiv','Det är roligt *att läsa*.','Leer es divertido.'],['Preposición + att','Jag är bra på *att läsa*.','Se me da bien leer.'],['För att · finalidad','Jag tränar *för att må* bättre.','Entreno para sentirme mejor.'],['Att + bisats','Jag vet *att du läser*.','Sé que lees.']])+
 grid(['Infinitiv',['Hon gillar *att promenera*.','Le gusta pasear. No hay un nuevo sujeto.']],['Bisats',['Hon säger *att hon inte går*.','Dice que no va. Hay sujeto y verbo conjugado.']])+
 fold('¿Siempre es obligatorio att?',ex('Jag gillar (att) läsa.','Con algunos verbos, como gilla, puede omitirse. Aprende cada verbo con su construcción.'))+links('modal','biff','goodat'),
 reciprocal:()=>gl167Reciprocal(),
 particles:()=>note('La partícula lleva el acento. Lee juntos el verbo y la parte resaltada para reconocer el significado.')+
 table([['Infinitiv','Exempel','Español'],['stiga *upp*','Jag stiger *upp* tidigt.','Me levanto temprano.'],['ta *på* sig','Hon tar *på* sig jackan.','Se pone la chaqueta.'],['ta *av* sig','Hon tar *av* sig jackan.','Se quita la chaqueta.'],['äta *upp*','Vi äter *upp* maten.','Nos acabamos la comida.'],['ladda *ner*','Jag laddar *ner* appen.','Descargo la aplicación.'],['komma *in*','Hon kom *in* på universitetet.','La admitieron en la universidad.']])+
 grid(['Con inte',['Han stiger *inte upp* tidigt.','No se levanta temprano.']],['Con pronombre',['Jag stänger *av* den.','Lo apago. El objeto va después de la partícula.']])+
 '<h3>¿Lo llevo o ya lo tengo conmigo?</h3>'+links('take','reflexverbs'),
 take:()=>links('particles')+grid(
 ['Ta med · preparar o llevar',['Jag *tar med mig* en jacka.','Me llevo una chaqueta.'],['*Ta med dig* nycklarna!','¡Llévate las llaves!']],
 ['Ha med · tener consigo',['Jag *har med mig* en jacka.','Tengo una chaqueta conmigo.'],['*Har du med dig* nycklarna?','¿Llevas las llaves contigo?']])+
 table([['Subjekt','Ta med sig','Ha med sig'],...['jag mig','du dig','han/hon sig','vi oss','ni er','de sig'].map(s=>{const [who,obj]=s.split(' ');return [who,'tar med *'+obj+'*','har med *'+obj+'*']})])+
 note('También se usa sin pronombre. *Ta med legitimation!* · ¡Trae un documento de identidad!'),
 adjdef:()=>gl156Definiteness(),
 comparison:()=>gl153Comparison()+fold('Seis ejemplos traducidos',examples()),
 adverbadj:()=>gl179AdverbComparison(),
 place:()=>grid(['Var? · posición',['Jag springer *hemma*.','Corro en casa.']],['Vart? · destino',['Jag springer *hem*.','Corro a casa.']],['Varifrån? · origen',['Jag springer *hemifrån*.','Salgo corriendo de casa.']])+
 note('El verbo puede ser el mismo. Fíjate en si la acción sucede en un lugar, llega a él o parte de él.')+
 table([['Var?','Vart?','Varifrån?','Referencia'],['här','hit','härifrån','aquí'],['där','dit','därifrån','allí'],['hemma','hem','hemifrån','casa'],['inne','in','inifrån','dentro'],['ute','ut','utifrån','fuera'],['uppe','upp','uppifrån','arriba'],['nere','ner','nerifrån','abajo'],['framme','fram','framifrån','delante / punto de llegada'],['borta','bort','bortifrån','lejos']])+
 fold('Fram o framme · ¿ya has llegado?',grid(['Destino',['Vi går *fram* till dörren.','Nos acercamos a la puerta.']],['Llegada',['Nu är vi *framme*.','Ya hemos llegado.']])+ex('Bilen kom framifrån.','El coche venía de frente.'))+
 fold('Preguntas y respuestas',examples())+links('preploc'),
 time:()=>'<h3>El mismo momento en tres contextos</h3>'+table([
 ['Momento','Då · pasado','Vana · hábito','Framtid · futuro'],
 ['Lunes','i måndag*s*','på måndag*ar*','på måndag'],
 ['Mañana','i morse','på morgonen','i morgon bitti'],
 ['Noche','i går kväll','på kvällarna','i morgon kväll'],
 ['Verano','i somras','på sommaren','i sommar'],
 ['Semana','förra veckan','varje vecka','nästa vecka']])+
 grid(['Antes',['i förrgår · i går','anteayer · ayer']],['Hoy',['i dag · i kväll','hoy · esta noche']],['Después',['i morgon · i övermorgon','mañana · pasado mañana']])+
 note('Si empiezas con el tiempo, coloca V1 justo después.<br>I morse *vaknade jag* tidigt. · Esta mañana me desperté temprano.<br>Nästa vecka *börjar kursen*. · La semana que viene empieza el curso.')+
 fold('Då · en ese momento',ex('Kursen slutar i juni. *Då* åker vi hem.','El curso termina en junio. Entonces volvemos a casa.'))+links('before','frequency','preptime'),
 frequency:()=>gl172Frequency(),
 before:()=>grid(['Förr · otra época',['*Förr* bodde vi i stan.','Antes vivíamos en la ciudad.']],['Förra · período anterior',['Jag var där *förra veckan*.','Estuve allí la semana pasada.']])+
 '<h3>Före o innan</h3>'+table([['Después viene…','Före','Innan'],['Substantiv','före lunch','innan lunch'],['Hora','före kl. 8','innan kl. 8'],['Bisats','—','innan du går']])+
 note('Ante una bisats usa *innan*. Ring mig *innan du går*. · Llámame antes de irte.')+
 fold('Förrän · hasta que',ex('Jag går inte *förrän* du kommer.','No me voy hasta que llegues. Suele acompañar a una negación.'))+links('time','biff'),
 preptime:()=>'<h3>¿Cuándo ocurre?</h3>'+grid(
 ['För … sedan · hace',['Jag flyttade hit *för två år sedan*.','Me mudé aquí hace dos años.']],
 ['Om · dentro de',['Vi ses *om två dagar*.','Nos vemos dentro de dos días.']])+
 '<h3>¿Cuánto dura o cuánto tardas?</h3>'+table([
 ['Pregunta','Svenska','Español'],['Hur länge?','Jag har bott här *i två år*.','Llevo dos años viviendo aquí.'],['¿Desde cuándo?','Jag har bott här *sedan maj*.','Vivo aquí desde mayo.'],['Duración negativa','Jag har *inte* varit där *på två år*.','Hace dos años que no voy allí.'],['Tiempo para terminar','Jag läste boken *på två dagar*.','Leí el libro en dos días.']])+
 fold('I, under o sin preposición',ex('Hur länge stannar du i Sverige?','¿Cuánto tiempo te quedas en Suecia?')+table([['Respuesta','Matiz'],['I tre veckor.','Duración de la estancia.'],['Under tre veckor.','Destaca el período durante el que ocurre.'],['Tre veckor.','Respuesta breve. También se puede omitir i en muchas frases de duración.']]))+
 fold('Meses, décadas y fiestas',ex('i februari · i april · på 1990-talet','en febrero · en abril · en los años noventa')+ex('i julas · till jul','la Navidad pasada · para Navidad'))+
 '<h3>Días, estaciones y frecuencia</h3>'+links('time','frequency','how'),
 coord:()=>gl148Order('coord')+note('Tras una negación, *utan* sustituye una opción por otra. *Men* introduce un contraste.')+links('cause','biff'),
 cause:()=>glCauseIntro()+glCauseExamples()+fold('¿Qué pasa si la causa va primero?',ex('*Eftersom jag är sjuk* stannar jag hemma.','Como estoy enferma, me quedo en casa. La bisats ocupa el fundament y después viene stannar.'))+links('coord','biff'),
 opinions:()=>'<h3>¿Opinas o intentas adivinar?</h3>'+grid(
 ['Opinión',['Jag *tycker* att filmen är bra.','Opino que la película es buena.'],['Jag *anser* att kultur är viktigt.','Considero que la cultura es importante. Registro más formal.']],
 ['Suposición',['Jag *tror* att tåget är sent.','Creo que el tren lleva retraso.'],['Jag *antar* att hon redan vet det.','Supongo que ya lo sabe.']])+
 note('Los cuatro admiten *att + bisats*. Para expresar un gusto, usa *tycker om*.')+
 table([['Estructura','Svenska','Español'],['Gusto','Jag *tycker om* kaffe.','Me gusta el café.'],['Pensar en','Jag *tänker på* dig.','Pienso en ti.'],['Intención','Jag *tänker resa*.','Tengo pensado viajar.']])+links('att','future'),
 short:()=>'<h3>Ja, nej o jo</h3>'+grid(
 ['Ja · afirmas',['Läser du?','¿Lees?'],['*Ja*, det gör jag.','Sí.']],
 ['Nej · niegas',['Läser du inte?','¿No lees?'],['*Nej*, det gör jag inte.','No, no leo.']],
 ['Jo · contradices',['Läser du inte?','¿No lees?'],['*Jo*, det gör jag.','Sí que leo.']])+
 '<h3>¿Qué verbo se repite?</h3>'+table([['Tipo','Fråga','Kortsvar'],['Vara','Är du trött?','Ja, det *är* jag.'],['Ha','Har du bil?','Nej, det *har* jag inte.'],['Hjälpverb','Kan du simma?','Ja, det *kan* jag.'],['Perfekt','Har du ätit?','Ja, det *har* jag.'],['Otro verbo','Äter du fisk?','Ja, det *gör* jag.'],['Preteritum','Såg du filmen?','Nej, det *gjorde* jag inte.']])+
 note('Mantén el tiempo de la pregunta. *Det + verbo + sujeto* y, si niegas, *inte* al final.')+links('questions'),
 similar:()=>grid(['Olika · distintos',['Vi har *olika* åsikter.','Tenemos opiniones distintas.'],['Två *olika* färger.','Dos colores diferentes.']],
 ['Annorlunda · diferente',['Det ser *annorlunda* ut.','Tiene un aspecto diferente.'],['En *annorlunda* dag.','Un día fuera de lo habitual.']],
 ['Skillnad · diferencia',['Det är stor *skillnad* mellan dem.','Hay mucha diferencia entre ellos.'],['Vad är *skillnaden*?','¿Cuál es la diferencia?']])+
 '<h3>¿Parecidos o idénticos?</h3>'+table([['Forma','Svenska','Español'],['Lik','Hon är *lik* sin mamma.','Se parece a su madre.'],['Lika','De är *lika* varandra.','Se parecen.'],['Samma','Vi läser *samma bok*.','Leemos el mismo libro.']])+links('comparison'),
 goodat:()=>'<h3>¿Un tema o una acción?</h3>'+grid(
 ['På + substantiv',['Hon är bra *på svenska*.','Se le da bien el sueco.'],['Jag är dålig *på schack*.','Se me da mal el ajedrez.']],
 ['På + att + infinitiv',['Hon är bra *på att förklara*.','Se le da bien explicar.'],['Jag är dålig *på att simma*.','Se me da mal nadar.']])+
 note('El adjetivo concuerda. La preposición se mantiene.<br>Hon är *dålig* på schack. · De är *dåliga* på schack.<br>Hon är *bra* på schack. · De är *bra* på schack.')+links('att','adj'),
 lagom:()=>gl163Lagom()+fold('¿Justo lo que quiero o suficiente para algo?',grid(['Lagom',['Kaffet är *lagom* varmt.','Está a la temperatura que me gusta.']],['Tillräckligt',['Kaffet är *tillräckligt* varmt.','Está lo bastante caliente.']]))
 };
 return views[key]?a2Style+'<section class="gl-foundations a232">'+views[key]()+'</section>':'';
}
// One blank per item. The Spanish hint disambiguates otherwise valid alternatives.
function a2Review(id){
 const data={
 satstyper:[
 ['Vet du _?','var hon bor','var bor hon','bor hon var','¿Sabes dónde vive?','En la pregunta indirecta, hon precede a bor.'],
 ['Jag undrar _ tåget går.','om','att','som','Me pregunto si sale el tren.','Una pregunta de sí o no se introduce con om.'],
 ['När du kommer hem _ middag.','lagar vi','vi lagar','laga vi','Cuando llegues a casa, prepararemos la cena.','La bisats ocupa el fundament. El verbo conjugado va justo después.']],
 definite:[
 ['Vi hyr en lägenhet. _ är stort.','Köket','Kök','Köken','La cocina es grande.','El piso ya identifica su cocina.'],
 ['Jag har ont i _.','huvudet','huvud','huvudena','Me duele la cabeza.','En este giro se usa la parte del cuerpo en forma determinada.'],
 ['Det är första _ här.','gången','gång','gånger','Es la primera vez aquí.','Första gången es una combinación habitual.']],
 bare:[
 ['Hon är _ läkare.','en skicklig','skickligt','ett skickligt','Es una médica competente.','La descripción individual lleva en y el adjetivo en forma común.'],
 ['Hon lyssnar på _ varje dag.','musik','en musik','ett musik','Escucha música todos los días.','Musik se usa aquí en sentido general.'],
 ['Vi gör samma _ igen.','sak','saken','en sak','Hacemos lo mismo otra vez.','Tras samma se usa la forma indefinida sin artículo.'],
 ['_ ska vi resa.','Nästa vecka','Nästa veckan','Nästa en vecka','La semana que viene viajamos.','Nästa + sustantivo sin artículo.']],
 gen:[
 ['Det här är _ bok.','Max','Maxs','Maxes','Es el libro de Max.','Max ya termina en x.'],
 ['Min _ bil är ny.','systers','syster','systern','El coche de mi hermana es nuevo.','La s se añade al final del grupo min syster.'],
 ['Jag köpte _ barnbok.','en','ett','den','Compré un libro infantil.','El último elemento es en bok.'],
 ['Vi köpte två _.','barnböcker','barnboks','barnböckerna','Compramos dos libros infantiles.','Bok cambia a böcker, también en el compuesto.'],
 ['Det finns _ sjukhus här.','ett','en','det','Aquí hay un hospital.','Hus determina el género neutro de sjukhus.']],
 past:[
 ['Jag _ i går.','arbetade','har arbetat','arbetat','Ayer trabajé.','I går sitúa el hecho en un período cerrado.'],
 ['Jag har redan _ frukost.','ätit','åt','äta','Ya he desayunado.','Har necesita supinum.']],
 future:[
 ['När jag kom _ hon redan gått.','hade','ska','är','Cuando llegué, ella ya se había ido.','Hade + supinum indica lo que sucedió antes.'],
 ['De hade _ innan vi kom.','ätit','åt','äta','Habían comido antes de que llegáramos.','Tras hade se usa supinum.'],
 ['När jag _ hem ska jag ringa dig.','kommer','kommit','komma','Cuando llegue a casa te llamaré.','El futuro se expresa aquí con presens tras när.'],
 ['Det kommer att _ i natt.','regna','regnar','regnade','Va a llover esta noche.','Kommer att + infinitivo expresa una predicción.'],
 ['Tåget _ i morgon klockan åtta.','går','gått','gå','El tren sale mañana a las ocho.','El contexto futuro permite usar presens.']],
 att:[
 ['Jag vet _ hon inte kommer.','att','för att','på att','Sé que no viene.','Att introduce una bisats con sujeto y verbo.'],
 ['Det är roligt _ svenska.','att läsa','att läser','att läst','Es divertido estudiar sueco.','Att delante del infinitivo.'],
 ['Jag går upp tidigt _ hinna med tåget.','för att','på att','att jag','Madrugo para llegar al tren.','La finalidad se expresa con för att + infinitivo.'],
 ['De kan _ i kväll.','komma','att komma','kommer','Pueden venir esta noche.','Kan va seguido de infinitivo sin att.']],
 reciprocal:[
 ['Vi har _ flera gånger.','träffats','träffades','träffas','Nos hemos visto varias veces.','Har + supinum conserva la s.'],
 ['Vi _ i går på stationen.','möttes','mötas','mötts','Nos encontramos ayer en la estación.','Mötas pasa a möttes en preteritum.'],
 ['De _ åt att bära soffan.','hjälptes','hjälpts','hjälpas','Colaboraron para llevar el sofá.','Hjälpas åt se usa para colaborar.'],
 ['Vi ska _ på fredag.','ses','sågs','setts','Nos veremos el viernes.','Tras ska se usa infinitivo. Ses también es infinitivo.']],
 particles:[
 ['Jag laddar _ appen.','ner','av','igen','Descargo la aplicación.','Ladda ner significa descargar.'],
 ['Hon kom _ på universitetet.','in','av','om','La admitieron en la universidad.','Komma in på expresa admisión.'],
 ['Kan du stänga _ den?','av','upp','bort','¿Puedes apagarlo?','La partícula va antes del pronombre.'],
 ['Han _ tidigt.','stiger inte upp','stiger upp inte','inte stiger upp','No se levanta temprano.','Con el sujeto al inicio, inte va entre V1 y la partícula.']],
 adjdef:[
 ['Jag gillar Annas nya _.','bil','bilen','en bil','Me gusta el coche nuevo de Anna.','El genitivo pide adjetivo determinado y sustantivo indefinido.'],
 ['Det _ barnet sover.','lilla','litet','liten','El niño pequeño duerme.','Lilla es la forma determinada singular.']],
 comparison:[
 ['Det är den _ bilen. (snabb)','snabbaste','snabbast','snabbare','Es el coche más rápido.','Den + superlativo determinado + sustantivo determinado.'],
 ['Hon är lika _ som jag.','lång','längre','längst','Es igual de alta que yo.','Lika … som lleva el grado positivo.']],
 adverbadj:[
 ['De är _ på morgonen.','trötta','trött','tröttare än','Están cansados por la mañana.','El adjetivo describe a de y va en plural.'],
 ['Hon talar _ än jag.','tydligare','tydligaret','tydligast','Habla más claro que yo.','El comparativo del adverbio no añade otra t.'],
 ['Jag tar _ kaffe än te.','hellre','gärna','helst','Prefiero café a té.','Hellre … än compara preferencias.'],
 ['_ dricker jag vatten.','Helst','Högst','Snabbast','Lo que más me gusta beber es agua.','Helst expresa la primera preferencia.']],
 place:[
 ['De går _ i huset.','in','inne','inifrån','Entran en la casa.','In expresa destino.'],
 ['Ljudet kommer _.','uppifrån','uppe','upp','El sonido viene de arriba.','Uppifrån indica origen.']],
 time:[
 ['Jag vaknade tidigt _.','i morse','i morgon bitti','nästa vecka','Me desperté temprano esta mañana.','I morse se refiere a esta mañana ya pasada.'],
 ['Vi ses _ bitti.','i morgon','i går','i somras','Nos vemos mañana por la mañana.','I morgon bitti es una expresión fija.'],
 ['_ var det tisdag. (anteayer)','I förrgår','I övermorgon','Nästa vecka','Anteayer fue martes.','I förrgår son dos días antes de hoy.'],
 ['_ åker vi hem. (pasado mañana)','I övermorgon','I förrgår','I morse','Pasado mañana volvemos a casa.','I övermorgon son dos días después de hoy.'],
 ['I går _ tidigt.','vaknade jag','jag vaknade','jag vaknar','Ayer me desperté temprano.','I går ya ocupa el fundament.']],
 frequency:[
 ['Vi åker dit _ år.','vartannat','varannan','var annat','Vamos allí cada dos años.','Ett år requiere vartannat.'],
 ['Bussen går _ minut.','var femte','vart femte','var fem','El autobús pasa cada cinco minutos.','En minut → var + ordinal.'],
 ['Det är val _ år.','vart fjärde','var fjärde','vart fyra','Hay elecciones cada cuatro años.','Ett år → vart + ordinal.'],
 ['Hon tränar tre gånger _ veckan.','i','om','per','Entrena tres veces por semana.','Se dice i veckan.'],
 ['Vi ses en gång _ året.','om','i','per','Nos vemos una vez al año.','Se dice om året.'],
 ['Jag går ut två gånger _ dag.','per','om','i','Salgo dos veces por día.','Per dag lleva el sustantivo sin artículo.']],
 before:[
 ['Vi flyttade hit _ året.','förra','förr','innan','Nos mudamos aquí el año pasado.','Förra se combina con året.'],
 ['Jag går inte _ du kommer.','förrän','förr','före','No me iré hasta que llegues.','Inte … förrän significa no… hasta que.'],
 ['_ i tiden skrev man brev.','Förr','Förra','Före','Antiguamente se escribían cartas.','Förr i tiden sitúa la frase en otra época.'],
 ['Hon kom _ klockan åtta.','före','förr','förra','Llegó antes de las ocho.','Före puede preceder a una hora. También se admite innan.']],
 preptime:[
 ['Jag har inte sett henne _ två år.','på','om','för','Hace dos años que no la veo.','Inte … på indica cuánto tiempo ha pasado sin esa acción.'],
 ['Hon läste ut boken _ två dagar.','på','om','för','Terminó el libro en dos días.','På mide el tiempo necesario para terminar.'],
 ['Jag har bott här _ maj.','sedan','om','för','Vivo aquí desde mayo.','Sedan marca el punto de inicio.']],
 coord:[
 ['Vi kan gå _ ta bussen.','eller','utan','för','Podemos caminar o coger el autobús.','Eller ofrece alternativas.'],
 ['Jag går hem, _ jag är trött.','för','därför','utan','Me voy a casa porque estoy cansada.','För une dos huvudsatser y explica la causa.'],
 ['Det regnar, _ vi stannar hemma.','så','utan','eller','Llueve, así que nos quedamos en casa.','Så introduce la consecuencia.']],
 cause:[
 ['Jag stannar hemma eftersom jag _ bra.','inte mår','mår inte','inte må','Me quedo en casa porque no me encuentro bien.','Eftersom introduce una bisats.'],
 ['Jag stannar hemma, för jag _ bra.','mår inte','inte mår','må inte','Me quedo en casa porque no me encuentro bien.','Tras för viene otra huvudsats.'],
 ['Hon går hem _ hon är sjuk.','därför att','därför','så att','Se va a casa porque está enferma.','Därför att introduce la causa.'],
 ['Eftersom jag är trött _ hemma.','stannar jag','jag stannar','stanna jag','Como estoy cansada, me quedo en casa.','La bisats inicial ocupa el fundament.']],
 opinions:[
 ['Vi _ att förslaget är bra. (anse)','anser','anse','ansett','Consideramos buena la propuesta.','Anser expresa una valoración formal.'],
 ['Hon _ att han redan vet det. (anta)','antar','anta','antagit','Supone que él ya lo sabe.','Antar introduce una suposición.'],
 ['Jag tycker _ att läsa.','om','på','för','Me gusta leer.','Tycker om + att + infinitivo.'],
 ['Vad tänker du _?','på','om att','att','¿En qué piensas?','Pensar en algo se expresa con tänka på.']],
 take:[
 ['Vi tar med _ mat.','oss','sig','er','Nos llevamos comida.','Vi se combina con oss.'],
 ['Har ni med _ passen?','er','oss','mig','¿Lleváis los pasaportes?','Ni se combina con er.'],
 ['Hon har med _ en bok.','sig','dig','oss','Lleva un libro consigo.','Hon se combina con sig.'],
 ['Jag tänker _ med mig en jacka.','ta','tar','tog','Pienso llevarme una chaqueta.','Tänker de intención lleva infinitivo.']],
 short:[
 ['Kommer du inte? _, det gör jag.','Jo','Nej','Inte','¿No vienes? Sí que voy.','Jo contradice una pregunta negativa.'],
 ['Såg du henne? Ja, det _ jag.','gjorde','gör','såg','¿La viste? Sí.','Con verbo léxico en pasado se usa gjorde.'],
 ['Ska du jobba? Nej, det _.','ska jag inte','jag ska inte','gör inte jag','¿Trabajarás? No.','Se conserva ska y se coloca inte al final.'],
 ['Har du bil? Ja, det _ jag.','har','är','kan','¿Tienes coche? Sí.','Ha se conserva incluso cuando expresa posesión.']],
 similar:[
 ['Vad är _ mellan orden?','skillnaden','olika','annorlunda','¿Cuál es la diferencia entre las palabras?','Skillnad es un sustantivo.'],
 ['De har två _ bilar.','olika','skillnad','olikt','Tienen dos coches distintos.','Olika distingue dos elementos.'],
 ['Det var en _ dag.','annorlunda','skillnaden','olikt','Fue un día diferente.','Annorlunda puede modificar un sustantivo singular.'],
 ['Barnet är _ sin pappa.','likt','lik','lika','El niño se parece a su padre.','Ett barn requiere likt.']],
 goodat:[
 ['De är _ på att simma.','dåliga','dåligt','dålig','Se les da mal nadar.','De requiere plural.'],
 ['Hon är bra på att _.','sjunga','sjunger','sjöng','Se le da bien cantar.','Después de att se usa infinitivo.'],
 ['Vad är du bra _?','på','för','med','¿Qué se te da bien?','På queda al final de la pregunta.'],
 ['Han är dålig på _ komma i tid.','att','för att','om','Se le da mal llegar puntual.','På att introduce la acción.']],
 lagom:[
 ['Vi har _ med tid.','tillräckligt','för','tillräcklig','Tenemos suficiente tiempo.','Tillräckligt med + sustantivo.'],
 ['Det är _ varmt för att springa.','för','tillräcklig','många','Hace demasiado calor para correr.','För expresa exceso.'],
 ['Jag har _ mycket mat.','lagom','tillräcklig','första','Tengo la cantidad justa de comida.','Lagom indica una cantidad adecuada.'],
 ['Han är inte _ gammal.','tillräckligt','tillräckliga','tillräcklig','No tiene suficiente edad.','Tillräckligt modifica al adjetivo.']]
 };
 if(id==='groups')return a2Trees.flatMap(([group,pres,cut,imp,inf,past,sup])=>{
  const [present,stem,base,then,done]=[pres,imp,inf,past,sup].map(w=>w.replaceAll('|',''));
  return [['Imperativ',stem,then,done],['Preteritum',then,present,done],['Supinum',done,then,present]].map(([label,answer,a,b])=>({key:id,prompt:base+' · '+label+' → _____',answer,wrong:[a,b],why:'Grupp '+group+' · '+[present,stem,base,then,done].join(' → ')}));
 });
 return (data[id]||[]).map(([s,answer,a,b,hint,why])=>({key:id,prompt:s.replace('_','_____'),answer,wrong:[a,b],hint,why}));
}
