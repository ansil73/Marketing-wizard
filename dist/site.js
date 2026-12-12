const closeMenus=()=>document.querySelectorAll('details.drop[open]').forEach(d=>d.open=false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const open=document.querySelector('details.drop[open]');if(open){open.querySelector('summary').focus();closeMenus()}}});
document.addEventListener('click',async e=>{
const el=e.target.closest('a,button,summary');
if(!e.target.closest('.drop'))closeMenus();
if(!el)return;
if(el.matches('.drop summary'))document.querySelectorAll('.drop[open]').forEach(d=>{if(d!==el.parentElement)d.open=false});
if(el.dataset.theme){mwTheme(el.dataset.theme);try{localStorage.mwTheme=el.dataset.theme}catch{}el.closest('details').querySelector('summary').focus();closeMenus()}
if(el.dataset.modal)document.getElementById(el.dataset.modal).showModal();
if(el.hasAttribute('data-close'))el.closest('dialog').close();
if(el.dataset.lang){
try{localStorage.mwLang=el.dataset.lang}catch{}
const url=new URL(el.href);url.search=location.search;url.hash=location.hash;el.href=url;
if(!location.pathname.includes('/contact/'))return;
e.preventDefault();
const values=Array.from(document.querySelectorAll('form [name]'),x=>[x.name,x.value]);
try{const response=await fetch(url);if(!response.ok)throw Error();const doc=new DOMParser().parseFromString(await response.text(),'text/html');document.documentElement.lang=doc.documentElement.lang;document.head.querySelectorAll('title,meta[name=description],meta[name^="twitter:"],meta[property],link[hreflang],link[rel=canonical]').forEach(n=>n.remove());doc.head.querySelectorAll('title,meta[name=description],meta[name^="twitter:"],meta[property],link[hreflang],link[rel=canonical]').forEach(n=>document.head.append(n));document.body.replaceWith(doc.body);history.pushState(null,'',url);document.dispatchEvent(new Event('mw:pagechange'));for(const [name,value] of values){const f=document.querySelector('form [name="'+CSS.escape(name)+'"]');if(f)f.value=value}}
catch{location.assign(url)}
}
});
// A hash jump within the page must retain the selected project and form fields.
window.addEventListener('popstate',()=>{
  if (location.pathname.includes('/contact/') && location.pathname.split('/').at(-3) !== document.documentElement.lang) location.reload();
});

const seal = document.querySelector('.seal');
if (seal && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  try {
    if (!sessionStorage.getItem('mw-logo-seen')) {
      seal.classList.add('arriving');
      sessionStorage.setItem('mw-logo-seen', '1');
    }
  } catch {}
}
