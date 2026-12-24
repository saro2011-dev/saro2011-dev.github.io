(()=>{
const el=document.getElementById('loader');let seen;try{seen=sessionStorage.seen;sessionStorage.seen=1}catch(e){}
if(seen||matchMedia('(prefers-reduced-motion: reduce)').matches){el.remove();return}
window.INTRO=1500;const n=el.querySelector('b'),bar=el.querySelector('i'),start=performance.now();
(function f(t){const p=Math.min(1,Math.max(0,(t-start)/1400));n.textContent=Math.round(p*100);bar.style.scale=p+' 1';if(p<1)requestAnimationFrame(f);else{el.classList.add('done');setTimeout(()=>el.remove(),900)}})(start);
})();
