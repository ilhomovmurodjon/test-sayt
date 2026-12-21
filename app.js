(function(){
const F=FANLAR.find(f=>f.slug===window.FAN),D=window.D,N=30,KEY='natija_'+F.slug,m=document.getElementById('m');
try{localStorage.removeItem(KEY)}catch(e){}
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const btn=(x,f,c)=>{const b=el('button',x,c);b.onclick=f;return b};
const bar=p=>{const b=el('div','','bar'),i=el('i');i.style.width=p+'%';b.append(i);return b};
function top(){const d=el('div','','top'),a=el('a','← Fanlar');a.href='../';d.append(a,temaTugma());return d}
function home(){
 const row=el('div','','row');
 row.append(btn('🎲 Aralash 50 ta',()=>run(mix([...D.keys()]).slice(0,50)),'primary'),btn('🎲 Aralash 30 ta',()=>run(mix([...D.keys()]).slice(0,N)),'primary'));
 m.replaceChildren(top(),el('h2',F.nomi),el('p',D.length+' ta savol. Aralash ishlang yoki blokni tanlang.','muted'),row);
 const g=el('div','','grid');
 for(let k=0;k*N<D.length;k++){const a=k*N,z=Math.min(a+N,D.length);g.append(btn((a+1)+'–'+z,()=>run(mix([...Array(z-a).keys()].map(i=>a+i)))))}
 m.append(g);scrollTo(0,0)}
function run(ids){let i=0,score=0;const bad=[];
 (function show(){
  if(i==ids.length)return result();
  const id=ids[i],d=D[id],head=el('div','','qhead'),sc=el('b','✓ '+score);
  head.append(el('span',(i+1)+' / '+ids.length+' · savol №'+(id+1)),sc);
  const foot=el('div','','foot');
  m.replaceChildren(btn('← Bloklar ro‘yxati',()=>{if(i==0||confirm('Testni tugatmasdan chiqasizmi?'))home()},'ghost'),head,bar(i/ids.length*100),el('h3',d[0]));
  let done=false;
  const os=mix(d.slice(1)).map((o,n)=>{const b=btn(null,()=>{if(done)return;done=true;
    const right=os.find(x=>x.dataset.v===d[1]);
    if(o===d[1]){score++;b.classList.add('ok');b.firstChild.textContent='✓'}
    else{bad.push(id);b.classList.add('no');b.firstChild.textContent='✗';right.classList.add('ok');right.firstChild.textContent='✓'}
    sc.textContent='✓ '+score;os.forEach(x=>x.disabled=true);
    const nx=btn(i+1<ids.length?'Keyingisi →':'Natijani ko‘rish',()=>{i++;show()},'primary');foot.append(nx);nx.focus({preventScroll:true})},'opt');
   b.dataset.v=o;b.append(el('span','ABCD'[n],'k'),el('span',o,'v'));return b});
  m.append(...os,foot);scrollTo(0,0)})();
 function result(){
  const n=ids.length,p=Math.round(score/n*100),gr=p>=86?['A‘lo! 🎉','var(--gt)']:p>=71?['Yaxshi 👍','var(--gt)']:p>=56?['Qoniqarli','inherit']:['Yana mashq qiling 💪','var(--rt)'];
  const r=el('div','','res'),pc=el('div',p+'%','pct'),g=el('div',gr[0],'grade');pc.style.color=gr[1];
  r.append(pc,g,el('p',n+' ta savoldan '+score+' tasi to‘g‘ri','muted'));
  const st=el('div','','stats'),a=el('div'),b=el('div');a.append(el('b',score,'g'),el('span','to‘g‘ri'));b.append(el('b',n-score,'r'),el('span','xato'));st.append(a,b);
  m.replaceChildren(r,bar(p),st);
  if(bad.length)m.append(btn('Xatolarni qayta ishlash ('+bad.length+')',()=>run(mix(bad)),'primary'));
  m.append(btn('Bloklar ro‘yxati',home,bad.length?'ghost':'primary'));scrollTo(0,0)}
}
document.title=F.nomi+': '+D.length+' ta test';home()})();
