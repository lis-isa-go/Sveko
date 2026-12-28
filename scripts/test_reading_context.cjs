'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','books.js'),'utf8');
const sandbox={document:{addEventListener(){}},escapeHTML:s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))};
vm.createContext(sandbox);vm.runInContext(src,sandbox);
const {readingMatches,readingLexemes,readingSense,readingTokens,readingLookupCandidates,dnWords,bkPages}=sandbox;
const context=(s,word)=>{const t=readingLexemes(s),i=t.findIndex(x=>x.word===word);return readingMatches(s).find(x=>x.start<=t[i].start&&x.end>=t[i].end)||readingSense(s,t,i)};
const cases=[
 ['Jag undrar vad han åt.','åt','äta'],['Hon åt middag.','åt','äta'],['Han vinkade åt mig.','åt','åt'],
 ['De skiljs åt.','åt','skiljas åt'],['Gå åt höger.','åt','åt höger'],['Det finns mycket mygg.','mygg','mygg'],
 ['Tänk om tåget är sent!','tänk','tänk om'],['Kom nu så lägger vi oss.','lägger','lägga sig'],
 ['Lägger ni er tidigt?','ni','lägga sig'],['Vi lägger oss tidigt.','oss','lägga sig'],['Lägg dig nu!','lägg','lägga sig'],
 ['Sätter han sig?','sätter','sätta sig'],['Kände hon sig sjuk?','kände','känna sig'],['Tar du av dig jackan?','tar','ta av sig'],
 ['Även om det regnar.','även','även om'],['Jag vet att han var här.','var','vara'],
 ['Var bor du?','var','var'],['Hon såg en bil.','såg','se'],['Jag får hjälp.','får','få'],['Vi går hem.','hem','hem'],['Det är mitt hem.','hem','hem'],['Hela dagen regnar det.','hela','hel'],['De vill rädda hunden.','rädda','rädda'],['Barnen är rädda.','rädda','rädd']
];
for(const [line,word,base] of cases)assert.equal(context(line,word)?.base,base,line);
for(const line of ['tänk, om','även. Om','lägger vi dig','han lägger mig','lägger, vi oss','myggorna'])assert.equal(readingMatches(line).length,0,line);
assert.equal(context('åt','åt'),null);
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
