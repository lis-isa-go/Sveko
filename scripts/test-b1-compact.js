const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=fs.existsSync(path.join(__dirname,'b1-course.js'))?__dirname:path.join(__dirname,'..');
const ctx={db:{settings:{}},escapeHTML:s=>String(s).replaceAll('<','&lt;').replaceAll('"','&quot;'),document:{addEventListener(){}},topbar:()=>'<header>Test</header>',progress:(a,b)=>'<div class="progress-track"><div class="progress-fill" style="width:'+100*a/b+'%"></div></div>',console};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,'b1-course.js'),'utf8'),ctx);
vm.runInContext(`
for(let n=1;n<=15;n++){
 const s=b1LessonState(n),words=b1GapWords(n),model=b1DictationView(n,s);
 if((model.match(/data-b1-gap=/g)||[]).length!==words.length)throw Error('Missing gaps '+n);
 if(!b1GapResult(n,words).every(Boolean))throw Error('Correct rejected '+n);
 if(b1GapResult(n,words.map(()=>'' )).some(Boolean))throw Error('Empty accepted '+n);
 b1DictMode='full';if(!b1DictationView(n,s).includes('id="b1-dictation"'))throw Error('Full mode '+n);
 b1DictMode='guided';s.checked.dictation=true;if(!b1DictationView(n,s).includes('Dictado completado'))throw Error('Existing progress lost');
 b1Current=n;const page=b1CoursePage();if(!page.includes('b1-vocab')||!page.includes('b1-check')||!page.includes('b1-info'))throw Error('Missing compact components');
 const header=page.split('<div class="page-head b1-lesson-head">')[1]?.split('<section')[0];
 if(!header||!header.includes('id="b1-lesson-progress"')||!header.includes('actividades')||header.includes('h de estudio')||header.includes(b1E(B1_LESSONS[n-1][6])))throw Error('Compact header '+n);
 const group=page.split('<div class="b1-book-stack">')[1]?.split('<section class="b1-exercises">')[0];
 if(!group||!group.includes('b1-book-blue')||!group.includes('b1-book-purple')||!group.includes('b1-book-orange')||!group.includes('data-b1-check="grammar"')||!group.includes('data-b1-check="workbook"'))throw Error('Three grouped books '+n);
 const exercise=page.split('<section class="b1-exercises">')[1]?.split('<section class="card b1-compact" id="b1-dict-card">')[0];
 if(page.includes('Förberedelse · Nya ord')||page.indexOf('<div class="b1-vocab">')<page.indexOf('<section class="b1-exercises">')||!exercise?.includes('<details class="b1-vocab-review">')||exercise.includes('<details class="b1-vocab-review" open')||exercise.indexOf('data-b1-group="Ordförråd"')>exercise.indexOf('data-b1-group="Grammatik"'))throw Error('Vocabulary order '+n);
 const qs=b1Questions(n),vocab=qs.filter(q=>q.kind==='Ordförråd'),before=b1Score(n);
 if(vocab.length!==12||b1WordsDone(s,qs))throw Error('Vocabulary initial state '+n);
 for(const q of vocab)s.answers[q.id]=q.correct;
 if(!b1WordsDone(s,qs)||b1Score(n).done!==before.done+13||b1Score(n).total!==before.total)throw Error('Vocabulary completion '+n);
 s.checked.words=true;delete s.answers[vocab[0].id];
 if(!b1WordsDone(s,qs))throw Error('Legacy vocabulary completion '+n);
 const reading=page.split('<section class="card b1-compact b1-reading-card b1-book-blue">')[1]?.split('</section>')[0];
 if(!reading||!reading.includes('data-b1-check="read"')||!reading.includes('data-b1-check="audio"')||!reading.includes('<details class="b1-listen">')||reading.includes('<details class="b1-listen" open'))throw Error('Reading audio disclosure '+n);
 if((reading.match(/<audio /g)||[]).length!==B1_LESSONS[n-1][5].length||page.includes('<h2>Lyssna</h2>'))throw Error('Lost or duplicate audio '+n);
 for(const track of B1_LESSONS[n-1][5])if(!reading.includes(B1_AUDIO[track-1]))throw Error('Incorrect track '+track);
 s.checked.audio=true;s.checked.read=true;const completed=b1CoursePage();
 const label={textContent:''},fill={style:{}},card={querySelector:q=>q==='strong'?label:fill};
 document.getElementById=()=>({querySelectorAll:()=>[],querySelector:q=>q==='#b1-lesson-progress'?card:null});
 b1UpdateSummary(n);
 if(!label.textContent.startsWith(b1Pct(n)+' %')||fill.style.width!==b1Pct(n)+'%')throw Error('Live header progress '+n);
 if(!completed.includes('data-b1-check="audio" checked')||!completed.includes('data-b1-check="read" checked'))throw Error('Completion lost '+n);

}
b1Current=0;if(!b1CoursePage().includes('Lektion 15')||b1CoursePage().includes('<h2>Material</h2>'))throw Error('Shelf');
console.log('PASS: 15 guided dictations, full mode, retained completion, accessible checks and material info');
`,ctx);
