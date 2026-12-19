/* WORKS PAGE — ASCII footer at the absolute bottom of #wk. Does not touch the grid, filters or project content. */
(()=>{
const wk=document.querySelector("#wk");if(!wk)return;
const RMf=matchMedia("(prefers-reduced-motion:reduce)").matches,SET="ANUJ0123456789#%*+=:/<>_",rch=()=>SET[Math.random()*SET.length|0];
const ft=document.createElement("footer");ft.className="wkf";ft.setAttribute("aria-label","Works footer");
ft.innerHTML=`<div class="wkf-top"><span>[ END OF REEL ]</span><span class="wkf-tc">TC 00:00:00:00</span><span>● ANUJ / WORKS</span></div>
<canvas class="wkf-a" role="img" aria-label="ANUJ"></canvas><i class="wkf-n" aria-hidden="true"></i>
<div class="wkf-tl"><p>EVERY FRAME HAS A STORY.</p><p>EVERY IDEA HAS A POSSIBILITY.</p><p>LET’S CREATE SOMETHING UNFORGETTABLE.</p></div>
<p class="wkf-id">CREATIVE DIRECTOR / FILMMAKER / VFX ARTIST / AI CREATIVE TECHNOLOGIST</p>
<div class="wkf-b"><button type="button" class="wkf-btn" data-a="top"><span>[ BACK TO TOP ↑ ]</span></button><a class="wkf-btn" href="#contact" data-a="contact"><span>[ START A PROJECT → ]</span></a><a class="wkf-btn" href="#about" data-a="about"><span>[ EXPLORE MORE — ABOUT ]</span></a></div>
<p class="wkf-c">© ANUJ — ALL RIGHTS RESERVED.</p>`;
wk.appendChild(ft);

/* buttons */
ft.querySelector('[data-a="top"]').addEventListener("click",()=>{wk.scrollTo({top:0,behavior:RMf?"auto":"smooth"});const h=wk.querySelector(".wkh a, .wkh button");h&&setTimeout(()=>h.focus({preventScroll:true}),RMf?0:700)});
/* START A PROJECT: leave Works and land on the Contact page (#cts) */
function toContact(){const t=document.querySelector("#cts");if(!t)return;document.body.style.overflow="";t.scrollIntoView({behavior:RMf?"auto":"smooth",block:"start"});setTimeout(()=>{const i=t.querySelector('input[name="name"]');i&&i.focus({preventScroll:true})},RMf?50:900)}
addEventListener("hashchange",()=>{if(location.hash==="#contact")setTimeout(toContact,120)});
if(location.hash==="#contact")setTimeout(toContact,700);
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#contact"]');if(a&&location.hash==="#contact"){e.preventDefault();toContact()}});

/* ASCII ANUJ: white characters on black, flicker, pixel texture, entrance assembly */
const cv=ft.querySelector(".wkf-a"),x=cv.getContext("2d");let W=0,H=0,cells=[],prog=RMf?1:0,inV=false,raf=0,last=0;
function build(){const r=cv.getBoundingClientRect();W=Math.max(1,r.width|0);H=Math.max(1,r.height|0);cv.width=W;cv.height=H;cells=[];
 const m=document.createElement("canvas");m.width=W;m.height=H;const g=m.getContext("2d"),fs=Math.min(W*.31,H*.95);g.fillStyle="#fff";g.font=`${fs}px "Boom Sans UW","Archivo Black","Arial Black",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("ANUJ",W/2,H*.53);
 const cs=W<600?7:10,d=g.getImageData(0,0,W,H).data;x._cs=cs;
 for(let y=cs/2;y<H;y+=cs)for(let xx=cs/2;xx<W;xx+=cs)if(d[((y|0)*W+(xx|0))*4+3]>110)cells.push({x:xx,y,c:rch(),r:Math.random()*.5+(xx/W)*.5,f:Math.random(),sy:(Math.random()-.5)*H*1.2});
 for(let i=0;i<(W<600?40:110);i++)cells.push({x:Math.random()*W,y:Math.random()*H,c:rch(),h:1,f:Math.random()})}
function draw(t){const cs=x._cs||10;x.clearRect(0,0,W,H);x.font=`${cs*1.08}px "Space Mono","IBM Plex Mono",monospace`;x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fff";
 const r=cv.getBoundingClientRect(),M0=(typeof M!=="undefined"?M:{x:-1e4,y:-1e4}),mx=M0.x-r.left,my=M0.y-r.top;
 for(const c of cells){if(c.h){x.globalAlpha=.1+.1*Math.sin(t*.002+c.f*9);if(!RMf&&Math.random()<.03)c.c=rch();x.fillText(c.c,c.x,c.y);continue}
  const k=prog-c.r;if(k<0){x.globalAlpha=.06;x.fillText(rch(),c.x,c.y+c.sy);continue}
  const e=Math.min(1,k/.3),ez=1-Math.pow(1-e,3);let ch=c.c,a=.88;
  if(!RMf){if(e<1&&Math.random()<.5)ch=rch();if(Math.random()<.008)c.c=rch();if(c.f<.1)a=.4+.45*Math.abs(Math.sin(t*.0016+c.f*40));if(Math.hypot(c.x-mx,c.y-my)<70&&Math.random()<.4)ch=rch()}
  x.globalAlpha=a*ez+.06;x.fillText(ch,c.x,c.y+c.sy*(1-ez))}x.globalAlpha=1}
function loop(t){raf=0;if(!inV||!wk.classList.contains("on"))return;if(t-last>55){last=t;if(prog<1)prog=Math.min(1,prog+.035);draw(t);tc(t)}if(!RMf)raf=requestAnimationFrame(loop)}
const tcEl=ft.querySelector(".wkf-tc"),p2=n=>String(n).padStart(2,"0");function tc(t){const s=t/1000;tcEl.textContent=`TC ${p2(s/3600|0)}:${p2(s/60%60|0)}:${p2(s%60|0)}:${p2(s*24%24|0)}`}
const io=new IntersectionObserver(es=>es.forEach(en=>{inV=en.isIntersecting;if(inV){ft.classList.add("in");if(!W)build();if(!raf)raf=requestAnimationFrame(loop)}}),{root:wk,threshold:.15});io.observe(ft);
addEventListener("resize",()=>{if(wk.classList.contains("on")){build();if(RMf)draw(0)}});
document.fonts&&document.fonts.load('40px "Archivo Black"').then(()=>{if(W)build()},()=>{});
})();
