'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),read=(name,src=html)=>JSON.parse(src.match(new RegExp('\\b'+name+'\\s*=\\s*(.*?);\\n','s'))[1]);
const a1=read('WORDS_A1'),a2=read('SVEKO_A2_WORDS',fs.readFileSync(path.join(root,'a2.js'),'utf8')),folk=read('FOLK_WORDS'),sfi=read('SFI_WORDS'),verbs=read('SVEKO_VERB_BANK',fs.readFileSync(path.join(root,'verb-bank.js'),'utf8'));
const gaps={A1:new Map(),A2:new Map()};const gapPath=process.argv[2]||path.join(root,'gap-bank.js');if(fs.existsSync(gapPath)){const data=read('SVEKO_GAP_BANK',fs.readFileSync(gapPath,'utf8'));for(const level of ['A1','A2'])for(const x of data[level]){if(!gaps[level].has(x.id))gaps[level].set(x.id,[]);gaps[level].get(x.id).push({sentence:x.sentence,translation:x.es})}}
const sb={document:{addEventListener(){}},window:{},escapeHTML:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),WORDS_A1:a1,WORDS_A2:a2,COURSE_WORDS:[...folk,...sfi],A1_KELLY_POS:read('A1_KELLY_POS'),EXAMPLES:read('EXAMPLES'),GAP_SOURCES:gaps,SVEKO_INFLECTIONS:read('SVEKO_INFLECTIONS'),activeLevel:'A2',VERB_FIELDS:['infinitive','imperative','present','past','supine'],verbRows:()=>verbs.verbs,verbFind:id=>verbs.verbs.find(v=>v.id===id),activeVerbContexts:()=>verbs.contexts.filter(x=>!x.retired),customPos:w=>w.folk?w.pos:w.bookVerb?'verb':sb.activeLevel==='A1'?sb.A1_KELLY_POS[w.id]:w.pos,vocabularyPresent:w=>w.sv,translatedSentence:(s,t)=>t};
for(const [name,file,tmp] of [['SVEKO_ORDER_BANK','order-bank.js','/tmp/sveko-order-bank.js'],['SVEKO_GRAMMAR_BANK','grammar-bank.js','/tmp/sveko-grammar-bank.js']]){const source=fs.existsSync(path.join(root,file))?path.join(root,file):tmp;if(fs.existsSync(source))sb.window[name]=read(name,fs.readFileSync(source,'utf8'));}
const glPath=fs.existsSync(path.join(root,'grammar-library-bank.js'))?path.join(root,'grammar-library-bank.js'):'/tmp/sveko-grammar-library-bank.js';if(fs.existsSync(glPath))sb.GL=read('SVEKO_GRAMMAR_LIBRARY',fs.readFileSync(glPath,'utf8'));
vm.createContext(sb);vm.runInContext(fs.readFileSync(path.join(root,'books.js'),'utf8'),sb);const ve=fs.readFileSync(path.join(root,'verb-engine.js'),'utf8');vm.runInContext(ve.slice(ve.indexOf('function verbForms('),ve.indexOf('function verbDisplay(')),sb);const pick=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));vm.runInContext(pick('function verbFullSentence(','\n')+'\n'+pick('function normSwedish(','\n')+'\n'+pick('let vocabularyContextCorpus=','function studyPage()'),sb);
for(const lemma of ['framför','mittemot','bakom','över','ovanför']){
 const diagram=sb.vocabularyPositionMarkup({sv:lemma});assert.match(diagram,/vocab-position-contrast/);assert.equal((diagram.match(/<svg /g)||[]).length,2);assert.equal((diagram.match(/is-current/g)||[]).length,1);
}
assert.match(sb.vocabularyPositionMarkup({sv:'framför'}),/Carla står mittemot Lis/);
assert.match(sb.vocabularyPositionMarkup({sv:'mittemot'}),/rotate\(180\)/);
assert.match(sb.vocabularyPositionMarkup({sv:'bakom'}),/Carla står bakom Lis/);
assert.equal(sb.vocabularyPositionMarkup({sv:'ropa'}),'');
assert.ok(html.includes('shown?adjectiveSenseMarkup(w)+vocabularyPositionMarkup(w)'));
assert.ok(html.includes('vocabularyPositionMarkup({sv:e.lemma})'));
const turCard=sb.adjectiveSenseMarkup(a1.find(w=>w.sv==='tur'));
assert.match(turCard,/--sense-count:3/);
assert.equal((turCard.match(/<svg /g)||[]).length,3);
assert.doesNotMatch(turCard,/🔄|🍀|🥾/u);
assert.ok(vm.runInContext('Object.values(ADJECTIVE_SENSES).flat().every(r=>!!ADJECTIVE_SENSE_ART[r[2]])',sb));
const tagCard=a1.find(w=>w.sv==='tag');
assert.equal(sb.vocabularyOrderedContexts(tagCard)[0].sentence,'Jag väntar ett tag.');
assert.equal(sb.vocabularyOrderedContexts(tagCard)[1].sentence,'Han har ett stadigt tag om repet.');
assert.match(sb.adjectiveSenseMarkup(tagCard),/agarre/);
assert.doesNotMatch(html.slice(html.indexOf('function mixedIntro('),html.indexOf('function mixedHeader(')),/TU SESIÓN RECOMENDADA|Repaso mixto inteligente/);
assert.ok(html.includes('class="folk-mixed-strip" data-mode="mix"'));
assert.match(ve,/Fylla \+ objeto significa llenar/);
assert.match(ve,/Få tag på = conseguir, localizar/);
sb.verbDisplay=(v,f)=>v[f]||v.infinitive;sb.SVEKO_PRESENT_FORMS={};
vm.runInContext(ve.slice(ve.indexOf('const SVEKO_USAGE_TIPS='),ve.indexOf('function contextSynonymAnswers(')),sb);
const birthday=sb.contextUsageMarkup('fylla år');
assert.match(birthday,/Jag fyller 25 år imorgon/);
assert.match(birthday,/Jag är 25 år/);
assert.doesNotMatch(birthday,/På svenska!|p[.] 91/);
assert.match(sb.contextUsageMarkup('tag'),/få tag på/);
assert.equal(sb.contextUsageMarkup('billig'),'');
assert.match(sb.contextUsageMarkup('tycker'),/Jag tycker att filmen är bra/);
// v275: textbook source outranks difficulty; difficult non-book contexts are folded.
const familiarLong={sentence:'De flesta människor som bor i Sverige tycker att det är lätt att läsa svenska.',translation:'La mayoría de las personas que viven en Suecia creen que es fácil leer sueco.',folkReading:true};
const easyFlest={sentence:'De flesta gillar kaffe.',translation:'A la mayoría le gusta el café.'};
const advancedFlest={sentence:'I patientdatabasen finns uppgifter om de allra flesta patienter som behandlades på sjukhuset.',translation:'En la base de datos hay información de la gran mayoría de pacientes tratados en el hospital.'};
assert.equal(sb.vocabularyRankContexts([easyFlest,advancedFlest,familiarLong])[0].sentence,familiarLong.sentence);
assert.equal(sb.vocabularyDisplayContexts([easyFlest,advancedFlest,familiarLong]).visible[0].sentence,familiarLong.sentence);
assert.equal(sb.vocabularyDisplayContexts([advancedFlest,easyFlest]).visible[0].sentence,easyFlest.sentence);
assert.equal(sb.vocabularyDisplayContexts([advancedFlest]).visible.length,0);
const folded=sb.compactContextExamplesMarkup([advancedFlest,easyFlest]);assert.ok(folded.indexOf(easyFlest.sentence)<folded.indexOf('<details'));assert.ok(folded.indexOf(advancedFlest.sentence)>folded.indexOf('<details'));
const flest=a1.find(w=>w.sv==='flest');sb.activeLevel='A1';
const fallbackFlest=sb.vocabularyOrderedContexts(flest,false,'A1');assert.equal(fallbackFlest[0].sentence,'De flesta gillar kaffe.');assert.equal(fallbackFlest[1].sentence,'Hon har flest böcker.');
assert.ok(sb.vocabularyContextDifficulty(fallbackFlest[0]).easy);assert.ok(sb.vocabularyContextDifficulty(fallbackFlest[1]).easy);sb.activeLevel='A2';
const linked={folk:true,sourcePage:18,example:familiarLong};assert.equal(sb.vocabularyAttachedContext(linked,linked.example).folkReading,true);
const authored={folk:true,sourcePage:18,example:{...easyFlest,newExample:true}};assert.equal(sb.vocabularyAttachedContext(authored,authored.example).folkReading,undefined);
const ropa=folk.find(w=>w.sv==='ropa'),tunn=folk.find(w=>w.sv==='tunn'),latt=folk.find(w=>w.sv==='lätt');
assert.equal(tunn.id,20063);assert.deepEqual(tunn.forms,['tunn','tunt','tunna','tunna']);assert.match(sb.adjectiveSenseMarkup(tunn),/ett tunt papper/);assert.match(sb.adjectiveSenseMarkup(latt),/lätt fjäder/);assert.equal(sb.adjectiveSenseMarkup(ropa),'');
assert.match(sb.vocabularyContextMarkup(ropa),/ropar/);assert.match(sb.vocabularyContextMarkup(tunn),/<strong lang="sv">[^<]*tunna skivor[^<]*<\/strong><small>[^<]*(?:lonchas|rodajas) finas[^<]*<\/small>/);assert.match(sb.vocabularyContextMarkup(folk.find(w=>w.sv==='skriva ut')),/recept/);
assert.match(sb.vocabularyContextMarkup(folk.find(w=>w.sv==='duka av')),/duka av/);
assert.match(sb.adjectiveSenseMarkup(a1.find(w=>w.sv==='mål')),/fotboll/);assert.match(sb.adjectiveSenseMarkup(a2.find(w=>w.sv==='fil')),/digital fil/);
assert.ok(html.includes('shown&&m!==\'gap\'?vocabularyContextMarkup(w)'));assert.ok(html.includes('shown?adjectiveSenseMarkup(w)'));

// v269: no answer leakage, Unicode speaker formatting and one-letter contrasts.
vm.runInContext(pick('function studyGlossParts(','function vocabularyFace('),sb);
assert.equal(sb.studyGlossText('oír; escuchar (hör här: escucha)'),'oír; escuchar');
assert.equal(sb.studyGlossText('bolsillo (i fickan: en el bolsillo)'),'bolsillo');
assert.equal(sb.studyGlossText('plato (comida)'),'plato (comida)');
assert.equal(sb.studyGlossText('opinar; parecer (en preguntas de opinión); gustar (tycka om)'),'opinar; parecer (en preguntas de opinión); gustar');
assert.match(sb.studyGlossHintMarkup('oír; escuchar (hör här: escucha)'),/hör här/);
assert.doesNotMatch(sb.compactContextExamplesMarkup([{sentence:'Test.',translation:'Prueba.',newExample:true}]),/Ejemplo original/);
assert.match(sb.vocabularyConfusableMarkup({sv:'läder'}),/lä<strong class="confusable-letter">n<\/strong>der/);
assert.match(sb.vocabularyConfusableMarkup({sv:'land'}),/cuero/);
assert.equal(sb.vocabularyConfusableMarkup({sv:'sjukt'}),'');
assert.ok(vm.runInContext('SVEKO_CONFUSABLE_PAIRS.every(([a,b])=>a[0]!==b[0]&&!!confusableDiff(a[1],b[1]))',sb));
assert.equal(sb.confusableDiff('samma','samma'),null);
assert.equal(sb.confusableDiff('läder','länder').right,1);
assert.deepEqual(JSON.parse(JSON.stringify(sb.readingDialogueParts('Linnéa, 46 år: Hej!'))),{speaker:'Linnéa, 46 år',text:'Hej!'});
assert.match(sb.readingParagraphMarkup('Lars-Ove, 62 år: Hej!'),/<b>Lars-Ove, 62 år<\/b>/);
assert.match(sb.medPara('Linnéa, 46 år: Hej!'),/reading-dialogue/);
assert.equal(sb.readingDialogueParts('Vi går hem: nu.'),null);
assert.ok(!html.includes('Consejo del día:'));
assert.ok(!html.includes('Consulta palabras de A1, A2, Folkuniversitetet'));
assert.ok(html.includes('shown?studyGlossHintMarkup(w.es)+vocabularyConfusableMarkup(w)'));
assert.ok(html.includes('sveko-sweden-flag')&&html.includes('min-height:103px'));

const privateFixture=sb.vocabularyPrivateReadingIndex([{id:'ps1-text',body:JSON.stringify({'1':['Test',['Vi går till biblioteket varje dag.','Läkaren skriver ut ett recept idag.','Kort.']]})}]);assert.equal(privateFixture.get('biblioteket').length,1);assert.equal(privateFixture.has('kort'),false);assert.equal(sb.vocabularyContextMatch({sentence:'Läkaren skriver ut ett recept idag.'},new Set(['skriva ut','skriver ut']),new Set(),'skriva ut'),true);
assert.equal(sb.vocabularyContextMatch({sentence:'Läkaren skriver ut ett recept idag.'},new Set(['skriver']),new Set(),'skriva'),false);
console.log('OK: reused bilingual contexts, new example fallback, illustrations, stable IDs and revealed-card render hooks.');
const privatePath=process.env.SVEKO_PRIVATE_CONTEXT_TEST;const privateSelected=new Map();sb.privateSelected=privateSelected; if(privatePath){const rows=JSON.parse(fs.readFileSync(privatePath,'utf8'));const index=sb.vocabularyPrivateReadingIndex(rows);sb.privateTestIndex=index;vm.runInContext('vocabularyPrivateReadingContexts=(forms,ambiguous,lemma)=>{const hit=[...vocabularyContextCandidates(privateTestIndex,forms,ambiguous)].find(x=>x.translation&&vocabularyContextMatch(x,forms,ambiguous,lemma));if(hit)privateSelected.set(hit.sentence,hit);return hit?[hit]:[]}',sb);}
const totals={},pending=[];for(const [level,bank] of [['A1',a1],['A2',a2],['Folk',folk],['SFI',sfi]]){sb.activeLevel=level==='A1'?'A1':'A2';let count=0;let illustrated=0,privateOnly=0;for(const w of bank){if(sb.vocabularyContextMarkup(w))count++;else pending.push({level,id:w.id,lemma:w.sv});if(sb.vocabularyExistingContexts(w,true).some(x=>x.source&&!x.translation))privateOnly++;if(sb.adjectiveSenseMarkup(w))illustrated++;}totals[level]={cards:bank.length,example:count,privateOnly,illustrated};}console.log(JSON.stringify(totals));if(process.env.SVEKO_CONTEXT_PENDING_EXPORT)fs.writeFileSync(process.env.SVEKO_CONTEXT_PENDING_EXPORT,JSON.stringify({totals,pending},null,2)+'\n');if(process.env.SVEKO_PRIVATE_CONTEXT_EXPORT)fs.writeFileSync(process.env.SVEKO_PRIVATE_CONTEXT_EXPORT,JSON.stringify([...privateSelected.values()]));
assert.equal(a1.find(w=>w.id===327).aliases.includes('helst'),true);
assert.equal(a2.find(w=>w.id===71).aliases.includes('hälso'),true);
assert.equal(folk.some(w=>w.sv==='helst'||w.sv==='hälso-'),false);
assert.equal(folk.filter(w=>w.sv==='damma').length,1);
assert.ok(folk.find(w=>w.sv==='damma').aliases.includes('dammat'));
assert.match(sb.adjectiveSenseMarkup(a1.find(w=>w.sv==='tal')),/discurso/);
assert.match(sb.adjectiveSenseMarkup(a2.find(w=>w.sv==='ben')),/hueso/);
console.log('OK: new request lemma deduplication, source examples, and additional semantic illustrations.');

const previous=JSON.parse(fs.readFileSync(path.join(root,'vocab-context-v257-pending.json'),'utf8')).pending;
const byLevel={A1:a1,A2:a2,Folk:folk,SFI:sfi};
assert.equal(previous.length,1259);
for(const {level,id} of previous){const w=byLevel[level].find(x=>x.id===id);assert.ok(w?.extraExamples?.some(x=>x.newExample&&x.sentence&&x.translation),level+':'+id)}
const translatedFixture=sb.vocabularyPrivateReadingIndex([{id:'ps1-text',body:JSON.stringify({'1':['Test',['Vi går till biblioteket varje dag.']]})},{id:'ps1-vocab-examples-v258',body:JSON.stringify([{sentence:'Vi går till biblioteket varje dag.',source:'Test',translation:'Vamos a la biblioteca todos los días.'}])}]);
assert.equal(translatedFixture.get('biblioteket')[0].translation,'Vamos a la biblioteca todos los días.');
assert.doesNotMatch(sb.compactContextExamplesMarkup(translatedFixture.get('biblioteket')),/Lectura: Test|Test/);
assert.match(sb.compactContextExamplesMarkup(translatedFixture.get('biblioteket')),/Vamos a la biblioteca/);
assert.equal(sb.vocabularyOrderedContexts(ropa)[0].sentence,'Hon ropar på sin hund.');
assert.equal(sb.vocabularyOrderedContexts(folk.find(w=>w.sv==='seglingsdag'))[0].sentence,'Vi har haft en fin seglingsdag.');
assert.match(sb.vocabularyContextMarkup(folk.find(w=>w.sv==='släkt')),/Min släkt bor i Sverige/);
assert.match(sb.vocabularyContextMarkup(folk.find(w=>w.sv==='allra')),/allra bästa filmen/);
assert.equal(translatedFixture.get('biblioteket')[0].folkReading,true);
assert.match(sb.adjectiveSenseMarkup(a1.find(w=>w.sv==='skatt')),/tesoro/);
if(privatePath){assert.equal(pending.length,0);assert.ok(Object.values(totals).every(x=>x.privateOnly===0));}
console.log('OK: 1259 original bilingual examples, translated private source join and source attribution.');

