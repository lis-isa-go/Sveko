const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=fs.existsSync(path.join(__dirname,'b1-course.js'))?__dirname:path.join(__dirname,'..');
const listeners={},label={textContent:''},fill={style:{}},card={querySelector:q=>q==='strong'?label:fill},panel={innerHTML:''};
const ctx={db:{settings:{}},escapeHTML:s=>String(s).replaceAll('<','&lt;').replaceAll('"','&quot;'),document:{addEventListener:(type,fn)=>listeners[type]=fn,getElementById:id=>id==='b1-practice'?panel:id==='content'?{querySelectorAll:()=>[],querySelector:q=>q==='#b1-lesson-progress'?card:null}:null},topbar:()=>'<header>Test</header>',progress:(a,b)=>'<div class="progress-track"><div class="progress-fill" style="width:'+100*a/b+'%"></div></div>',markLearningDay:()=>{},save:()=>{},toast:()=>{},page:'b1-course',console,window:{scrollTo(){}},render:()=>{}};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,'b1-course.js'),'utf8'),ctx);
vm.runInContext(`
for(let n=1;n<=15;n++){
 b1Current=n;b1Assessment=false;b1SelectPractice(n,'Ordförråd');
 const s=b1LessonState(n),qs=b1Questions(n),before=b1Score(n);
 if(qs.length!==30||new Set(qs.map(q=>q.id)).size!==30||before.total!==35)throw Error('Coverage '+n);
 const page=b1CoursePage();
 if(page.includes('Förberedelse · Nya ord')||page.includes('id="b1-dict-card"')||page.includes('Tala · Diskussion')||page.includes('Skrivuppgift'))throw Error('Redundant activities '+n);
 if(!page.includes('id="b1-lesson-progress"')||page.includes('h de estudio')||page.includes(b1E(B1_LESSONS[n-1][6])))throw Error('Header '+n);
 const books=page.split('<div class="b1-book-stack">')[1]?.split('<section class="b1-exercises">')[0];
 if(!books||!books.includes('b1-book-blue')||!books.includes('b1-book-purple')||!books.includes('b1-book-orange')||!books.includes('data-b1-check="grammar"')||!books.includes('data-b1-check="workbook"'))throw Error('Books '+n);
 const reading=books.split('<section class="card b1-compact b1-reading-card b1-book-blue">')[1]?.split('</section>')[0];
 if(!reading||!reading.includes('data-b1-check="read"')||!reading.includes('data-b1-check="audio"')||!reading.includes('<details class="b1-listen">')||(reading.match(/<audio /g)||[]).length!==B1_LESSONS[n-1][5].length)throw Error('Audio '+n);
 for(const track of B1_LESSONS[n-1][5])if(!reading.includes(B1_AUDIO[track-1]))throw Error('Wrong audio '+n);
 if(!page.includes('<details class="b1-vocab-review">')||page.includes('<details class="b1-vocab-review" open')||page.indexOf('<div class="b1-vocab">')<page.indexOf('<section class="b1-exercises">'))throw Error('Vocabulary order '+n);
 if((page.match(/class="b1-practice-question"/g)||[]).length!==1)throw Error('Too many questions '+n);
 for(let k=0;k<B1_PRACTICE_KINDS.length;k++){
  const kind=B1_PRACTICE_KINDS[k],expected=[12,8,3,4,3][k];b1SelectPractice(n,kind);
  const items=b1ActiveQuestions(n),markup=b1PracticeView(n);
  if(items.length!==expected||!markup.includes('data-b1="practice-kind-'+k+'" aria-pressed="true"'))throw Error('Category '+kind);
  if(k>=3&&!markup.includes('data-b1-input-form'))throw Error('Written answer '+kind);
  for(const [i,q] of items.entries()){b1PracticeIndex=i;b1SubmitAnswer(n,q,q.input?' '+q.correct.toUpperCase()+' ':q.correct);if(s.answers[q.id]!==q.correct)throw Error('Correct rejected '+q.id);}
 }
 if(!b1WordsDone(s,qs)||!s.checked.words)throw Error('Vocabulary completion '+n);
 for(const k of b1Tasks(n))s.checked[k]=true;
 if(b1Pct(n)!==100)throw Error('Progress '+n);
 s.checked.oral=true;s.checked.dictation=true;s.checked.writing=true;s.draft='Min gamla text.';
 const archive=b1CoursePage();if(!archive.includes('Tidigare uppgifter')||!archive.includes('Min gamla text.'))throw Error('Legacy draft '+n);
}
for(const n of [3,6,9,12,15]){
 b1Current=n;b1Assessment=true;b1SelectPractice(n);
 const qs=b1TestQuestions(n),markup=b1CoursePage();
 if(qs.length!==(n===15?60:24)||!markup.includes('rätt')||(markup.match(/class="b1-practice-question"/g)||[]).length!==1||qs.some(q=>q.input))throw Error('Assessment '+n);
}
b1Current=0;b1Assessment=false;if(!b1CoursePage().includes('Lektion 15'))throw Error('Shelf');
console.log('PASS: 15 lessons, 450 questions, 150 new, 5 categories, compact practice, normalized input, legacy records, all audio, assessments and progress');
`,ctx);
// Verify actual interaction path, category selection and keyboard submit, with a stub DOM.
vm.runInContext("b1Current=1;b1Assessment=false;b1SelectPractice(1,'Ordförråd')",ctx);
listeners.click({target:{closest:()=>({dataset:{b1:'practice-kind-3'}})}});
if(!panel.innerHTML.includes('data-b1-input-form'))throw Error('Category button failed');
let q=vm.runInContext('b1ActiveQuestions(1)[b1PracticeIndex]',ctx),prevented=false;
listeners.submit({target:{matches:()=>true,dataset:{b1InputForm:q.id},elements:{answer:{value:q.correct}}},preventDefault:()=>{prevented=true}});
if(!prevented||!panel.innerHTML.includes('✓ Rätt!'))throw Error('Form submit failed');
listeners.click({target:{closest:()=>({dataset:{b1:'practice-next'}})}});
if(vm.runInContext('b1PracticeIndex',ctx)!==1)throw Error('Next failed');
listeners.click({target:{closest:()=>({dataset:{b1:'practice-prev'}})}});
if(vm.runInContext('b1PracticeIndex',ctx)!==0)throw Error('Previous failed');
console.log('PASS: category click, written submission, next/previous');
