/* Sveko · Recuerdos de Suecia: un hito por cada 100 palabras dominadas.
   Las fotos del álbum común se guardan en Supabase Storage privado.
   IndexedDB se conserva únicamente para importar antiguas fotos locales.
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
 if(!activeProfile||!['A1','A2'].includes(activeLevel))return;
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

/* Fotos compartidas: una biblioteca privada común a las dos cuentas autorizadas.
   Se descargan con el JWT de la sesión, respetando las políticas RLS de Supabase. */
const MILESTONE_BUCKET='sveko-recuerdos-privados';
let milestoneUploadBusy=false,milestoneAlbumLevel='A1',milestoneGalleryRequest=0;
const milestoneFolder=level=>level==='A2'?'a2':'shared';
function milestoneRequireCloud(){
 if(!cloud||!authUser||!syncReady)throw Error('Inicia sesión y comprueba la conexión para ver el álbum compartido.');
 return cloud.storage.from(MILESTONE_BUCKET);
}
async function milestoneLegacyAlbum(profile=activeProfile){
 const database=await milestoneOpenDb();
 return await new Promise((resolve,reject)=>{
  const req=database.transaction('albums','readonly').objectStore('albums').get(profile);
  req.onsuccess=()=>resolve(Array.isArray(req.result)?req.result.filter(p=>p&&p.blob instanceof Blob):[]);
  req.onerror=()=>reject(req.error);
 });
}
async function milestoneReadAlbum(profile=activeProfile,{refresh=false,level=milestoneAlbumLevel}={}){
 const folder=milestoneFolder(level);
 if(!refresh&&milestoneAlbumCache.has(folder))return milestoneAlbumCache.get(folder);
 const storage=milestoneRequireCloud();
 const {data,error}=await storage.list(folder,{limit:100,sortBy:{column:'name',order:'asc'}});
 if(error)throw error;
 const names=(data||[]).filter(f=>f.name&&f.name.endsWith('.jpg')).map(f=>folder+'/'+f.name);
 const photos=[];
 for(const id of names){
  const download=await storage.download(id);
  if(download.error)throw download.error;
  photos.push({id,blob:download.data});
 }
 milestoneAlbumCache.set(folder,photos);
 return photos;
}
function milestoneAlbumClear(level){if(level)milestoneAlbumCache.delete(milestoneFolder(level));else milestoneAlbumCache.clear()}
async function milestoneUploadBlob(blob,level=milestoneAlbumLevel){
 if(activeProfile!=='lis')throw Error('Solo Lis puede administrar el álbum de recuerdos.');
 const storage=milestoneRequireCloud();
 const uuid=window.crypto?.randomUUID?.()||('m'+Date.now().toString(36)+Math.random().toString(36).slice(2));
 const id=milestoneFolder(level)+'/'+Date.now().toString(36)+'-'+uuid+'.jpg';
 const {error}=await storage.upload(id,blob,{contentType:'image/jpeg',cacheControl:'3600',upsert:false});
 if(error)throw error;
 return id;
}

function milestonePhotoHtml(){
 if(activeProfile!=='lis')return '';
 const selected=milestoneAlbumLevel;
 const count=Math.floor(milestoneCount(selected)/100)*100;
 return '<div class="card milestone-settings-card"><h2>📷 Nuestros recuerdos compartidos</h2>'+
  '<p class="muted small">Lis y Carla compartís las fotos de cada nivel, pero desbloqueáis los recuerdos por separado. Hasta 14 fotos en A1 y otras 14 en A2.</p>'+
  '<div class="milestone-level-switch" role="group" aria-label="Elegir álbum de recuerdos">'+
  ['A1','A2'].map(level=>'<button type="button" class="btn '+(level===selected?'btn-dark':'btn-plain')+'" data-milestone="level" data-milestone-level="'+level+'" aria-pressed="'+(level===selected)+'">📸 Álbum '+level+'</button>').join('')+'</div>'+
  '<p class="muted small">Estás editando el álbum <strong>'+selected+'</strong>. '+(count?'En '+selected+' ya has dominado '+count+' palabras.':'')+' Las fotos de A1 se conservan; A2 tiene su propia galería.</p>'+
  '<label class="btn btn-soft milestone-upload-label">📷 Añadir fotos a '+selected+' <input type="file" id="milestonePhotoFile" accept="image/*" multiple hidden></label>'+
  '<button type="button" class="btn btn-plain btn-sm" data-milestone="import-legacy">Importar fotos antiguas a '+selected+'</button>'+
  '<p class="muted tiny">Las fotos se guardan en un álbum privado de Supabase solo para las dos cuentas autorizadas. No están publicadas en GitHub. Evitad mirar la galería si queréis mantener una sorpresa.</p>'+
  '<div id="milestonePhotoGallery" class="milestone-photo-gallery" aria-live="polite"><span class="muted small">Cargando fotos de '+selected+'…</span></div>'+
  (Math.floor(milestoneCount(activeLevel)/100)>=1?'<button type="button" class="btn btn-plain btn-sm" data-milestone="preview">Ver último recuerdo de '+escapeHTML(activeLevel)+' ✨</button>':'')+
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

async function milestoneAddPhotos(blobs){
 if(activeProfile!=='lis')return;
 if(milestoneUploadBusy){toast('Ya se está subiendo un grupo de fotografías.');return}
 milestoneUploadBusy=true;
 const level=milestoneAlbumLevel;
 try{
  let album=await milestoneReadAlbum(activeProfile,{refresh:true,level});
  if(album.length>=MILESTONE_MAX_PHOTOS){toast('El álbum '+level+' ya tiene 14 fotos.');return}
  let added=0;
  for(const blob of blobs.slice(0,Math.max(0,MILESTONE_MAX_PHOTOS-album.length))){
   try{await milestoneUploadBlob(blob,level);added++}
   catch(e){toast('No se pudo subir una foto: '+(e.message||'error de almacenamiento'))}
  }
  if(added){
   milestoneAlbumClear(level);
   if(page==='settings'&&milestoneAlbumLevel===level)await milestoneHydrateGallery();
   toast(added===1?'Foto añadida a '+level+' para Lis y Carla.':added+' fotos añadidas a '+level+' para Lis y Carla.');
  }
 }catch(e){toast('No se pudo abrir el álbum privado: '+(e.message||'error'))}
 finally{milestoneUploadBusy=false}
}
async function milestoneUpload(input){
 if(activeProfile!=='lis')return;
 const files=[...(input.files||[])];input.value='';
 if(!files.length)return;
 const blobs=[];
 for(const file of files){
  try{blobs.push(await milestoneCompress(file))}
  catch(e){toast(e.message||'No se pudo preparar una foto')}
 }
 if(blobs.length)await milestoneAddPhotos(blobs);
}
async function milestoneImportLegacy(){
 if(activeProfile!=='lis')return;
 try{
  const pictures=await milestoneLegacyAlbum(activeProfile);
  if(!pictures.length){toast('No hay fotos antiguas guardadas en este navegador.');return}
  await milestoneAddPhotos(pictures.map(p=>p.blob));
 }catch(e){toast('No se pudieron leer las fotos antiguas: '+(e.message||'error'))}
}
async function milestoneRemovePhoto(id){
 if(activeProfile!=='lis')return;
 if(!/^(shared|a2)\/[a-zA-Z0-9_-]+\.jpg$/.test(id))return;
 if(!window.confirm('¿Eliminar esta foto del álbum de Lis y Carla? Desaparecerá para las dos.'))return;
 try{
  const {error}=await milestoneRequireCloud().remove([id]);
  if(error)throw error;
  milestoneAlbumClear(id.startsWith('a2/')?'A2':'A1');
  if(page==='settings')await milestoneHydrateGallery();
 }catch(e){toast('No se pudo eliminar la foto: '+(e.message||'error'))}
}
function milestoneCleanupGallery(){for(const url of milestonePhotoUrls)URL.revokeObjectURL(url);milestonePhotoUrls=[]}
async function milestoneHydrateGallery(){
 if(activeProfile!=='lis')return;
 const profile=activeProfile,level=milestoneAlbumLevel,request=++milestoneGalleryRequest,element=document.getElementById('milestonePhotoGallery');
 if(!element)return;
 try{
  const album=await milestoneReadAlbum(profile,{refresh:true,level});
  if(profile!==activeProfile||level!==milestoneAlbumLevel||request!==milestoneGalleryRequest||element!==document.getElementById('milestonePhotoGallery'))return;
  milestoneCleanupGallery();
  if(!album.length){element.innerHTML='<p class="muted small">Este álbum está vacío. Añade fotos y aparecerán en las celebraciones de las dos. 💚💜</p>';return}
  element.innerHTML=album.map((photo,i)=>{
   const url=URL.createObjectURL(photo.blob);milestonePhotoUrls.push(url);
   return '<div class="milestone-thumb"><img alt="Recuerdo '+(i+1)+'" src="'+url+'"><button class="milestone-delete" data-milestone="remove" data-photo-id="'+escapeHTML(photo.id)+'" aria-label="Eliminar foto '+(i+1)+' para ambas" title="Eliminar para las dos">×</button></div>';
  }).join('');
 }catch(e){
  if(element===document.getElementById('milestonePhotoGallery'))element.textContent='No se pudieron cargar las fotos compartidas. Comprueba tu conexión e inicia sesión de nuevo si es necesario.';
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
  const album=await milestoneReadAlbum(profile,{refresh:true,level});
  if(token!==milestoneShowToken||modal!==document.getElementById('svekoMilestoneOverlay')||profile!==activeProfile)return;
  const frame=document.getElementById('milestonePhotoFrame');
  if(album.length){
   const photo=album[((threshold/100)-1)%album.length];
   if(photo){milestoneModalUrl=URL.createObjectURL(photo.blob);
    frame.innerHTML='<img class="milestone-photo" alt="Un recuerdo que os motiva a seguir estudiando sueco" src="'+milestoneModalUrl+'">';}
  }else{
   frame.innerHTML='<div class="milestone-no-photo">📷<small>Añade fotos al álbum compartido desde Ajustes para verlas aquí.</small></div>';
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
 if(action!=='close'&&activeProfile!=='lis')return;
 if(action==='level'){const level=btn.dataset.milestoneLevel;if(level==='A1'||level==='A2'){milestoneAlbumLevel=level;if(page==='settings')render()}return}
 if(action==='close'){milestoneDismiss();return}
 if(action==='remove'){milestoneRemovePhoto(btn.dataset.photoId);return}
 if(action==='preview'){milestonePreview();return}
 if(action==='import-legacy'){milestoneImportLegacy()}
}

document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.getElementById('svekoMilestoneOverlay')){event.preventDefault();milestoneDismiss()}});
