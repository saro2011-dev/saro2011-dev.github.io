// 3D models, one per page. Uses the scene from core/app.js.
(()=>{
if(!R)return;
const O=0xd97757,B=0x6a9bcc,G=0x788c5d,I=0xfaf9f5;
sc.add(new THREE.AmbientLight(I,.55));const sun=new THREE.DirectionalLight(I,.9);sun.position.set(3,5,6);sc.add(sun);
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.4,metalness:.35,...o});
const root=new THREE.Group(),ticks=[];sc.add(root);
const add=(geo,m,x=0,y=0,z=0,p=root)=>{const e=new THREE.Mesh(geo,m);e.position.set(x,y,z);p.add(e);return e};
const box=(a,b,c)=>new THREE.BoxGeometry(a,b,c),ball=(r,d=24)=>new THREE.SphereGeometry(r,d,d),ringG=(r,t)=>new THREE.TorusGeometry(r,t,10,100);
const orbit=(rad,c,tilt,speed)=>{const g=new THREE.Group();g.rotation.x=tilt;root.add(g);add(ringG(rad,.012),mat(c),0,0,0,g);const s=add(ball(.11),mat(c,{emissive:c,emissiveIntensity:.6}),0,0,0,g);ticks.push(t=>s.position.set(Math.cos(t*speed)*rad,Math.sin(t*speed)*rad,0))};
const M={
index(){
 const rr=(W,H,d,c,o)=>{const s=new THREE.Shape(),x=-W/2,y=-H/2;s.moveTo(x+c,y);s.lineTo(x+W-c,y);s.quadraticCurveTo(x+W,y,x+W,y+c);s.lineTo(x+W,y+H-c);s.quadraticCurveTo(x+W,y+H,x+W-c,y+H);s.lineTo(x+c,y+H);s.quadraticCurveTo(x,y+H,x,y+H-c);s.lineTo(x,y+c);s.quadraticCurveTo(x,y,x+c,y);
  const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:4,curveSegments:12});g.translate(0,0,-d/2);return add(g,mat(o||0x8f8d86,{metalness:.65,roughness:.32}))};
 const base=rr(3.4,2.3,.1,.16);base.rotation.x=-Math.PI/2;base.position.y=-.9;
 const well=rr(3.05,1.15,.01,.06,0x1d1d1b);well.rotation.x=-Math.PI/2;well.position.set(0,-.82,-.35);
 [14,14,13,12,9].forEach((n,row)=>{const kw=2.95/n;for(let i=0;i<n;i++)add(box(row==4&&i==4?kw*2.6:kw*.82,.035,.16),mat(row==4&&i==4?O:0x2c2c29,{emissive:O,emissiveIntensity:.06}),-1.475+kw*(i+.5),-.79,-.78+row*.215)});
 const pad=rr(1.2,.66,.008,.07,0x77756f);pad.rotation.x=-Math.PI/2;pad.position.set(0,-.825,.68);
 const lid=new THREE.Group();lid.position.set(0,-.82,-1.14);root.add(lid);
 const shell=rr(3.4,2.2,.06,.16);lid.add(shell);shell.position.y=1.12;
 const logo=add(ringG(.22,.035),new THREE.MeshBasicMaterial({color:O}),0,1.12,-.07,lid);
 const cv=document.createElement('canvas');cv.width=1024;cv.height=640;const c=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);tex.anisotropy=8;
 add(new THREE.PlaneGeometry(3.24,2.03),new THREE.MeshBasicMaterial({map:tex}),0,1.13,.065,lid);add(box(.34,.07,.01),mat(0x0b0b0b),0,2.11,.07,lid);
 const light=new THREE.PointLight(O,1.2,4);light.position.set(0,0,0);root.add(light);
 const scenes=[['saro.js',['const saro = {','  name: "Saro Rashidpour",','  role: "web developer",','  focus: "cybersecurity",','  stack: ["PHP", "Python", "Node"],','};','','saro.build();']],['build',['$ git init idea','$ composer create-project app','$ npm run build','','  routes ........ ready','  database ...... ready','  deploy ........ done']],['secure',['$ ./checklist.sh','','[ok] input validation','[ok] prepared statements','[ok] password hashing','[ok] HTTPS only','','stay curious, stay safe']],['learning',['while (alive) {','  learn();','  practice();','  share();','}']]];
 let last='';ticks.push(t=>{const k=Math.min(3,Math.max(0,Math.round(scrollY/(innerHeight*.75)))),[name,lines]=scenes[k],total=lines.join('\n').length,n=calm?total:Math.floor(t*22)%(total+60),key=k+':'+Math.min(n,total);if(key===last)return;last=key;
  c.fillStyle='#141413';c.fillRect(0,0,1024,640);c.fillStyle='#22211f';c.fillRect(0,0,1024,62);['#d97757','#e0b35a','#788c5d'].forEach((q,i)=>{c.fillStyle=q;c.beginPath();c.arc(34+i*34,31,10,0,7);c.fill()});c.font='26px Mono,monospace';c.fillStyle='#b0aea5';c.fillText(name,160,40);
  let left=n;lines.forEach((l,i)=>{c.fillStyle='#5e5d59';c.fillText(String(i+1).padStart(2),24,122+i*54);c.fillStyle=['#d97757','#faf9f5','#6a9bcc','#788c5d'][i%4];c.font='32px Mono,monospace';c.fillText(l.slice(0,Math.max(0,left)),90,122+i*54);left-=l.length+1;c.font='26px Mono,monospace'});tex.needsUpdate=true});
 const open=performance.now()+(window.INTRO||0);ticks.push(()=>{const p=calm?1:Math.min(1,Math.max(0,(performance.now()-open)/1600)),e=1-Math.pow(1-p,3);lid.rotation.x=Math.PI/2*(1-e)-.22*e});
 ['</>','{ }','PHP','Py','JS','SSH'].forEach((label,i)=>{const q=document.createElement('canvas');q.width=q.height=128;const d=q.getContext('2d');d.fillStyle='#faf9f5';d.beginPath();d.arc(64,64,60,0,7);d.fill();d.fillStyle='#141413';d.font='bold 38px monospace';d.textAlign='center';d.textBaseline='middle';d.fillText(label,64,66);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(q),transparent:true}));s.scale.setScalar(.38);root.add(s);ticks.push(t=>{const a=t*.3+i*1.047;s.position.set(Math.cos(a)*2.5,Math.sin(a*2+i)*.35+.35,Math.sin(a)*1.6)})})},
about(){const g=new THREE.Group();root.add(g);for(let i=0;i<26;i++){const y=i*.16-2,a=i*.45,x=Math.cos(a),z=Math.sin(a);add(ball(.14),mat(O),x,y,z,g);add(ball(.14),mat(B),-x,y,-z,g);add(box(2,.03,.03),mat(I),0,y,0,g).rotation.y=-a}ticks.push(t=>g.rotation.y=t*.6)},
security(){const s=new THREE.Shape();s.moveTo(0,1.8);s.quadraticCurveTo(.9,1.3,1.5,1.3);s.quadraticCurveTo(1.5,-.8,0,-1.8);s.quadraticCurveTo(-1.5,-.8,-1.5,1.3);s.quadraticCurveTo(-.9,1.3,0,1.8);
 add(new THREE.ExtrudeGeometry(s,{depth:.35,bevelEnabled:true,bevelSize:.08,bevelThickness:.08}),mat(O),0,0,-.2);
 add(box(.9,.75,.3),mat(I),0,-.25,.4);add(new THREE.TorusGeometry(.3,.09,12,40,Math.PI),mat(I),0,.13,.4);add(ball(.1),mat(0x141413),0,-.2,.57);orbit(2.3,G,1.3,1.4);orbit(2.6,B,1.9,-1)},
skills(){const c=[];for(let i=0;i<27;i++)c.push(add(box(.6,.6,.6),mat([O,B,G,I][i%4])));ticks.push(t=>{const k=.72+Math.max(0,Math.sin(t))*.35;c.forEach((m,i)=>m.position.set((i%3-1)*k,(Math.floor(i/3)%3-1)*k,(Math.floor(i/9)-1)*k))})},
projects(){const c=[0,1,2,3,4,5,6].map(i=>{const m=add(new THREE.OctahedronGeometry(i?.45:1.1),mat([O,B,G][i%3],{flatShading:true}));m.scale.y=1.6;return m});ticks.push(t=>c.forEach((m,i)=>{m.rotation.y=t*(i?1.2:.3);if(i){const a=i*1.047+t*.4;m.position.set(Math.cos(a)*2.1,Math.sin(t+i)*.5,Math.sin(a)*2.1)}}))},
globe(){const g=new THREE.Group();root.add(g);add(ball(1.6,28),new THREE.MeshBasicMaterial({color:B,wireframe:true,transparent:true,opacity:.3}),0,0,0,g);
 const v=()=>new THREE.Vector3().setFromSphericalCoords(1.6,Math.acos(2*Math.random()-1),Math.random()*6.283);for(let i=0;i<14;i++){const a=v(),b=v(),m=a.clone().add(b).normalize().multiplyScalar(2.3),q=new THREE.QuadraticBezierCurve3(a,m,b);add(new THREE.TubeGeometry(q,32,.012,6),mat(O,{emissive:O,emissiveIntensity:.4}),0,0,0,g);const d=add(ball(.07,10),mat(I,{emissive:I}),0,0,0,g);ticks.push(t=>q.getPoint((t*.35+i*.13)%1,d.position))}ticks.push(t=>g.rotation.y=t*.2)}
};
M.project=M.projects;M.contact=M.github=M.globe;M.lab=M.index;M['404']=M.skills;
(M[page]||M.globe)();
const heroBox=document.querySelector('.hero');if(page!=='about'&&page!=='security')hero.visible=!heroBox&&page!=='lab';if(heroBox)hero.visible=ring.visible=false;
small.forEach(m=>m.visible=false);
function tick(ms){const t=calm?3:ms/1000,u=2*Math.tan(cam.fov*Math.PI/360)*cam.position.z/innerHeight,w=innerWidth*u,wide=innerWidth>900;
 ticks.forEach(f=>f(t));
 root.scale.setScalar(wide?(heroBox?Math.min(.95,w/14):.5):w/8.5);
 root.position.set(wide?w*(heroBox?.26:.34):0,(wide?(heroBox?0:1.6):(heroBox?innerHeight*.24*u:2))+(page==='index'?Math.max(0,scrollY-innerHeight*2.6):scrollY)*u,wide?0:-1);
 root.rotation.set(.25+my*.5,-.35+mx*.9+Math.sin(t*.4)*.25,0);
 if(!calm)requestAnimationFrame(tick)}
requestAnimationFrame(tick);
if(calm)addEventListener('scroll',()=>requestAnimationFrame(tick));
})();
