const toastMsg=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000)};
addEventListener('click',e=>{document.querySelectorAll('.drop[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('a'))d.open=false});
const s=e.target.closest('.drop>summary');if(s)document.querySelectorAll('.drop[open]').forEach(d=>{if(d!=s.parentNode)d.open=false});
if(e.target.closest('.burger'))return document.querySelector('header nav').classList.toggle('open');
const b=e.target.closest('button');if(!b||b.closest('form[method=dialog]'))return;const d=document.getElementById('confirm');
if(b.hasAttribute('data-confirm')){d.querySelector('h3').textContent=b.textContent+'?';d.showModal()}else{if(d.open)d.close();toastMsg('Preview only: this action is not connected yet.')}});
addEventListener('error',e=>{const i=e.target;if(i.dataset&&i.dataset.fb){i.src=`assets/images/${i.dataset.fb}.svg`;delete i.dataset.fb}},true);
addEventListener('submit',e=>{if(e.target.method!='dialog')e.preventDefault()});
addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelectorAll('.drop[open]').forEach(d=>d.open=false)});
