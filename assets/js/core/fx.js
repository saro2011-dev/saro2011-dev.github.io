(()=>{
const q=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer: fine)').matches;
const head=document.querySelector('header');
const menu=o=>{head.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>menu(!head.classList.contains('open'));
addEventListener('keydown',e=>e.key=='Escape'&&menu(false));
const add=(id,t='div')=>{const e=document.createElement(t);e.id=id;document.body.append(e);return e};
const bar=add('progress'),top_=add('top','button');top_.textContent='↑';top_.setAttribute('aria-label','Back to top');
top_.onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});
const scroll=()=>{bar.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;top_.classList.toggle('show',scrollY>500)};
addEventListener('scroll',scroll,{passive:true});scroll();
const io=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')));q('h2').forEach(h=>io.observe(h));
q('.btn').forEach(b=>b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='ripple';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';b.append(s);setTimeout(()=>s.remove(),600)}));
q('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));
if(fine&&!calm){const g=add('glow');addEventListener('pointermove',e=>g.style.translate=`${e.clientX}px ${e.clientY}px`);
q('.btn').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`};b.onpointerleave=()=>b.style.translate=''})}
})();
document.querySelectorAll('.year').forEach(e=>e.textContent=new Date().getFullYear());
