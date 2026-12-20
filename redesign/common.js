(()=>{const d=document,b=d.body,h=d.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches||h.classList.contains('is-shot');
// ローディング：最短の時間だけ見せて終わる。タップで飛ばせる
const L=d.getElementById('loader'),T=+getComputedStyle(L).getPropertyValue('--t')||1700;let done=0;
const fin=()=>{if(done)return;done=1;b.classList.add('is-ready');setTimeout(()=>b.classList.add('is-done'),950)};
if(calm){done=1;b.classList.add('is-ready','is-done')}else{L.addEventListener('click',fin);setTimeout(fin,T)}
// 出現と、画面の外の動きの停止
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});d.querySelectorAll('.rv,.seen').forEach(e=>io.observe(e));
const po=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('paused',!e.isIntersecting)),{rootMargin:'120px'});d.querySelectorAll('main>section,main>div').forEach(e=>po.observe(e));
// 数字
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const n=+e.target.dataset.n,s=performance.now();const f=t=>{const k=Math.min(1,(t-s)/1500);e.target.textContent=Math.round(n*(1-Math.pow(1-k,4))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}));if(!calm)d.querySelectorAll('[data-n]').forEach(e=>co.observe(e));
// メニュー
const m=d.querySelector('.hd__menu');const tg=o=>{b.classList.toggle('is-open',o);m.setAttribute('aria-expanded',o)};m.addEventListener('click',()=>tg(!b.classList.contains('is-open')));d.addEventListener('keydown',e=>{if(e.key==='Escape')tg(false)});
window.KG={calm}})();
