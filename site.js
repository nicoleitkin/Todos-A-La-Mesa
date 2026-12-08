// aparición suave al entrar en pantalla y estampillas que flotan a distinta velocidad
(function(){
 const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
 document.querySelectorAll('.rv').forEach(el=>red?el.classList.add('on'):io.observe(el));
 const fl=[...document.querySelectorAll('[data-speed]')];
 function par(){ if(red||innerWidth<=820){fl.forEach(el=>el.style.removeProperty('--y'));return}
  const vh=innerHeight; for(const el of fl){const r=el.parentElement.getBoundingClientRect();const c=r.top+r.height/2-vh/2;
   el.style.setProperty('--y',Math.max(-80,Math.min(80,-c*parseFloat(el.dataset.speed)*.35))+'px')} }
 addEventListener('scroll',()=>requestAnimationFrame(par),{passive:true});addEventListener('resize',par);par();
})();

// troquel de estampilla: mordidas redondas en los cuatro bordes, con una en cada esquina (como la estampilla de referencia)
(function(){
 function troquel(el){const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;
  const r=Math.max(5,Math.min(w,h)*.034),sp=r*3.7,nx=Math.max(2,Math.round(w/sp)),ny=Math.max(2,Math.round(h/sp));let c='';
  for(let i=0;i<=nx;i++){const x=(i*w/nx).toFixed(1);c+=`<circle cx="${x}" cy="0" r="${r}"/><circle cx="${x}" cy="${h}" r="${r}"/>`}
  for(let i=1;i<ny;i++){const y=(i*h/ny).toFixed(1);c+=`<circle cx="0" cy="${y}" r="${r}"/><circle cx="${w}" cy="${y}" r="${r}"/>`}
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><mask id="m"><rect width="${w}" height="${h}" fill="#fff"/><g fill="#000">${c}</g></mask><rect width="${w}" height="${h}" mask="url(#m)"/></svg>`;
  el.style.setProperty('--troquel',`url("data:image/svg+xml,${encodeURIComponent(svg)}")`);el.style.setProperty('--pad',Math.round(r*2.6)+'px')}
 const els=[...document.querySelectorAll('.st .perf,.es .perf')];
 const ro=new ResizeObserver(es=>es.forEach(e=>troquel(e.target)));els.forEach(el=>{troquel(el);ro.observe(el)});
})();
