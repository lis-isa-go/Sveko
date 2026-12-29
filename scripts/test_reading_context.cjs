'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','books.js'),'utf8');
const sandbox={document:{addEventListener(){}},escapeHTML:s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))};
vm.createContext(sandbox);vm.runInContext(src,sandbox);
const {readingMatches,readingLexemes,readingSense,readingTokens,readingLookupCandidates,dnWords,bkPages}=sandbox;
const context=(s,word)=>{const t=readingLexemes(s),i=t.findIndex(x=>x.word===word);return readingMatches(s).find(x=>x.start<=t[i].start&&x.end>=t[i].end)||readingSense(s,t,i)};
const cases=[
 ['Vi går hem i stället.','stället','istället'],['Hon läser i stället för att vänta.','stället','istället för'],['Jag väljer te istället.','istället','istället'],
 ['Jag undrar vad han åt.','åt','äta'],['Hon åt middag.','åt','äta'],['Han vinkade åt mig.','åt','åt'],
 ['De skiljs åt.','åt','skiljas åt'],['Gå åt höger.','åt','åt höger'],['Det finns mycket mygg.','mygg','mygg'],
 ['Tänk om tåget är sent!','tänk','tänk om'],['Kom nu så lägger vi oss.','lägger','lägga sig'],
 ['Lägger ni er tidigt?','ni','lägga sig'],['Vi lägger oss tidigt.','oss','lägga sig'],['Lägg dig nu!','lägg','lägga sig'],
 ['Sätter han sig?','sätter','sätta sig'],['Kände hon sig sjuk?','kände','känna sig'],['Tar du av dig jackan?','tar','ta av sig'],
 ['Även om det regnar.','även','även om'],['Hon bytte om före passet.','om','byta om'],['Vi passar på att vila.','på','passa på'],['Vi läser i lugn och ro.','ro','i lugn och ro'],['Hon tar emot en patient.','emot','ta emot'],['Han tar hand om sin far.','hand','ta hand om'],['Vi har tyckt om maten.','om','tycka om'],['Tänk om och försök igen.','tänk','tänka om'],['Vi tar kaffe i stället för te.','stället','istället för'],['Jag vet att han var här.','var','vara'],
 ['Var bor du?','var','var'],['Hon såg en bil.','såg','se'],['Jag får hjälp.','får','få'],['Vi går hem.','hem','hem'],['Det är mitt hem.','hem','hem'],['Hela dagen regnar det.','hela','hel'],['De vill rädda hunden.','rädda','rädda'],['Barnen är rädda.','rädda','rädd'],
 ['På vägen hem såg jag en katt.','hem','hem'],['Ett tryggt hem.','hem','hem'],['Hela semestern regnade det.','hela','hel'],
 ['Det är svårt.','svårt','svår'],['De fattade ett svårt beslut.','svårt','svår'],['De arbetar hårt.','hårt','hårt'],
 ['Hon talar högt.','högt','högt'],['Ett högt torn.','högt','hög'],['Vi vaknar tidigt.','tidigt','tidigt'],
 ['Det är helt normalt.','helt','helt'],['Ett helt år.','helt','hel'],['Han läser svenska.','svenska','svenska'],
 ['Svenska studenter läser.','svenska','svensk'],['En del av gruppen.','del','del'],['Hon gick snabbt.','snabbt','snabbt'],
 ['På gott humör.','gott','god'],['Vi har rest.','rest','resa'],['Kort därefter kom de.','kort','kort'],['Några kort från resan.','kort','kort'], ['Jag vill vara hemma.','vara','vara'],['En vara kostar pengar.','vara','vara'],['Jag ska få hjälp.','få','få'],['Vi ska resa.','resa','resa'],['En lång resa.','resa','resa'],['Bara tre dagar.','bara','bara'],['Bara ben.','bara','bar'],['Hon har svårt att sova.','svårt','svår'],['Klockan 10 går jag.','klockan','klocka'],['Hon går långsamt.','långsamt','långsamt'],
 ['Jag vill inte vara ensam.','vara','vara'],['Jag ska inte tro på det.','tro','tro'],
 ['Vi kunde inte resa.','resa','resa'],['Jag vill inte få problem.','få','få'],['Hon bara målar.','bara','bara'],
 ['Bussen går hem till mamma.','hem','hem'],['Jag följde henne hem.','hem','hem'],['Vår nya lärare är snäll.','vår','vår'],
 ['Du har rätt i det.','rätt','rätt'],['Jag vill ha rätt skor.','rätt','rätt'],
 ['Något fel hände.','fel','fel'],['Åt fel håll.','fel','fel'],['Det är för sent.','sent','sent'],
 ['Ett sent svar.','sent','sen'],['Hennes död var oväntad.','död','död'],['Han är död.','död','död'],
 ['Vi kan lika mycket.','lika','lika'],['Hon är svensk.','svensk','svensk'],['Den kalla luften.','kalla','kall'],
 ['Ett öppet hus.','öppet','öppen'],['Det är fullt av vatten.','fullt','full'],['De är rädda för hunden.','rädda','rädd'],
 ['Som vanligt.','vanligt','vanlig'],['Gå rakt fram.','rakt','rakt'],['Ett djupt andetag.','djupt','djup'],
 ['Hon sover djupt.','djupt','djupt'],['Tio kronor.','kronor','krona'],['Den döda fågeln.','döda','död'],
 ['Han har redan gått.','redan','redan'],['Jag talar engelska.','engelska','engelska'],['Ett speciellt ljus.','speciellt','speciell']
];
for(const [line,word,base] of cases)assert.equal(context(line,word)?.base,base,line);
for(const line of ['tänk, om','även. Om','lägger vi dig','han lägger mig','lägger, vi oss','myggorna'])assert.equal(readingMatches(line).length,0,line);
assert.equal(context('åt','åt'),null);
assert.equal(context('kort','kort'),null);
assert.equal(context('Jag vill inte vara ensam.','vara').pos,'verb');
assert.equal(context('Jag vill ha rätt skor.','rätt').pos,'adjective');
assert.equal(context('Något fel hände.','fel').pos,'noun-ett');
assert.equal(context('Han är död.','död').pos,'adjective');
assert.equal(context('Hennes död var oväntad.','död').pos,'noun-en');
assert.equal(context('redan','redan'),null);
assert.equal(context('Vår nya lärare är snäll.','vår').pos,'pronoun');
assert.equal(context('Hon talar högt.','högt').pos,'adverb');
assert.equal(context('Ett högt torn.','högt').pos,'adjective');
assert.equal(context('Några kort från resan.','kort').pos,'noun-ett');
assert.equal(readingTokens('Tänk om!',t=>t),'Tänk om!');
assert.match(dnWords('Tänk om!'),/data-phrase/);
assert.match(bkPages([['Jag åt.', ['yo','comí']]],1)[0],/äta/);
const entries=[{lemma:'åt',pos:'prep',forms:['åt']},{lemma:'äta',pos:'verb',forms:['äter','åt']},{lemma:'mygg',pos:'noun-ett',forms:['mygg','myggen']}];
const clean=s=>s.toLowerCase();
assert.equal(readingLookupCandidates(entries,'åt','åt',null,clean).exact.length,2);
assert.equal(readingLookupCandidates(entries,'åt','åt',context('Han åt.','åt'),clean).exact[0].lemma,'äta');
assert.equal(readingLookupCandidates(entries,'åt','åt',context('Han åt.','åt'),clean).alternatives.length,2);
console.log('OK: '+cases.length+' context cases, 6 negative controls, rendering, ambiguous choice and contextual priority.');
// Optional private corpus; never published or downloaded by CI.
if(process.argv[2]){
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'..','vocab-review-catalog.json')));
 const totals={};let ambiguous=new Map();
 for(const file of fs.readdirSync(process.argv[2]).filter(x=>/^(text|practice|emma|frost|utv|valda)\.json$/.test(x))){
  const data=JSON.parse(fs.readFileSync(path.join(process.argv[2],file))),practice=file==='practice.json';
  const sections=Array.isArray(data)?data:Object.values(data);
  const lines=sections.flatMap(row=>practice?(typeof row==='string'?row.split(/\n\s*\n/):row.map(x=>x[0])):row[1]);
  const counts={sections:sections.length,paragraphs:lines.length,tokens:0,expressions:0,contextual:0,ambiguous_without_context:0};
  for(const line of lines){
   const tokens=readingLexemes(line),hits=readingMatches(line);
   counts.tokens+=tokens.length;counts.expressions+=hits.length;
   assert.equal(readingTokens(line,t=>sandbox.escapeHTML(t)),sandbox.escapeHTML(line),'reading text preservation');
   const rendered=dnWords(line);assert.equal((rendered.match(/data-dn=/g)||[]).length,tokens.length);
   for(let i=0;i<tokens.length;i++){
    const t=tokens[i],phrase=hits.find(x=>t.start>=x.start&&t.end<=x.end),sense=phrase?null:readingSense(line,tokens,i);
    if(sense)counts.contextual++;
    const lemmas=new Set((catalog.terms[t.word]||[]).map(x=>x.split(':').slice(2).join(':').toLowerCase()));
    if(!sense&&!phrase&&lemmas.size>1){counts.ambiguous_without_context++;ambiguous.set(t.word,(ambiguous.get(t.word)||0)+1)}
   }
  }
  if(practice)sections.forEach((row,i)=>assert.ok(bkPages(row,i+1).length));
  totals[file]=counts;
 }
 console.log(JSON.stringify({totals,frequent_ambiguities:[...ambiguous].sort((a,b)=>b[1]-a[1]).slice(0,20)},null,2));
}
// v256: contextual particle verbs and separated forms; no crossing punctuation.
const particleTests=[
 ['Jag skriver ut ett recept på medicin.','skriva ut','recetar'],
 ['Läkaren skriver ut patienten med ett recept.','skriva ut','dar el alta'],
 ['Hon skrev ut dokumentet.','skriva ut','imprimir'],
 ['Hon skriver ut en lista över recept.','skriva ut','imprimir'],
 ['Skriver du ut receptet?','skriva ut','recetar'],
 ['Doktorn skriver inte ut medicinen.','skriva ut','recetar'],
 ['Efter maten ska vi duka av bordet.','duka av','recoger la mesa'],
 ['Dukade ni av bordet?','duka av','recoger la mesa'],
 ['Vi dukade inte av bordet.','duka av','recoger la mesa'],
 ['När går vi ner i vikt?','gå ner i vikt','perder peso'],
 ['De har bokat om besöket.','boka om','cambiar'],
 ['Vi lämnar in uppgiften.','lämna in','entregar'],
 ['Barnet äter upp maten.','äta upp','comerse'],
 ['Vi andas in och andas ut.','andas in','inhalar'],
];
for(const [line,base,meaning] of particleTests){const h=readingMatches(line).find(x=>x.base===base);assert.ok(h,line);assert.ok(h.meaning.includes(meaning),line+' '+h.meaning)}
for(const line of ['Han skriver ett recept.','Vi dukar bordet.','Hon skriver. Ut kom han.','Han skriver du ut receptet.'])assert.equal(readingMatches(line).length,0,line);
assert.match(dnWords('Hon skriver ut receptet.'),/skriva ut/);
console.log('OK: '+particleTests.length+' additional particle cases, 4 negative controls, reading markup.');
const v257Cases=[
 ['Vi ställer in mötet.','ställa in','cancelar'],
 ['Hon ställer in temperaturen.','ställa in','ajustar'],
 ['Han sätter på radion.','sätta på','encender'],
 ['Hon hoppade av kursen.','hoppa av','abandonar'],
 ['Hon tar ut pengar.','ta ut','retirar dinero'],
 ['Han tar upp frågan.','ta upp','plantear'],
 ['Läkaren sätter in behandling.','sätta in','instaurar'],
 ['Hon lägger om förbandet.','lägga om','vendaje'],
 ['Han slår på lampan.','slå på','encender'],
 ['Vi slår av datorn.','slå av','apagar']
];
for(const [sentence,base,meaning] of v257Cases){
 const hit=readingMatches(sentence).find(x=>x.base===base);
 assert.ok(hit,sentence);assert.ok(hit.meaning.includes(meaning),sentence+' '+hit.meaning);
}
console.log('OK: 10 v257 contextual particle senses.');
