const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const stub={db:{settings:{}},escapeHTML:s=>String(s).replaceAll('<','&lt;').replaceAll('"','&quot;'),document:{addEventListener(){}},topbar:()=>'<header>Test</header>',progress:(a,b)=>'<div>'+a+'/'+b+'</div>',console};
vm.createContext(stub);
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,fs.existsSync(require('node:path').join(__dirname,'b1-course.js'))?'':'..','b1-course.js'),'utf8'),stub);
vm.runInContext(`
if(B1_LESSONS.length!==15||B1_AUDIO.length!==21||B1_DICTATION.length!==15)throw Error('Coverage');
if(B1_LESSONS.reduce((s,l)=>s+l[4],0)!==60)throw Error('Hours');
if(B1_LESSONS.filter(l=>l[8]).length!==8)throw Error('Writing');
if(B1_LESSONS.flatMap(l=>l[5]).join(',')!==Array.from({length:21},(_,i)=>i+1).join(','))throw Error('Audio links');
for(let n=1;n<=15;n++){
 let qs=b1Questions(n);if(qs.length!==30)throw Error('Questions '+n);
 if(new Set(qs.map(q=>q.id)).size!==30)throw Error('Duplicate question IDs');
 for(const q of qs){if(q.opts.length!==(q.input?1:3)||new Set(q.opts).size!==q.opts.length||!q.opts.includes(q.correct))throw Error('Options '+q.id);}
 b1Current=n;const markup=b1CoursePage();if(!markup.includes('Lektion '+n)||!markup.includes('id="b1-practice"')||!markup.includes(B1_AUDIO[B1_LESSONS[n-1][5][0]-1]))throw Error('Rendering '+n);
 const s=b1LessonState(n);for(const q of qs)s.answers[q.id]=q.correct;for(const k of b1Tasks(n))s.checked[k]=true;
 if(b1Pct(n)!==100)throw Error('Progress '+n);
}
for(const n of [3,6,9,12,15]){b1Current=n;b1Assessment=true;if(!b1CoursePage().includes('rätt'))throw Error('Assessment');}
b1Current=0;b1Assessment=false;if(!b1CoursePage().includes('Lektion 15'))throw Error('Shelf');
const entry=b1FolkEntry('<header>Test</header><div class="course-nav"><button>Volver</button></div><main>vocab</main>');
if(!entry.includes('Volver</button><button type="button" class="btn btn-sm btn-soft" data-b1="open"')||!entry.includes('På svenska! 2')||entry.includes('<h2>Kurser</h2>'))throw Error('Compact entry');
console.log('PASS: 15 lessons, 450 unique questions, 21 audio links, 8 legacy writing tasks, 60h, 5 assessments, rendering and completion');
`,stub)
