(()=>{
const el=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;if(p)p.append(e);return e};
for(const p of PROJECTS)for(const l in C){C[l][p.id+'.t']=p.title.en||p.title;C[l][p.id+'.d']=p.text.en||p.text}
const txt=(t,k,p)=>{const e=el(t,'',p);e.dataset.c=k;return e};
const pic=(p,box)=>{const e=el(p.image?'img':'div','pic',box);if(p.image){e.src=ROOT+p.image;e.alt=p.title.en||p.title}return e};
const works=document.getElementById('works');
if(works)PROJECTS.slice(0,+works.dataset.max).forEach(p=>{const a=el('a','card',works);a.href=(ROOT?'':'pages/')+'project.html?id='+encodeURIComponent(p.id);pic(p,a);txt('h3',p.id+'.t',a);txt('p',p.id+'.d',a)});
const box=document.getElementById('detail');
if(box){const id=new URLSearchParams(location.search).get('id'),p=PROJECTS.find(x=>x.id===id)||PROJECTS[0];if(!p)return;
ptitle.dataset.c=p.id+'.t';pic(p,box).style.height='420px';txt('p',p.id+'.d',box);el('p','',box).textContent=p.tags.join(' · ');
for(const k of ['demo','code'])if(p[k]){const a=el('a','btn',box);a.href=p[k];a.dataset.c=k}}
})();
