(function(){const r=document.documentElement;try{const t=localStorage.tema;if(t)r.dataset.theme=t}catch(e){}
window.temaTugma=function(){const b=document.createElement('button');const dark=()=>r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const set=()=>b.textContent=dark()?'☀ Yorug‘':'🌙 Qorong‘i';set();b.onclick=()=>{r.dataset.theme=dark()?'light':'dark';try{localStorage.tema=r.dataset.theme}catch(e){}set()};return b}})();
