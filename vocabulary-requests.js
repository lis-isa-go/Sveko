
let vocabRequestGeneration=0;
function vocabRequestLink(){return '<button type="button" class="btn btn-soft" data-vreq-open>＋ Palabras pendientes</button>'}
function openVocabRequests(prefill=''){
 if(!authUser||!syncReady)return toast('Inicia sesión para guardar palabras.');
 let d=document.getElementById('vocabRequests');if(!d){d=document.createElement('dialog');d.id='vocabRequests';d.className='quick-dict-dialog vreq-dialog';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)d.close()});}
 d.innerHTML='<div class="quick-dict-head"><div><small>MITT ORDFÖRRÅD</small><h2>Palabras pendientes ✦</h2></div><button type="button" class="quick-dict-close" aria-label="Cerrar">×</button></div><form class="vreq-form"><input name="term" class="field" placeholder="Palabra o expresión" maxlength="200" required><textarea name="context" class="field" rows="2" maxlength="1000" placeholder="Contexto o significado (opcional)"></textarea><button type="submit" class="btn btn-dark">＋ Añadir a la lista</button></form><div class="vreq-list" aria-live="polite"></div>';
 d.querySelector('.quick-dict-close').onclick=()=>d.close();
 const form=d.querySelector('form');form.elements.term.value=prefill;
 if(typeof bookScreen!=='undefined'&&bookScreen==='ps2'&&typeof ps2State==='function')form.elements.context.value='Folkuniversitetet · B1 · På svenska! 2 · p. '+ps2State().page;
 form.onsubmit=async e=>{e.preventDefault();const term=form.elements.term.value.trim(),context=form.elements.context.value.trim(),btn=form.querySelector('button');if(!term)return;btn.disabled=true;const account=authUser?.id;try{const {error}=await cloud.from('sveko_vocabulary_requests').insert({term,context});if(error){if(error.code==='23505')toast('Ya está en tu lista.');else throw error}else if(account===authUser?.id){form.reset();toast('Palabra guardada.');await vocabRequestLoad(d)}}catch(e){toast('No se pudo guardar. Comprueba la conexión.')}finally{btn.disabled=false}};
 if(!d.open)d.showModal();vocabRequestLoad(d);
}
async function vocabRequestLoad(d){
 const generation=++vocabRequestGeneration,account=authUser?.id,list=d.querySelector('.vreq-list');list.textContent='Cargando…';
 try{const {data,error}=await cloud.from('sveko_vocabulary_requests').select('id,term,context,created_at,resolved_at,resolution').order('created_at',{ascending:false});if(error)throw error;if(generation!==vocabRequestGeneration||account!==authUser?.id||!d.open)return;
 const rows=data||[],pending=rows.filter(x=>!x.resolved_at),done=rows.filter(x=>x.resolved_at);
 const row=(x,finished)=>'<div class="vreq-row"><div><strong>'+escapeHTML(x.term)+'</strong>'+(x.context?'<small>'+escapeHTML(x.context)+'</small>':'')+(x.resolution||finished?'<small>'+escapeHTML(x.resolution||'Incorporada')+'</small>':'')+'</div>'+(finished?'<span class="vreq-done">✓</span>':'<button type="button" class="vreq-remove" data-vreq-remove="'+escapeHTML(x.id)+'" aria-label="Eliminar palabra pendiente">×</button>')+'</div>';
 list.innerHTML='<h3>Pendientes · '+pending.length+'</h3>'+(pending.length?pending.map(x=>row(x,false)).join(''):'<p class="muted small">No hay palabras pendientes.</p>')+(done.length?'<details><summary>Revisadas · '+done.length+'</summary>'+done.map(x=>row(x,true)).join('')+'</details>':'');
 list.querySelectorAll('[data-vreq-remove]').forEach(b=>b.onclick=async()=>{if(!confirm('¿Quitar esta palabra de la lista?'))return;b.disabled=true;const {error}=await cloud.from('sveko_vocabulary_requests').delete().eq('id',b.dataset.vreqRemove).is('resolved_at',null);if(error){toast('No se pudo eliminar.');b.disabled=false}else vocabRequestLoad(d)});
 }catch(e){if(generation===vocabRequestGeneration)list.textContent='No se pudo cargar la lista. Vuelve a abrirla.'}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vreq-open]');if(!b)return;e.preventDefault();const dict=document.querySelector('.quick-dict-dialog:not(.vreq-dialog)[open]');const value=b.hasAttribute('data-vreq-search')?dict?.querySelector('input[type=search]')?.value||'':'';dict?.close();openVocabRequests(value)});
