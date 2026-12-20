(()=>{const d=document,calm=KG.calm;
// 窓：くもりを canvas に描き、スクイージーと指・マウスで拭く。時間がたつと少しずつくもる
const c=d.getElementById('fog'),win=c.parentNode,sq=d.getElementById('sq'),x=c.getContext('2d'),img=win.querySelector('.fv__img');let W,H,fog,vis=1,last=null,drops=[];
const build=()=>{W=c.width=Math.round(win.clientWidth/1.5);H=c.height=Math.round(win.clientHeight/1.5);fog=d.createElement('canvas');fog.width=W;fog.height=H;const f=fog.getContext('2d');const s=d.createElement('canvas');s.width=22;s.height=15;const q=s.getContext('2d');try{const r=Math.max(22/img.naturalWidth,15/img.naturalHeight);q.drawImage(img,(22-img.naturalWidth*r)/2,(15-img.naturalHeight*r)/2,img.naturalWidth*r,img.naturalHeight*r)}catch(e){}
f.imageSmoothingQuality='high';f.drawImage(s,0,0,W,H);f.fillStyle='rgba(206,219,219,.58)';f.fillRect(0,0,W,H);for(let i=0;i<W*H/260;i++){f.fillStyle=`rgba(255,255,255,${Math.random()*.34})`;f.beginPath();f.arc(Math.random()*W,Math.random()*H,Math.random()*1.7+.3,0,7);f.fill()}x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(fog,0,0)};
const wipe=(x0,y0,x1,y1,w)=>{x.globalCompositeOperation='destination-out';x.lineWidth=w;x.lineCap='round';x.strokeStyle='#000';x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.globalCompositeOperation='source-over'};
if(calm){c.style.display='none'}else{
const go=()=>{build();let t0=performance.now()+700,px,py,n=0;const BAND=()=>Math.min(H*.36,150);
const loop=t=>{requestAnimationFrame(loop);if(!vis||d.hidden)return;n++;
 if(n%5===0){x.globalAlpha=.011;x.drawImage(fog,0,0);x.globalAlpha=1}
 const e=(t-t0)/1000%11;if(t>t0&&e<3.9){const rows=3,k=e/1.3,r=Math.min(2,Math.floor(k)),u=k-r,s=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;const X=(r%2?1-s:s)*(W*1.16)-W*.08,Y=H*(.18+r*.32)+Math.sin(u*6)*5;if(px!==undefined&&Math.abs(X-px)<W*.3)wipe(px,py,X,Y,BAND());px=X;py=Y;sq.style.opacity=1;sq.style.transform=`translate(${X*1.5}px,${Y*1.5}px) rotate(${r%2?-6:6}deg) scaleX(${r%2?1:-1})`}else{px=undefined;sq.style.opacity=0}
 if(n%26===0&&drops.length<9)drops.push([Math.random()*W,Math.random()*H*.4,.5+Math.random()*1.3,2+Math.random()*2.4]);
 drops=drops.filter(a=>{const y=a[1];a[1]+=a[2]*(1+Math.sin(a[1]/13));a[0]+=Math.sin(a[1]/19)*.35;wipe(a[0],y,a[0],a[1],a[3]);return a[1]<H+9})};
 requestAnimationFrame(loop)};
img.complete?go():img.addEventListener('load',go);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(win);
win.addEventListener('pointermove',e=>{const r=win.getBoundingClientRect(),X=(e.clientX-r.left)/1.5,Y=(e.clientY-r.top)/1.5;if(last)wipe(last[0],last[1],X,Y,46);last=[X,Y]},{passive:true});win.addEventListener('pointerleave',()=>last=null);
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw&&fog){rw=innerWidth;build()}})}
// お品書きの背景：水面のゆらぎ
const r=d.getElementById('ripple'),g=r.getContext('2d');let rv=0;const rd=t=>{const w=r.width,h=r.height;g.clearRect(0,0,w,h);g.lineWidth=1.1;for(let i=0;i<h/26;i++){g.beginPath();g.strokeStyle=`rgba(88,160,178,${.13+.12*Math.sin(i*1.7+t/1600)})`;for(let X=0;X<=w;X+=14)g.lineTo(X,i*26+Math.sin(X/70+t/1100+i*.9)*8+Math.sin(X/31-t/1700+i)*4);g.stroke()}};
const rs=()=>{r.width=Math.min(900,r.clientWidth);r.height=Math.min(1200,r.clientHeight)};rs();rd(0);addEventListener('resize',rs);new IntersectionObserver(e=>rv=e[0].isIntersecting).observe(r);if(!calm){let z=0;const l=t=>{requestAnimationFrame(l);if(rv&&!d.hidden&&++z%2)rd(t)};requestAnimationFrame(l)}
// 前と後：自動で動き続け、指でも動かせる
const m=d.getElementById('cmp');let hold=0;if(!calm){const l=t=>{requestAnimationFrame(l);if(t>hold)m.style.setProperty('--x',(50+38*Math.sin(t/1700))+'%')};requestAnimationFrame(l)}m.addEventListener('pointermove',e=>{const b=m.getBoundingClientRect();hold=performance.now()+1800;m.style.setProperty('--x',Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100))+'%')},{passive:true});
})();
