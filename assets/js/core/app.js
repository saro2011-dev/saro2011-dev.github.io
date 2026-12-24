const T={"en": {"home": "Home", "about": "About", "skills": "Skills", "projects": "Projects", "security": "Security", "lab": "Lab", "github": "GitHub", "contact": "Contact"}, "fa": {"home": "خانه", "about": "درباره من", "skills": "مهارت‌ها", "projects": "پروژه‌ها", "security": "امنیت", "lab": "آزمایشگاه", "github": "گیت‌هاب", "contact": "تماس"}, "ckb": {"home": "سەرەتا", "about": "دەربارە", "skills": "تواناییەکان", "projects": "پڕۆژەکان", "security": "ئاسایش", "lab": "تاقیگە", "github": "گیتهەب", "contact": "پەیوەندی"}},IC=[["php", 0, 1], ["laravel", 0, 1], ["python", 0, 1], ["django", 0, 1], ["nodejs", 0, 1], ["javascript", 0, 1], ["html5", 0, 1], ["css3", 0, 1], ["linux", 0, 1], ["typescript", 1, 0], ["java", 1, 0], ["c", 1, 0], ["cplusplus", 1, 0], ["csharp", 1, 0], ["go", 1, 0], ["rust", 1, 0], ["ruby", 1, 0], ["swift", 1, 0], ["kotlin", 1, 0], ["react", 2, 0], ["vuejs", 2, 0], ["angular", 2, 0], ["svelte", 2, 0], ["docker", 2, 0], ["kubernetes", 2, 0], ["git", 2, 0], ["mysql", 2, 0], ["postgresql", 2, 0], ["mongodb", 2, 0], ["redis", 2, 0], ["nginx", 2, 0], ["bash", 2, 0], ["dart", 2, 0], ["scala", 2, 0], ["r", 2, 0], ["lua", 2, 0], ["perl", 2, 0], ["haskell", 2, 0], ["elixir", 2, 0]],$=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get:k=>{try{return localStorage[k]}catch(e){}},set:(k,v)=>{try{localStorage[k]=v}catch(e){}}},D=document.documentElement;
function lang(l){D.lang=l;D.dir=l=='en'?'ltr':'rtl';$('[data-k]').forEach(e=>e.textContent=T[l][e.dataset.k]);$('[data-c]').forEach(e=>e.textContent=C[l][e.dataset.c]);$('[data-ph]').forEach(e=>e.placeholder=C[l][e.dataset.ph]);store.set('l',l)}
lang('en');
$('a[href*=".html"]').forEach(a=>a.onclick=e=>{if(calm||e.ctrlKey||e.metaKey)return;e.preventDefault();wipe.classList.add('go');setTimeout(()=>location=a.href,550)});
addEventListener('pageshow',()=>wipe.classList.remove('go'));
$('.card').forEach(c=>{c.onpointermove=e=>{if(calm||e.pointerType=='touch')return;const r=c.getBoundingClientRect();c.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*12}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*12}deg)`};c.onpointerleave=()=>c.style.transform=''});
if(!calm){gsap.registerPlugin(ScrollTrigger);gsap.from('.hero>*',{y:60,opacity:0,stagger:.15,duration:1});gsap.utils.toArray('section h2,.card,.time>div').forEach(e=>gsap.from(e,{opacity:0,y:50,duration:.8,clearProps:'all',scrollTrigger:{trigger:e,start:'top 92%'}}))}
const sys=document.getElementById('sys');let drag=null,off=0,vel=0;
const nodes=sys?IC.map(([n,g,m])=>{const i=new Image();i.src=`${ROOT}assets/icons/${n}.svg`;i.alt=n;i.title=n;if(m)i.className='mine';i.onclick=()=>info.textContent=n+(m?' ★':'');sys.append(i);return{i,g,m,k:IC.filter(x=>x[1]==g).findIndex(x=>x[0]==n),c:IC.filter(x=>x[1]==g).length}}):[];
if(sys){sys.onpointerdown=e=>drag=e.clientX;addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);addEventListener('pointermove',e=>{if(drag!==null){vel=(e.clientX-drag)*.005;off+=vel;drag=e.clientX}})}
function orbit(t){const W=sys.clientWidth;nodes.forEach(o=>{const R=W*[.19,.31,.45][o.g],a=o.k/o.c*6.283+off+t*[.25,-.16,.1][o.g],z=Math.sin(a);o.i.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*R}px,${z*R*.5+Math.cos(a)*(o.g-1)*24}px) scale(${(.8+z*.3)*(W<600?.7:1)})`;o.i.style.zIndex=z>0?2:0;o.i.style.opacity=o.m?1:.65})}
const page=document.body.dataset.page;
let R;try{R=new THREE.WebGLRenderer({alpha:true,antialias:true})}catch(e){}
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,100);cam.position.z=9;
const wire=(g,c,o)=>new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:o}));
const G={about:()=>new THREE.TorusKnotGeometry(1.8,.5,160,18),projects:()=>new THREE.OctahedronGeometry(2.6,2),security:()=>new THREE.IcosahedronGeometry(2.6,1),lab:()=>new THREE.TorusGeometry(2.3,.9,18,60)}[page];
const hero=wire(G?G():new THREE.IcosahedronGeometry(2.5,5),0xd97757,.2),ring=new THREE.Mesh(new THREE.TorusGeometry(3.4,.03,12,200),new THREE.MeshBasicMaterial({color:0xd97757}));
const a=[];for(let i=0;i<(innerWidth<700?500:1400);i++)a.push((Math.random()-.5)*30,(Math.random()-.5)*20,(Math.random()-.5)*14);
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(a,3));
const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0x6a9bcc,size:.04}));
const small=[0x6a9bcc,0x788c5d,0xd97757].map((c,i)=>{const m=wire(new THREE.DodecahedronGeometry(.5),c,.5);m.position.set([-6,6,-4][i],[2,-1,-3][i],-1);return m});
sc.add(hero,ring,dust,...small);
const base=hero.geometry.attributes.position.array.slice();let mx=0,my=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){if(!R)return;R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();const s=Math.min(1,cam.aspect);hero.scale.setScalar(s);ring.scale.setScalar(s)}
if(R){document.body.append(R.domElement);size();addEventListener('resize',size)}
function frame(ms){const t=calm?0:ms/1000;if(sys)orbit(t);if(R){const p=hero.geometry.attributes.position;
if(!G){for(let i=0;i<p.count;i++){const x=base[i*3],y=base[i*3+1],z=base[i*3+2],k=1+.14*Math.sin(x*1.8+t)*Math.sin(y*1.8+t*.7)+.05*Math.sin(z*4-t*2);p.setXYZ(i,x*k,y*k,z*k)}p.needsUpdate=true}
hero.rotation.set(t*.1+scrollY*.001,t*.15,0);ring.rotation.set(my*.8+Math.sin(t*.4)*.15,mx*.8+scrollY*.002,0);dust.rotation.y=t*.02;
small.forEach((m,i)=>{m.rotation.set(t*.3,t*.2+i,0);m.position.y+=Math.sin(t+i*2)*.003});
cam.position.x+=(mx*1.5-cam.position.x)*.04;cam.position.y+=(-my-cam.position.y)*.04;R.render(sc,cam)}requestAnimationFrame(frame)}
requestAnimationFrame(frame);
if(window.cmd)cmd.onkeydown=e=>{if(e.key!='Enter')return;const v=cmd.value.trim();cmd.value='';const r={help:'whoami skills clear',whoami:'Saro Rashidpour',skills:IC.filter(x=>x[2]).map(x=>x[0]).join(' ')};out.textContent=v=='clear'?'':out.textContent+'\n$ '+v+'\n'+(Object.hasOwn(r,v)?r[v]:'command not found')};
if(window.mail)mail.onsubmit=e=>{e.preventDefault();location='mailto:saro13048@gmail.com?subject='+encodeURIComponent(mail.s.value)+'&body='+encodeURIComponent(mail.m.value)};
if(window.repos)fetch('https://api.github.com/users/saro2011-dev/repos?sort=updated').then(r=>r.ok?r.json():[]).then(l=>{if(!l.length)return;repos.textContent='';l.forEach(x=>{const e=document.createElement('a');e.className='card';e.href=x.html_url;e.textContent=x.name+(x.language?' — '+x.language:'');repos.append(e)})}).catch(()=>{});
