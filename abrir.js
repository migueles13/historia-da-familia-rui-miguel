(()=>{'use strict';
const SAL='2e93a2c1f5617cfa4fa2d1c830c22b11',VOLTAS=800000,$=i=>document.getElementById(i),f=$('porta'),pp=$('pp'),av=$('aviso'),bt=$('entrar'),K='historia-da-familia:chave';
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');
const hex=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16)),b64=b=>btoa(String.fromCharCode(...b)),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const guardar=(v)=>{try{v?sessionStorage.setItem(K,v):sessionStorage.removeItem(K)}catch{}},lida=()=>{try{return sessionStorage.getItem(K)}catch{return null}};
$('ver').onclick=e=>{const v=pp.type==='password';pp.type=v?'text':'password';e.target.textContent=v?'Esconder':'Mostrar';e.target.setAttribute('aria-pressed',v);pp.focus()};
let ficheiro;const buscar=()=>ficheiro??=fetch('arquivo.bin',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('rede');return r.arrayBuffer()}).catch(e=>{ficheiro=null;throw Error('rede')});
const abrir=(k,b)=>crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b,0,12)},k,new Uint8Array(b,12));
const chave=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
async function derivar(t){const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(t)),'PBKDF2',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:hex(SAL),iterations:VOLTAS},m,256))}
function mostrar(k,A){
 const urls={},url=n=>urls[n]??=fetch(A.img[n]).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>abrir(k,b)).then(b=>URL.createObjectURL(new Blob([b],{type:'image/jpeg'}))).catch(()=>{delete urls[n];return''});
 const pôr=i=>{const n=i.dataset.img;if(i._n===n)return;i._n=n;url(n).then(u=>{if(u)i.src=u})};
 const ver=r=>{if(r.nodeType===1){if(r.matches('img[data-img]'))pôr(r);r.querySelectorAll('img[data-img]').forEach(pôr)}};
 const s=document.createElement('style');s.textContent=A.css;$('porta-css').remove();document.head.append(s);document.title=A.title;
 new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(ver))).observe(document.documentElement,{childList:true,subtree:true});
 document.body.innerHTML=A.body;const j=document.createElement('script');j.src=URL.createObjectURL(new Blob([A.js],{type:'text/javascript'}));j.onload=()=>URL.revokeObjectURL(j.src);document.body.append(j)}
async function entrar(raw){const k=await chave(raw),b=await buscar();let t;try{t=await abrir(k,b)}catch{throw Error('errada')}guardar(b64(raw));mostrar(k,JSON.parse(new TextDecoder().decode(t)))}
if(!globalThis.crypto?.subtle){av.textContent='Este navegador é demasiado antigo para abrir o arquivo. Experimenta num Chrome, Edge, Firefox ou Safari atualizado.';bt.disabled=true;return}
f.onsubmit=async e=>{e.preventDefault();if(bt.disabled)return;av.textContent='';bt.disabled=true;bt.textContent='A abrir…';await new Promise(r=>setTimeout(r,30));
 try{await entrar(await derivar(pp.value))}catch(x){av.textContent=x.message==='errada'?'A palavra-passe não está certa. Toca em Mostrar para veres o que escreveste e tenta outra vez.':'Não foi possível carregar o arquivo. Vê a ligação à internet e tenta outra vez.';bt.disabled=false;bt.textContent='Entrar';pp.select()}};
const g=lida();if(g){f.style.visibility='hidden';entrar(un(g)).catch(()=>{guardar();f.style.visibility='';pp.focus()})}
})();
