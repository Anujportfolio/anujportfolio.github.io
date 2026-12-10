/* ABOUT v2 behaviour: reveal-on-scroll, parallax, count-up, word reveal, drag rail. Runs only while #ap is open. */
(()=>{
const ap=document.getElementById("ap");if(!ap||!ap.classList.contains("ax"))return;
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,$$=(s,r=ap)=>[...r.querySelectorAll(s)];
const rev=$$(".ax-r"),par=$$("[data-par]"),words=$$("#axQ span"),nums=$$("[data-count]"),phil=ap.querySelector(".ax-phil");
let io=null,wasOn=false,raf=0,py=0,tx=0,ty=0,mx=0,my=0;
function setup(){
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);
   if(e.target.querySelector&&e.target.querySelector("[data-count]"))count(e.target)}}),{root:ap,threshold:.12,rootMargin:"0px 0px -6% 0px"});
 rev.forEach(el=>io.observe(el))}
function count(scope){$$("[data-count]",scope).forEach(el=>{if(el._c)return;el._c=1;const to=+el.dataset.count;if(RM){el.textContent=to;return}
 const t0=performance.now()+250,dur=1700;el.textContent="0";(function s(n){const p=Math.min(1,Math.max(0,(n-t0)/dur));el.textContent=Math.round(to*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(s)})(performance.now())})}
function frame(){raf=requestAnimationFrame(frame);if(!ap.classList.contains("on"))return;
 const st=ap.scrollTop,H=ap.clientHeight;
 mx+=(tx-mx)*.06;my+=(ty-my)*.06;
 for(const el of par){const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>H+200)continue;const f=+el.dataset.par,c=(r.top+r.height/2-H/2);
  el.style.transform=`translate3d(${(mx*f*60).toFixed(2)}px,${(-c*f+my*f*40).toFixed(2)}px,0)`}
 if(phil){const r=phil.getBoundingClientRect();if(r.bottom>0&&r.top<H){const p=Math.min(1,Math.max(0,(H-r.top)/(H+r.height*.4)));const n=Math.round(p*words.length*1.25);words.forEach((w,i)=>w.classList.toggle("on",i<n))}}
}
addEventListener("pointermove",e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
/* drag-to-scroll rail */
const rail=document.getElementById("axRail");
if(rail){let d=0,sx=0,sl=0,moved=0;rail.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")return;d=1;moved=0;sx=e.clientX;sl=rail.scrollLeft;rail.classList.add("drag")});
 addEventListener("pointermove",e=>{if(!d)return;const dx=e.clientX-sx;if(Math.abs(dx)>3)moved=1;rail.scrollLeft=sl-dx});
 addEventListener("pointerup",()=>{d=0;rail.classList.remove("drag")});
 rail.addEventListener("click",e=>{if(moved){e.preventDefault();e.stopPropagation()}},true)}
function sync(){const on=ap.classList.contains("on");if(on===wasOn)return;wasOn=on;
 if(on){ap.scrollTop=0;if(!io)setup();if(RM)rev.forEach(el=>el.classList.add("in"));if(!raf)raf=requestAnimationFrame(frame)}
 else{rev.forEach(el=>el.classList.remove("in"));nums.forEach(n=>{n._c=0;n.textContent=n.dataset.count});words.forEach(w=>w.classList.remove("on"));if(io){io.disconnect();io=null}cancelAnimationFrame(raf);raf=0}}
new MutationObserver(sync).observe(ap,{attributes:true,attributeFilter:["class"]});sync();
})();
