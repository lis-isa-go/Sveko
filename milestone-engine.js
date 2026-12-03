/* Sveko · Recuerdos de Suecia: un hito por cada 100 palabras dominadas.
   Fotos privadas en IndexedDB de ESTE navegador (no publicadas ni incluidas
   en Supabase ni en GitHub). Los hitos se sincronizan con el progreso.
*/
const MILESTONE_STEP=100, MILESTONE_MAX_PHOTOS=14;
const MILESTONE_MESSAGES=[
 'Un pequeño recordatorio de por qué estamos luchando tanto. 🇸🇪',
 'Detrás de cada palabra hay un sueño que compartimos. 💚',
 'Cien palabras menos. Un poquito más cerca de Suecia.',
 'Porque todo este esfuerzo tiene un destino. ✨',
 'Seguimos construyendo nuestro futuro, palabra a palabra.',
 'No se trata solo del idioma. Se trata de todo lo que queremos vivir.',
 'Vårt nästa kapitel väntar. Nuestro próximo capítulo nos espera.'
];
let milestoneQueue=[],milestoneShowing=false,milestoneModalUrl=null,milestoneShowToken=0;
const milestoneAlbumCache=new Map();
let milestoneDbPromise=null,milestonePhotoUrls=[];
function milestoneCount(level=activeLevel){
 const list=level==='A2'?WORDS_A2:WORDS_A1,prefix=level==='A2'?'a2:':'';
 return list.filter(w=>!w.duplicateOf&&db.records[prefix+w.id]?.archived===true).length;
}
function milestoneInit(){
 if(!activeProfile)return;
 db.milestones ||= {};
 for(const level of ['A1','A2']){
  const count=milestoneCount(level);
  if(!db.milestones[level]||typeof db.milestones[level]!=='object'){
   // Los hitos anteriores a instalar esta función no interrumpen el estudio.
   db.milestones[level]={last:count,unlocked:[]};
  }
  const state=db.milestones[level];
  if(!Array.isArray(state.unlocked))state.unlocked=[];
  if(!Number.isFinite(state.last))state.last=count;
 }
}
function milestoneCheckSaved(){
 if(!activeProfile)return;
 milestoneInit();
 const state=db.milestones[activeLevel],count=milestoneCount();
 const before=Math.max(0,Number(state.last)||0);
 const max=Math.min(14*MILESTONE_STEP,Math.floor(count/MILESTONE_STEP)*MILESTONE_STEP);
 for(let threshold=MILESTONE_STEP;threshold<=max;threshold+=MILESTONE_STEP){
  if(before<threshold&&!state.unlocked.includes(threshold)){
   state.unlocked.push(threshold);
   milestoneQueue.push({profile:activeProfile,level:activeLevel,threshold});
  }
 }
 state.last=count;
 if(milestoneQueue.length)Promise.resolve().then(milestoneShowNext);
}
function milestoneOpenDb(){
 if(milestoneDbPromise)return milestoneDbPromise;
 milestoneDbPromise=new Promise((resolve,reject)=>{
  if(!window.indexedDB)return reject(new Error('Este navegador no permite guardar fotos'));
  const r=window.indexedDB.open('sveko-private-recuerdos-v1',1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('albums'))r.result.createObjectStore('albums')};
  r.onsuccess=()=>resolve(r.result);
  r.onerror=()=>reject(r.error||new Error('No se pudo acceder al almacenamiento privado'));
 }).catch(err=>{milestoneDbPromise=null;throw err});
 return milestoneDbPromise;
}
async function milestoneReadAlbum(profile=activeProfile){
 if(milestoneAlbumCache.has(profile))return milestoneAlbumCache.get(profile);
 const database=await milestoneOpenDb();
 const list=await new Promise((resolve,reject)=>{
  const tx=database.transaction('albums','readonly');
  const req=tx.objectStore('albums').get(profile);
  req.onsuccess=()=>resolve(req.result||[]);
  req.onerror=()=>reject(req.error);
 });
 const album=Array.isArray(list)?list.filter(x=>x&&x.blob instanceof Blob):[];
 milestoneAlbumCache.set(profile,album);
 return album;
}
async function milestoneWriteAlbum(profile,album){
 const database=await milestoneOpenDb();
 await new Promise((resolve,reject)=>{
  const tx=database.transaction('albums','readwrite');
  tx.oncomplete=resolve;
  tx.onerror=()=>reject(tx.error);
  tx.objectStore('albums').put(album,profile);
 });
 milestoneAlbumCache.set(profile,album);
}
function milestonePhotoHtml(){
 const reached=Math.floor(milestoneCount()/100)*100;
 return '<div class="card milestone-settings-card"><h2>📷 Nuestros recuerdos</h2>'+
  '<p class="muted small">Cada 100 palabras marcadas como «Me la sé» aparecerá una foto vuestra y un mensaje especial. '+(reached?'Ya has alcanzado '+reached+' palabras dominadas en '+escapeHTML(activeLevel)+'. ':'')+'Puedes añadir hasta 14 fotos: se irán alternando en cada hito.</p>'+
  '<label class="btn btn-soft milestone-upload-label">📷 Añadir fotos <input type="file" id="milestonePhotoFile" accept="image/*" multiple hidden></label>'+
  '<p class="muted tiny">Las fotos se guardan solo en este navegador. No se suben a GitHub ni se sincronizan con otros dispositivos; si cambiáis de móvil o borráis los datos del navegador, tendréis que volver a añadirlas. Carla puede subir las mismas en su iPad. Los hitos sí se guardan con su cuenta.</p>'+
  '<div id="milestonePhotoGallery" class="milestone-photo-gallery" aria-live="polite"><span class="muted small">Cargando tus fotos…</span></div>'+
  (reached>=100?'<button type="button" class="btn btn-plain btn-sm" data-milestone="preview">Ver último recuerdo ✨</button>':'')+
  '</div>';
}
async function milestoneCompress(file){
 if(!file?.type?.startsWith('image/'))throw Error('Selecciona una imagen');
 if(file.size>15*1024*1024)throw Error('La foto pesa demasiado (máximo 15 MB)');
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();
  await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('No se pudo leer la imagen'));img.src=url});
  const ratio=Math.min(1,1400/Math.max(img.naturalWidth||1,img.naturalHeight||1));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));
  canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('No se pudo preparar la foto');
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.84));
  if(!blob)throw Error('No se pudo optimizar la foto');
  return blob;
 }finally{URL.revokeObjectURL(url)}
}
async function milestoneUpload(input){
 const profile=activeProfile;
 const files=[...(input.files||[])];input.value='';
 if(!files.length)return;
 if(!window.indexedDB){toast('Este navegador no permite guardar fotos.');return}
 try{
  let album=[...await milestoneReadAlbum(profile)];
  if(album.length>=MILESTONE_MAX_PHOTOS){toast('Ya hay 14 fotos. Puedes eliminar alguna antes de añadir más.');return}
  let added=0;
  for(const file of files.slice(0,MILESTONE_MAX_PHOTOS-album.length)){
   try{
    const blob=await milestoneCompress(file);
    album.push({id:'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),blob});
    added++;
   }catch(e){toast(e.message||'Una imagen no se pudo cargar')}
  }
  if(added){
   await milestoneWriteAlbum(profile,album);
   if(activeProfile===profile&&page==='settings')milestoneHydrateGallery();
   toast(added===1?'Foto guardada en este dispositivo.':'Fotos guardadas en este dispositivo: '+added);
  }
 }catch(e){toast('No se pudieron guardar las fotos: '+(e.message||'error de almacenamiento'))}
}
async function milestoneRemovePhoto(id){
 const profile=activeProfile;
 try{
  const album=(await milestoneReadAlbum(profile)).filter(item=>item.id!==id);
  await milestoneWriteAlbum(profile,album);
  if(profile===activeProfile&&page==='settings')milestoneHydrateGallery();
 }catch(e){toast('No se pudo eliminar la foto')}
}
function milestoneCleanupGallery(){for(const url of milestonePhotoUrls)URL.revokeObjectURL(url);milestonePhotoUrls=[]}
async function milestoneHydrateGallery(){
 const profile=activeProfile,element=document.getElementById('milestonePhotoGallery');
 if(!element)return;
 try{
  const album=await milestoneReadAlbum(profile);
  if(profile!==activeProfile||element!==document.getElementById('milestonePhotoGallery'))return;
  milestoneCleanupGallery();
  if(!album.length){element.innerHTML='<p class="muted small">Todavía no has añadido fotos. Sube algunas de vuestras experiencias o de vuestros planes para Suecia. 💚</p>';return}
  element.innerHTML=album.map((photo,i)=>{
   const url=URL.createObjectURL(photo.blob);milestonePhotoUrls.push(url);
   return '<div class="milestone-thumb"><img alt="Recuerdo '+(i+1)+'" src="'+url+'"><button class="milestone-delete" data-milestone="remove" data-photo-id="'+escapeHTML(photo.id)+'" aria-label="Eliminar foto '+(i+1)+'" title="Eliminar esta foto">×</button></div>';
  }).join('');
 }catch(e){
  if(element)element.textContent='Las fotos están disponibles en este dispositivo si el navegador permite almacenamiento privado.';
 }
}
function milestoneDismiss(){
 milestoneShowToken++;
 const modal=document.getElementById('svekoMilestoneOverlay');
 if(modal)modal.remove();
 if(milestoneModalUrl){URL.revokeObjectURL(milestoneModalUrl);milestoneModalUrl=null}
 milestoneShowing=false;
 milestoneShowNext();
}
async function milestoneShow(level,threshold,profile=activeProfile){
 if(!activeProfile||profile!==activeProfile)return;
 milestoneShowing=true;
 const token=++milestoneShowToken;
 const modal=document.createElement('div');modal.id='svekoMilestoneOverlay';
 modal.className='milestone-modal-backdrop';modal.setAttribute('role','presentation');
 const phrase=MILESTONE_MESSAGES[((threshold/MILESTONE_STEP)-1)%MILESTONE_MESSAGES.length];
 const remaining=Math.max(0,(level==='A1'?WORDS_A1:WORDS_A2).filter(w=>!w.duplicateOf).length-threshold);
 modal.innerHTML='<div class="milestone-modal" role="dialog" aria-modal="true" aria-labelledby="milestoneModalTitle">'+
 '<button type="button" class="milestone-close" data-milestone="close" aria-label="Cerrar recuerdo">×</button>'+
 '<div class="milestone-photo-frame" id="milestonePhotoFrame"><div class="milestone-no-photo">🇸🇪</div></div>'+
 '<p class="milestone-eyebrow">'+escapeHTML(level)+' · '+threshold+' PALABRAS DOMINADAS</p>'+
 '<h2 id="milestoneModalTitle">¡Un pequeño gran paso!</h2><p class="milestone-phrase">'+escapeHTML(phrase)+'</p>'+
 '<p class="milestone-count">'+remaining.toLocaleString('es-ES')+' palabras por aprender</p>'+
 '<button type="button" class="btn btn-dark" data-milestone="close">Seguir aprendiendo 💚</button></div>';
 document.body.appendChild(modal);
 modal.querySelector('[data-milestone="close"]')?.focus();
 try{
  const album=await milestoneReadAlbum(profile);
  if(token!==milestoneShowToken||modal!==document.getElementById('svekoMilestoneOverlay')||profile!==activeProfile)return;
  const frame=document.getElementById('milestonePhotoFrame');
  if(album.length){
   const photo=album[((threshold/100)-1)%album.length];
   if(photo){milestoneModalUrl=URL.createObjectURL(photo.blob);
    frame.innerHTML='<img class="milestone-photo" alt="Un recuerdo que os motiva a seguir estudiando sueco" src="'+milestoneModalUrl+'">';}
  }else{
   frame.innerHTML='<div class="milestone-no-photo">📷<small>Añade fotos en Ajustes → Nuestros recuerdos para verlas aquí.</small></div>';
  }
 }catch(e){
  const frame=document.getElementById('milestonePhotoFrame');
  if(frame&&token===milestoneShowToken)frame.innerHTML='<div class="milestone-no-photo">💚</div>';
 }
}
function milestoneShowNext(){
 if(milestoneShowing||!activeProfile||!syncReady||!authUser)return;
 while(milestoneQueue.length){
  const hit=milestoneQueue.shift();
  if(hit.profile!==activeProfile)continue;
  milestoneShow(hit.level,hit.threshold,hit.profile);return;
 }
}
function milestonePreview(){
 const last=Math.floor(milestoneCount()/MILESTONE_STEP)*MILESTONE_STEP;
 if(last<100){toast('El primer recuerdo aparecerá al dominar 100 palabras.');return}
 if(milestoneShowing)milestoneDismiss();
 milestoneShow(activeLevel,Math.min(last,1400),activeProfile);
}
function milestoneHandleClick(btn){
 const action=btn.dataset.milestone;
 if(action==='close'){milestoneDismiss();return}
 if(action==='remove'){milestoneRemovePhoto(btn.dataset.photoId);return}
 if(action==='preview'){milestonePreview()}
}

document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.getElementById('svekoMilestoneOverlay')){event.preventDefault();milestoneDismiss()}});
