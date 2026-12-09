
const GL_TERMS={
 subordinator:['Subjunktioner · subordinadores','Introducen una oración subordinada. Normalmente van antes del sujeto.',[['att','que'],['när','cuando'],['innan','antes de que'],['medan','mientras'],['sedan','desde que / después de que'],['tills','hasta que'],['eftersom','porque / puesto que'],['därför att','porque'],['om','si'],['fastän','aunque'],['trots att','a pesar de que'],['för att','para que / para + infinitivo'],['som','que / quien (relativo)']],'Lista del libro §2c. Som es también pronombre relativo; för att puede introducir un infinitivo.'],
 satsadverbial:['Satsadverbial · adverbios oracionales','Modifican la oración, su negación, certeza, frecuencia u otros matices. En BIFF suelen preceder al verbo finito.',[['absolut','absolutamente'],['aldrig','nunca'],['alltid','siempre'],['antagligen','probablemente'],['bara','solo'],['egentligen','en realidad'],['faktiskt','de hecho'],['gärna','con gusto'],['inte','no'],['ju','como sabes / claro'],['kanske','quizá'],['nog','probablemente'],['också','también'],['ofta','a menudo'],['redan','ya'],['slutligen','finalmente'],['snart','pronto'],['säkert','seguramente'],['sällan','raramente'],['tyvärr','por desgracia'],['vanligen','habitualmente'],['verkligen','realmente'],['väl','supongo / ¿verdad?'],['äntligen','por fin']],'Lista del libro §2d. Algunos, como snart y slutligen, pueden funcionar como adverbiales temporales según el contexto.'],
 bisats:['Bisats · subordinada','Cláusula dependiente de otra. Puede expresar causa, tiempo, condición o contenido.',[['eftersom jag är trött','porque estoy cansada'],['när du kommer','cuando vengas'],['om det regnar','si llueve']]],
 huvudsats:['Huvudsats · principal','Cláusula que puede funcionar independientemente. En afirmaciones normales sigue V2.',[['Jag arbetar i dag.','Trabajo hoy.'],['I dag arbetar jag.','Hoy trabajo.']]],
 subjekt:['Subjekt · sujeto','Persona o cosa de la que se predica algo.',[['jag / du','yo / tú'],['hon / han','ella / él'],['vi / ni / de','nosotros / vosotros / ellos']]],
 finit:['Finit verb · verbo finito','Forma verbal conjugada que expresa tiempo o modo: presente, pretérito o imperativo. Con auxiliar, este suele ser el verbo finito.',[['kan','puede'],['har','ha'],['läste','leyó'],['ska','va a']]],
 infinitiv:['Infinitiv · infinitivo','Forma no conjugada, utilizada tras auxiliares modales y en construcciones con att.',[['läsa','leer'],['gå','ir'],['köra','conducir']]],
 objekt:['Objekt · objeto','Complemento que recibe la acción o al que se dirige.',[['Jag läser boken.','Leo el libro.'],['Jag hjälper henne.','La ayudo.']]],
 hjälpverb:['Hjälpverb · auxiliar','Verbo que acompaña a otro para expresar tiempo, posibilidad, obligación o intención.',[['kan','poder'],['ska','ir a / deber'],['vill','querer'],['måste','tener que'],['har','haber'],['hade','había'],['brukar','soler'],['bör','debería'],['får','tener permiso']]],
 substantiv:['Substantiv · sustantivo','Designa personas, objetos, lugares o conceptos. Tiene género y formas de número y determinación.',[['en bok','un libro'],['ett hus','una casa']]],
 adjektiv:['Adjektiv · adjetivo','Describe un sustantivo y suele concordar con él.',[['grön','verde (en)'],['grönt','verde (ett)'],['gröna','verde (plural)']]],
 pronomen:['Pronomen · pronombre','Sustituye o determina un sustantivo.',[['jag','yo'],['mig','me'],['min','mi'],['någon','alguien']]],
 preposition:['Preposition · preposición','Expresa relaciones de lugar, tiempo u otras.',[['i','en'],['på','sobre / en'],['till','a'],['från','desde'],['hos','en casa de']]],
 supinum:['Supinum · supino','Forma que acompaña a har o hade para formar tiempos compuestos.',[['läst','leído'],['ätit','comido'],['gått','ido']]],
 konjunktion:['Konjunktion · coordinante','Une elementos del mismo rango sintáctico.',[['och','y'],['eller','o'],['men','pero'],['för','porque'],['så','así que'],['utan','sino']]]
};
const GL_TOPIC_TERMS={Ordföljd:['huvudsats','bisats','subordinator','subjekt','satsadverbial','finit','objekt'],Substantiv:['substantiv','adjektiv'],Verb:['finit','infinitiv','hjälpverb','supinum'],Adjektiv:['adjektiv','substantiv'],Pronomen:['pronomen','subjekt','objekt'],Adverb:['satsadverbial','finit'],Prepositioner:['preposition','substantiv'],Konjunktioner:['konjunktion','subordinator','bisats','huvudsats'],Räkneord:['substantiv'],Uttryck:['finit','infinitiv']};
const GL_SCHEMES={
 biff:[[['eftersom','subordinator'],['jag','subjekt'],['inte','satsadverbial'],['kan','finit'],['komma','infinitiv']]],
 v2:[[['I dag',''],['läser','finit'],['jag','subjekt'],['svenska','objekt']]],
 inte:[[['I dag',''],['kan','finit'],['jag','subjekt'],['inte','satsadverbial'],['komma','infinitiv']]],
 questions:[[['Var',''],['bor','finit'],['du','subjekt']]],
 indirect:[[['Jag undrar','huvudsats'],['var','subordinator'],['du','subjekt'],['bor','finit']]],
 modal:[[['kan','hjälpverb'],['simma','infinitiv']],[['måste','hjälpverb'],['gå','infinitiv']]],
 past:[[['i går',''],['läste','finit']],[['har','hjälpverb'],['läst','supinum']]],
 cause:[[['eftersom','subordinator'],['jag','subjekt'],['är','finit'],['trött','adjektiv']],[['därför',''],['går','finit'],['jag','subjekt'],['hem','']]],
 subj:[[['om','subordinator'],['du','subjekt'],['inte','satsadverbial'],['kan','finit']]]
};
const GL_TERM_LABEL={subordinator:'Subjunktion',satsadverbial:'Satsadverbial',bisats:'Bisats',huvudsats:'Huvudsats',subjekt:'Subjekt',finit:'Finit verb',infinitiv:'Infinitiv',objekt:'Objekt',hjälpverb:'Hjälpverb',substantiv:'Substantiv',adjektiv:'Adjektiv',pronomen:'Pronomen',preposition:'Preposition',supinum:'Supinum',konjunktion:'Konjunktion'};
function glTermButton(k,label){return '<button type="button" class="gl-term gl-role-'+k+'" data-gl-term="'+k+'" aria-haspopup="dialog">'+glE(label||GL_TERM_LABEL[k])+' <span aria-hidden="true">ⓘ</span></button>'}
function glVisualScheme(x){
 if(x[0]==='place'){const rows=[['här','hit','härifrån'],['där','dit','därifrån'],['hemma','hem','hemifrån'],['inne','in','inifrån'],['ute','ut','utifrån'],['uppe','upp','uppifrån'],['nere','ner','nerifrån'],['framme','fram','framifrån'],['borta','bort','bortifrån']];return '<div class="gl-place-table"><table><thead><tr><th>Var? · lugar</th><th>Vart? · destino</th><th>Varifrån? · origen</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+glE(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
 const custom=GL_SCHEMES[x[0]];
 const rows=custom||x[5].split(/\s*\|\s*/).map(s=>s.split(/\s*(?:→|\+|–)\s*/).map(t=>[t,'']));
 return '<div class="gl-scheme">'+rows.map(row=>'<div class="gl-scheme-row">'+row.map(([word,role],i)=>'<div class="gl-token gl-role-'+(role||'neutral')+'"><strong>'+glE(word)+'</strong>'+(role?glTermButton(role):'')+'</div>').join('<span class="gl-connector" aria-hidden="true">·</span>')+'</div>').join('')+'</div>'
}
function glVisualCompare(x){if(x[0]!=='biff')return '';return '<div class="gl-compare"><div><small>HUVUDSATS</small>Jag <mark class="gl-role-finit">kan</mark> <mark class="gl-role-satsadverbial">inte</mark> komma.</div><div><small>BISATS</small>… eftersom jag <mark class="gl-role-satsadverbial">inte</mark> <mark class="gl-role-finit">kan</mark> komma.</div></div>'}
function glVisualTerms(x){return '<div class="gl-term-row">'+(GL_TOPIC_TERMS[x[2]]||[]).map(k=>glTermButton(k)).join('')+'</div>'}
function glVisualError(s){const a=s.split(' → ');return a.length===2?'<div class="gl-error-pair"><span>✕ '+glE(a[0])+'</span><span>✓ '+glE(a[1])+'</span></div>':'<p>'+glE(s)+'</p>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gl-term]');if(!b)return;e.preventDefault();const t=GL_TERMS[b.dataset.glTerm];if(!t)return;let d=document.getElementById('glTermDialog');if(!d){d=document.createElement('dialog');d.id='glTermDialog';d.className='gl-term-dialog';document.body.appendChild(d);d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('[data-gl-close]'))d.close()})}d.innerHTML='<div class="gl-top"><span class="eyebrow">GRAMMATIK · BEGREPP</span><button type="button" class="btn btn-plain btn-sm" data-gl-close aria-label="Cerrar">×</button></div><h2>'+glE(t[0])+'</h2><p>'+glE(t[1])+'</p><div class="gl-gloss-grid">'+t[2].map(([sv,es])=>'<div><strong lang="sv">'+glE(sv)+'</strong><small>'+glE(es)+'</small></div>').join('')+'</div>'+(t[3]?'<p class="gl-gloss-note">'+glE(t[3])+'</p>':'');if(!d.open)d.showModal()});
