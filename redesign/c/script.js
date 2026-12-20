(()=>{const d=document,l=d.querySelectorAll('.lf i'),p=d.getElementById('lp');l.forEach((e,i)=>{e.style.setProperty('--n',i);e.style.setProperty('--x',(i*37)%105);e.style.setProperty('--y',100-Math.floor(i/5)*21+(i%3)*6)});
if(!KG.calm){const s=performance.now(),f=t=>{const k=Math.min(1,(t-s)/1600);p.textContent=Math.round(k*100);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}})();
