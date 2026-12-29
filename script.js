const t=document.getElementById('t'),n=document.getElementById('n');
const menu=o=>{n.classList.toggle('open',o);t.setAttribute('aria-expanded',o)};
t.onclick=()=>menu(!n.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.querySelectorAll('[data-f]').forEach(f=>f.onclick=()=>{document.querySelectorAll('[data-f]').forEach(o=>o.setAttribute('aria-pressed',o===f));document.querySelectorAll('[data-k]').forEach(c=>c.hidden=f.dataset.f!=='all'&&c.dataset.k!==f.dataset.f)});
const d=document.querySelector('dialog');document.querySelectorAll('.gal button').forEach(g=>g.onclick=()=>{d.querySelector('img').src=g.firstChild.src;d.showModal()});
const c=document.getElementById('copy');if(c)c.onclick=async()=>{try{await navigator.clipboard.writeText(c.dataset.m);c.textContent='Copied'}catch(e){c.textContent='Select the address above to copy'}};