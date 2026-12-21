(function(){
const F=FANLAR.find(f=>f.slug===window.FAN),D=window.D,N=30,KEY='natija_'+F.slug,m=document.getElementById('m');
let S={};try{S=JSON.parse(localStorage[KEY]||'{}')}catch(e){}
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(t,x,c)=>{const e=document.createElement(t);e.textContent=x;if(c)e.className=c;return e};
const btn=(x,f)=>{const b=el('button',x);b.onclick=f;return b};
function top(){const d=el('div','','top'),a=el('a','← Fanlar');a.href='../';d.append(a,temaTugma());return d}
function home(){m.replaceChildren(top(),el('h2',F.nomi),el('p',D.length+' ta savol. Blokni tanlang:'),btn('Aralash 30 ta savol',()=>run(mix([...D.keys()]).slice(0,N))));const g=el('div','','grid');
for(let k=0;k*N<D.length;k++){const a=k*N,z=Math.min(a+N,D.length);g.append(btn((a+1)+'–'+z+(S[k]!=null?' · '+S[k]+'/'+(z-a):''),()=>run(mix([...Array(z-a).keys()].map(i=>a+i)),k)))}m.append(g);scrollTo(0,0)}
function run(ids,k){let i=0,score=0;const bad=[];(function show(){if(i==ids.length){if(k!=null){S[k]=score;try{localStorage[KEY]=JSON.stringify(S)}catch(e){}}
m.replaceChildren(el('h2','Natija: '+score+' / '+ids.length));if(bad.length)m.append(btn('Xatolarni qayta ishlash ('+bad.length+')',()=>run(mix(bad))));m.append(btn('Bloklar ro‘yxati',home));return}
const id=ids[i],d=D[id];m.replaceChildren(btn('← Bloklar ro‘yxati',home),el('p',(i+1)+' / '+ids.length+' · savol №'+(id+1)),el('h3',d[0]));let done=false;const os=mix(d.slice(1)).map(o=>{const b=btn(o,()=>{if(done)return;done=true;
if(o===d[1]){score++;b.className='ok'}else{bad.push(id);b.className='no';os.find(x=>x.textContent===d[1]).className='ok'}m.append(btn('Keyingisi →',()=>{i++;show()}))});return b});m.append(...os);scrollTo(0,0)})()}
document.title=F.nomi+': '+D.length+' ta test';home()})();
