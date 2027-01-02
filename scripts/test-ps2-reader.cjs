const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'ps2-reader.js'),'utf8');
const payload={version:1,pages:Object.fromEntries(Array.from({length:107},(_,i)=>[i+8,i===0?['Anna: Jag läser en bok.','Jag vill lära mig.']:[]])),glosses:{läser:['läsa','leo']},phrases:[['lära mig','lära sig','aprender']]};
let calls=0;
const sandbox={document:{addEventListener(){}},db:{settings:{}},activeProfile:'lis',authUser:{id:'lis'},cloud:{from(table){assert.equal(table,'sveko_readings');return{select(){return{eq(k,v){assert.equal(k,'id');assert.equal(v,'ps2-text-v1');return{async single(){calls++;return {data:{body:JSON.stringify(payload)}}}}}}}}}},bookScreen:'levels',page:'books',window:{scrollTo(){}},render(){},bkSave(){},bkE:s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'),readingTokens:(str,cb)=>str.replace(/[^\W\d_]+/gu,(t,i)=>cb(t,i,null)),readingDialogueParts:s=>{const m=s.match(/^([^:]+): (.*)$/);return m?{speaker:m[1],text:m[2]}:null},topbar:()=>'',bkBtn:(a,b)=>'<button data-bk="'+a+'">'+b+'</button>',toast(){}};
vm.createContext(sandbox);vm.runInContext(src,sandbox);
(async()=>{
assert.equal(vm.runInContext('PS2_INDEX.length',sandbox),11);
assert.equal(vm.runInContext('PS2_SECTIONS.length',sandbox),65);
assert.equal(vm.runInContext('Object.keys(PS2_AUDIO).length',sandbox),44);
assert.deepEqual(Array.from(sandbox.ps2ReadingPages(8)),[8,9]);
assert.equal(sandbox.ps2State().page,8);sandbox.ps2Action('ps2-open');assert.match(sandbox.ps2View(),/Cargando lectura/);await new Promise(r=>setImmediate(r));
let html=sandbox.ps2View();assert.match(html,/Jag/);assert.match(html,/data-dn/);assert.match(html,/Bibliografía/);assert.match(html,/<audio id="dn-track" controls/);assert.doesNotMatch(html,/type="file"|Importar mi libro|Abrir PDF|Página original/);assert.equal(calls,1);
assert.equal(sandbox.ps2WordContext('Jag läser en bok',4,'läser',null).meaning,'leo');assert.equal(sandbox.ps2WordContext('Jag vill lära mig.',14,'mig',null).meaning,'aprender');
sandbox.ps2Action('ps2-quiz-0-0');assert.equal(sandbox.ps2State().quizzes[8][0],0);sandbox.ps2Action('ps2-next');assert.deepEqual(Array.from(sandbox.ps2State().read),[8,9]);assert.equal(sandbox.ps2State().page,10);const lis=sandbox.db;
sandbox.db={settings:{}};sandbox.activeProfile='carla';sandbox.authUser={id:'carla'};sandbox.ps2Scope();assert.equal(sandbox.ps2State().read.length,0);assert.equal(vm.runInContext('ps2Data',sandbox),null);sandbox.ps2View();await new Promise(r=>setImmediate(r));assert.equal(calls,2);sandbox.db=lis;assert.equal(sandbox.ps2State().read.length,2);
const books=fs.readFileSync(path.join(root,'books.js'),'utf8'),index=fs.readFileSync(path.join(root,'index.html'),'utf8'),sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');assert.match(books,/ps2Action\(action\)/);assert.match(index,/ps2-reader\.js\?v=278/);assert.match(sw,/ps2-reader\.js\?v=278/);assert.doesNotMatch(src,/indexedDB|ps2Restore|ps2OpenFile|createObjectURL/);
console.log('OK: cloud loading, 65 sections, 44 audio links, contextual glosses, bibliography, no PDF, profile progress separation, integration');
})().catch(e=>{console.error(e);process.exitCode=1});
