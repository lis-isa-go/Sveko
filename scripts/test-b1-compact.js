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
 const reading=page.split('<section class="card b1-compact b1-reading-card">')[1]?.split('</section>')[0];
 if(!reading||!reading.includes('data-b1-check="read"')||!reading.includes('data-b1-check="audio"')||!reading.includes('<details class="b1-listen">')||reading.includes('<details class="b1-listen" open'))throw Error('Reading audio disclosure '+n);
 if((reading.match(/<audio /g)||[]).length!==B1_LESSONS[n-1][5].length||page.includes('<h2>Lyssna</h2>'))throw Error('Lost or duplicate audio '+n);
 for(const track of B1_LESSONS[n-1][5])if(!reading.includes(B1_AUDIO[track-1]))throw Error('Incorrect track '+track);
 s.checked.audio=true;s.checked.read=true;const completed=b1CoursePage();
 if(!completed.includes('data-b1-check="audio" checked')||!completed.includes('data-b1-check="read" checked'))throw Error('Completion lost '+n);

}
b1Current=0;if(!b1CoursePage().includes('Lektion 15')||b1CoursePage().includes('<h2>Material</h2>'))throw Error('Shelf');
console.log('PASS: 15 guided dictations, full mode, retained completion, accessible checks and material info');
`,ctx);
