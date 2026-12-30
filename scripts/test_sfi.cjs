'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),books=fs.readFileSync(path.join(root,'books.js'),'utf8');
const read=(name,src=html)=>JSON.parse(src.match(new RegExp('\\b'+name+'\\s*=\\s*(.*?);\\n','s'))[1]);
const sfi=read('SFI_WORDS'),folk=read('FOLK_WORDS'),a1=read('WORDS_A1'),a2=read('SVEKO_A2_WORDS',fs.readFileSync(path.join(root,'a2.js'),'utf8'));
const verbs=fs.readFileSync(path.join(root,'verb-bank.js'),'utf8'),norm=s=>s.normalize('NFC').trim().toLowerCase().replace(/\s*\([^)]*\)$/,'');
const old=new Set([...a1,...a2,...folk].map(w=>norm(w.sv)));
for(const m of verbs.matchAll(/"infinitive":"([^"]+)"/g))old.add(norm(m[1]));
assert.ok(sfi.length>=215);assert.equal(new Set(sfi.map(w=>norm(w.sv))).size,sfi.length);
const catalog=JSON.parse(fs.readFileSync(path.join(root,'vocab-review-catalog.json'),'utf8'));
const led=read('SVEKO_INFLECTIONS').A2['762'];assert.deepEqual(led.variants[0].forms,['en led','leden','leder','lederna']);assert.ok(catalog.terms.lederna.includes('A2:762:led'));
const seen=new Set(folk.map(w=>w.id));
const audit=JSON.parse(fs.readFileSync(path.join(root,'vocab-sfi-editorial-audit.json'),'utf8'));
for(const w of sfi){
 assert.ok(!seen.has(w.id)&&w.id>=30001,w.sv);seen.add(w.id);
 assert.ok(!old.has(norm(w.sv)),w.sv+' already exists');
 assert.ok(!(catalog.terms[norm(w.sv)]||[]).some(ref=>!ref.startsWith('SFI:')&&!ref.startsWith('B1:')),w.sv+' matches a pre-existing form');
 assert.ok(w.example.sentence.includes(w.example.answer)&&w.example.masked.includes('_____'),w.sv);
 assert.equal(audit.entries.find(x=>x.id===w.id).source,w.morphologySource);
 if(w.pos.startsWith('noun')||w.pos==='adjective')assert.equal(w.forms.length,4,w.sv);
 if(w.pos==='verb')assert.equal(w.verbForms.length,4,w.sv);
}
const ctx=vm.createContext({levelPrefix:l=>l==='A1'?'':l.toLowerCase()+':',SFI_WORDS:sfi,FOLK_WORDS:folk,WORDS:a1,activeLevel:'A1',activeProfile:'lis',localStorage:{getItem:()=>null,setItem:()=>{}},mode:'mix',db:{records:{},studySessions:{},settings:{}},NOW:()=>1000,shuffle:x=>x.slice(),record:()=>undefined});
const between=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
vm.runInContext(between('const recordKey=','\n',)+'\n'+between('const COURSE_WORDS=','function folkPage')+between('function studySessionKey','// Adaptación sin borrar')+between('function folkMixedIds','function startMixed'),ctx);
assert.equal(vm.runInContext('recordKey(20001)',ctx),'folk:a12:20001');assert.equal(vm.runInContext('recordKey(30001)',ctx),'folk:a12:30001');
assert.equal(vm.runInContext('studySessionKey("sfi-mix")',ctx),'sfi:a12:mix');
assert.equal(vm.runInContext('studySessionKey("folk-mix")',ctx),'folk:a12:mix');
assert.ok(vm.runInContext('folkMixedIds("sfi").every(id=>id>=30001)',ctx));
assert.ok(vm.runInContext('folkMixedIds().every(id=>id<30001)',ctx));
// Book filtering retains the legacy A2 session key and isolates B1/SFI.
vm.runInContext('FOLK_WORDS.push({id:29999,folkBooks:["B1"]});folkBookMemory.lis="B1"',ctx);
assert.equal(vm.runInContext('studySessionKey("folk-mix")',ctx),'folk:B1:mix');
assert.equal(vm.runInContext('courseWords("folk","B1").length',ctx),folk.filter(w=>w.folkBooks?.includes("B1")).length);
assert.ok(vm.runInContext('courseWords("folk","B1").some(w=>w.id===29999)',ctx));
assert.ok(vm.runInContext('folkMixedIds().every(id=>courseWords("folk","B1").some(w=>w.id===id))',ctx));
assert.ok(vm.runInContext('folkMixedIds("sfi").every(id=>id>=30001)',ctx));
vm.runInContext('FOLK_WORDS.pop();folkBookMemory.lis="A2"',ctx);
// B1 transfers keep the original Kelly record key across profiles and the old Folk key if present.
for(const w of folk.filter(w=>w.kellyTransfer)){
 const key=w.kelly.level==="A2"?"a2:"+w.kelly.id:String(w.kelly.id);
 assert.equal(vm.runInContext("recordKey("+w.id+")",ctx),key);
 if(w.legacyFolkProgress){
  ctx.db.records["folk:a12:"+w.id]={archived:true};
  assert.equal(vm.runInContext("recordKey("+w.id+")",ctx),"folk:a12:"+w.id);
  delete ctx.db.records["folk:a12:"+w.id];
 }
 const bank=w.kelly.level==="A2"?a2:a1;
 assert.equal(bank.find(x=>x.id===w.kelly.id).duplicateOf,w.id);
}
assert.ok(!a2.find(w=>w.id===1251).duplicateOf,"tyst as adverb remains distinct");
const b1folk=folk.filter(w=>w.folkBooks?.includes("B1"));
for(const w of b1folk){assert.ok(w.example.sentence.includes(w.example.answer)&&w.example.masked.includes("_____"));assert.ok(!w.folkBooks.includes("A2"));assert.ok(w.folkBookSources.length);}


vm.runInContext('db.studySessions["sfi:a12:mix"]={mode:"mix",session:{id:30001,active:true,options:[],mix:{queue:[],wordIds:[30001],states:{}}}}',ctx);
assert.ok(vm.runInContext('savedStudySession("sfi-mix")',ctx));assert.equal(vm.runInContext('savedStudySession("folk-mix")',ctx),null);
let saves=0,days=0;
const bc=vm.createContext({document:{addEventListener(){}},window:{scrollTo(){}},db:{settings:{}},topbar:()=>'',render:()=>{},save:()=>{},markLearningDay:()=>days++,escapeHTML:s=>s});
vm.runInContext(books,bc);vm.runInContext('bkSave=()=>{}',bc);
assert.ok(bc.sfiReadingAction('sfi-shelf'));assert.ok(bc.sfiReadingAction('sfi-read-journal'));
assert.match(bc.sfiReadingView(),/data-dn=/);assert.ok(bc.sfiReadingAction('sfi-answer-journal-0-0'));assert.match(bc.sfiReadingView(),/Correcto/);
assert.ok(bc.sfiReadingAction('sfi-done-journal'));assert.equal(bc.db.settings['sfi-reading-journal'].done,true);assert.equal(days,2);
assert.equal(bc.sfiReadingAction('sfi-answer-journal-99-0'),false);
bc.db={settings:{}};assert.equal(bc.sfiReadingState('journal').done,false);
console.log('OK: '+sfi.length+' SFI cards, existing vocabulary/IDs, provenance, independent mixed review, reading progress and comprehension.');
const second=audit.second_review;
assert.equal(second.new_cards,257);
assert.equal(second.duplicate_lesson_pages,53);
assert.equal(second.unique_pages_visual,67);
assert.equal(sfi.length,613+audit.final_medical_review.new_cards);
assert.deepEqual(sfi.slice(0,215).map(w=>w.id),Array.from({length:215},(_,i)=>30001+i));
assert.deepEqual(sfi.slice(215,472).map(w=>w.id),Array.from({length:257},(_,i)=>30216+i));
assert.match(folk.find(w=>w.id===20360).es,/dar el alta/);
assert.match(folk.find(w=>w.id===20360).extraExamples[0].sentence,/skriver ut/);
assert.ok(bc.sfiReadingAction('sfi-read-journalteam'));
assert.ok(bc.sfiReadingAction('sfi-answer-journalteam-0-0'));
assert.match(bc.sfiReadingView(),/Correcto/);
assert.equal(bc.sfiReadingState('journal').done,false);
assert.equal(audit.medical_books_review.new_cards,141);
assert.deepEqual(sfi.slice(472,613).map(w=>w.id),Array.from({length:141},(_,i)=>30473+i));
assert.ok(catalog.terms.symptom.includes('SFI:30147:symtom'));
const memory={};
bc.localStorage={getItem:k=>memory[k]||null,setItem:(k,v)=>memory[k]=v};
bc.db={settings:{}};
const fixture={schema:'sveko-private-reading-v1',books:[{id:'yrke',pages:Array.from({length:127},(_,i)=>({n:i+1,text:'En brukare\n\nläser. <script>alert(1)</script>',method:'ocr'}))}]};
const imported=bc.medValidate(fixture);
assert.equal(imported.yrke.length,127);
assert.throws(()=>bc.medValidate({schema:fixture.schema,books:[{id:'yrke',pages:[]}]}));
assert.throws(()=>bc.medValidate({schema:fixture.schema,books:[{id:'injection',pages:[]}]}));
bc.localStorage.setItem('sveko-private-reading-v1',JSON.stringify(imported));
assert.ok(bc.medAction('med-level-b1'));
assert.ok(bc.medAction('med-open-yrke'));
assert.ok(bc.medAction('med-mark'));
assert.equal(bc.db.settings['medical-reading-yrke'].read.length,1);
assert.ok(bc.medAction('med-mark'));
assert.equal(bc.db.settings['medical-reading-yrke'].read.length,1);
assert.ok(bc.medAction('med-next'));
assert.equal(bc.db.settings['medical-reading-yrke'].page,2);
assert.ok(bc.medAction('med-practice-0'));
assert.ok(bc.medAction('med-answer-0-1'));
assert.equal(bc.db.settings['medical-reading-yrke'].answers['0:0'],1);
assert.ok(!JSON.stringify(bc.db).includes('En brukare'));
bc.db={settings:{}};
assert.equal(bc.medState('yrke').page,1);
assert.equal(bc.medPages('yrke').length,127);
console.log('OK: private medical reading import, validated schema, distinct profiles, idempotent progress and original exercises.');
bc.escapeHTML=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
assert.ok(bc.medAction('med-level-b1'));
assert.match(bc.medShelf(),/Yrkessvenska/);
assert.ok(bc.medAction('med-open-yrke'));
const reader=bc.medReader();
assert.match(reader,/data-dn="brukare"/);
assert.ok(!reader.includes('<script>'));
assert.doesNotMatch(reader,/<textarea id="med-note"/);
bc.activeProfile='Lis';
const lisKey=bc.medNoteKey('yrke',1);
bc.activeProfile='Carla';
assert.notEqual(lisKey,bc.medNoteKey('yrke',1));
assert.ok(bc.medAction('med-larger'));
assert.equal(bc.db.settings['medical-reading-yrke'].font,23);
assert.match(bc.medReader(),/--dn-size:23px/);
assert.match(bc.medReader(),/Elegir sección de lectura/);
assert.match(bc.medReader(),/Georgia,serif/);
assert.match(bc.medReader(),/dn-bar/);
delete memory['sveko-private-reading-v1'];
assert.ok(bc.medAction('med-open-yrke'));
const fallback=bc.medReader();
assert.match(fallback,/En arbetsdag i hemtjänsten/);
assert.match(fallback,/Lectura original de Sveko/);
assert.match(fallback,/data-dn=/);
assert.match(fallback,/Índice/);
assert.equal(bc.medPages('yrke').length,0);
console.log('OK: Folkuniversitetet-style reader, font sizing, index and available original fallback without import.');
// Solution keys remain valid private imports but cannot appear in the reading shelf or open as a reader.
assert.ok(bc.medAction('med-level-b2'));
assert.match(bc.medShelf(),/Läkarsvenska/);
assert.match(bc.medShelf(),/Medicinsk svenska/);
assert.doesNotMatch(bc.medShelf(),/Journalsvenska|facit/);
assert.match(bc.medTile('B2–C1'),/2 libros/);
assert.equal(bc.medAction('med-open-facit'),false);
const answerKey=bc.medValidate({schema:'sveko-private-reading-v1',books:[{id:'facit',pages:Array.from({length:5},(_,i)=>({n:i+1,text:'Synthetic answer.',method:'text'}))}]});
assert.equal(answerKey.facit.length,5);
assert.equal(bc.medBook('facit').kind,'solutions');
console.log('OK: answer key excluded from reading, preserved in private validation.');
(async()=>{
 bc.authUser={id:'lis-fixture'};
 let requestedAccount;
 bc.cloud={from:table=>{assert.equal(table,'sveko_private_books');return {select:fields=>{assert.equal(fields,'book_id,pages');return {eq:async(key,id)=>{assert.equal(key,'user_id');requestedAccount=id;return {data:[{book_id:'yrke',pages:fixture.books[0].pages}],error:null}}}}}}};
 assert.ok(await bc.medLoadPrivate());
 assert.equal(requestedAccount,'lis-fixture');
 assert.equal(bc.medPages('yrke').length,127);
 assert.equal(memory['sveko-private-reading-v1'],undefined);
 assert.ok(bc.medAction('med-open-yrke'));
 assert.match(bc.medReader(),/data-dn="brukare"/);
 bc.authUser={id:'carla-fixture'};
 assert.equal(bc.medPages('yrke').length,0);
 assert.ok(await bc.medLoadPrivate());
 assert.equal(requestedAccount,'carla-fixture');
 bc.authUser=null;
 assert.equal(bc.medPages('yrke').length,0);
 console.log('OK: authenticated automatic loading, account-scoped memory and no local persistence of cloud text.');
})().catch(err=>{console.error(err);process.exitCode=1});
// Synthetic examples only; copyrighted source pages remain in the private database.
const structuredFixture={schema:'sveko-private-reading-v1',books:[{id:'yrke',pages:Array.from({length:127},(_,i)=>({n:i+1,text:'En äldre text.',method:'ocr',...(i===0?{title:'En ny rubrik',review:'visual',blocks:[{type:'heading',text:'Kapitel 1'},{type:'paragraph',text:'En brukare läser.'},{type:'bullet',text:'Ta hand om'},{type:'question',text:'1. Vad gör du?'},{type:'glossary',text:'en brukare',extra:'en person som får hjälp'},{type:'toc',text:'Kapitel',extra:'12'},{type:'table',text:'ett ord',extra:'två\ttre\tfyra'}]}:{})}))}]};
const structured=bc.medValidate(structuredFixture).yrke[0];
assert.equal(structured.title,'En ny rubrik');
assert.equal(structured.review,'visual');
const renderedLayout=bc.medStructured(structured);
assert.match(renderedLayout,/<h2>/);
assert.match(renderedLayout,/med-glossary/);
assert.match(renderedLayout,/<dt>/);
assert.match(renderedLayout,/<dd>/);
assert.match(renderedLayout,/med-bullet/);
assert.match(renderedLayout,/med-exercise/);
assert.match(renderedLayout,/<table class="med-table">/);
assert.equal((renderedLayout.match(/<td>/g)||[]).length,4);
assert.match(renderedLayout,/med-toc/);
assert.match(renderedLayout,/data-dn="brukare"/);
assert.doesNotMatch(bc.medStructured({blocks:[{type:'paragraph',text:'<script>alert(1)</script>'}]}),/<script>/);
assert.throws(()=>bc.medValidate({...structuredFixture,books:[{...structuredFixture.books[0],pages:structuredFixture.books[0].pages.map((p,i)=>i===0?{...p,blocks:[{type:'html',text:'x'}]}:p)}]}),/Bloque de lectura/);
console.log('OK: structured private page, headings, questions, glossary, contents, four-column table, escaping and old-schema compatibility.');

// Reader units: skip front matter/answer keys, keep source-page progress and expose answers only with actual prompts.
const unitFixture=[
 {n:1,text:'Portada',method:'ocr',skip:'front',blocks:[{type:'heading',text:'Portada'}]},
 {n:2,text:'Index',method:'ocr',skip:'front',blocks:[{type:'toc',text:'Kapitel'}]},
 {n:3,text:'Prose',method:'ocr',chapter:'Kapitel ett',blocks:[{type:'paragraph',text:'En brukare läser. '.repeat(80)},{type:'paragraph',text:'Det är en ny mening.'}]},
 {n:4,text:'Questions',method:'ocr',chapter:'Kapitel ett',blocks:[{type:'question',text:'1. Vad gör du?'}]},
 {n:5,text:'Answers',method:'text',skip:'solutions',blocks:[{type:'paragraph',text:'Svar'}]}
];
const uu=bc.medUnits(unitFixture);
assert.ok(uu.length>=3);
assert.ok(uu.every(u=>[3,4].includes(u.n)));
assert.equal(uu[0].n,3);
assert.equal(bc.medUnitPosition(uu,{page:1}),0);
assert.ok(uu.filter(u=>u.n===3).every(u=>!u.hasQuestions));
assert.equal(uu.at(-1).hasQuestions,true);
assert.match(bc.medAnswerBox({id:'yrke'},uu.at(-1)),/<textarea/);
assert.equal(bc.medAnswerBox({id:'yrke'},uu[0]),'');
assert.ok(bc.medUnitRead({read:[3]},uu[1]));
assert.ok(bc.medUnitRead({readParts:[uu[0].unitKey]},uu[0]));
assert.doesNotMatch(bc.medIndex(uu,0),/Portada|Svar/);
assert.match(bc.medIndex(uu,0),/optgroup label="Kapitel ett"/);
console.log('OK: virtual reading units, hidden front matter/solutions, source-page state, conditional questions and chapter selector.');

// Empty first columns are legitimate table continuation cells, not empty sections.
const blank=bc.medUnits([{n:8,text:'',method:'text',blocks:[{type:'table',text:'',extra:'Cell B\tCell C\t'},{type:'table',text:'Label',extra:'\tCell D\tCell E'}]}]);
assert.equal(blank.length,1);
assert.equal(blank[0].blocks.length,2);
const table=bc.medStructured(blank[0]);
assert.equal((table.match(/<table/g)||[]).length,1);
assert.equal((table.match(/<td>/g)||[]).length,8);
assert.match(table,/<tr><td><\/td><td>/);
assert.equal(blank[0].hasQuestions,false);
console.log('OK: table continuity, empty cells, four columns and no spurious answer boxes.');

const refOnly=bc.medUnits([{n:1,text:'Reference',method:'text',excludeFromReading:'vocabulary-index',blocks:[{type:'table',text:'word',extra:'10'}]}]);assert.equal(refOnly.length,0);

assert.deepEqual(sfi.slice(613).map(w=>w.id),Array.from({length:audit.final_medical_review.new_cards},(_,i)=>30614+i));
assert.ok(a1.find(w=>w.id===832).aliases.includes('byta om'));
assert.ok(a1.find(w=>w.id===199).aliases.includes('tycka om'));
