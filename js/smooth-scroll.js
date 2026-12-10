/* SMOOTH SCROLL — eased wheel / keyboard / anchor scrolling for the page AND the About / Works overlays.
   Time-based (frame-rate independent). Touch devices keep native momentum. Project detail & other nested scrollers stay native. */
(()=>{
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,TOUCH=matchMedia("(hover:none)").matches;
if(RM)return;
const root=document.documentElement,TAU=95; /* ms: bigger = floatier */
const engines=new Map();
function eng(el){let e=engines.get(el);if(!e){const win=el===root;e={el,win,t:0,c:0,raf:0,last:0,own:false,
  get pos(){return win?scrollY:el.scrollTop},max(){return win?Math.max(0,root.scrollHeight-innerHeight):Math.max(0,el.scrollHeight-el.clientHeight)},
  set(v){e.own=true;win?scrollTo(0,v):(el.scrollTop=v);e.own=false}};
 const step=now=>{e.raf=0;const dt=Math.min(64,now-e.last);e.last=now;e.c+=(e.t-e.c)*(1-Math.exp(-dt/TAU));
  if(Math.abs(e.t-e.c)<.35){e.c=e.t;e.set(e.c);return}e.set(e.c);e.raf=requestAnimationFrame(step)};
 e.go=y=>{if(!e.raf){e.c=e.pos;e.last=performance.now()}e.t=Math.max(0,Math.min(e.max(),y));if(!e.raf){if(e.win)root.style.scrollBehavior="auto";e.raf=requestAnimationFrame(step)}};
 (win?window:el).addEventListener("scroll",()=>{if(!e.own&&!e.raf){e.c=e.t=e.pos}},{passive:true});
 engines.set(el,e)}return e}
const overlay=()=>{const a=document.getElementById("ap");if(a&&a.classList.contains("on"))return a;const w=document.getElementById("wk");if(w&&document.body.classList.contains("wk-on")&&!document.querySelector("#pd.on"))return w;return null};
const projectOpen=()=>!!document.querySelector("#xp,#pd.on");
const pageLocked=()=>document.body.style.overflow==="hidden"||document.body.classList.contains("wk-on");
/* which scroller should react to this wheel/key? */
function scroller(t){const ov=overlay();if(ov)return ov;if(pageLocked()||projectOpen())return null;return root}
function inner(el,dy,stop){for(;el&&el!==stop&&el!==document.body&&el!==root;el=el.parentElement){if(el.nodeType!==1)continue;const o=getComputedStyle(el).overflowY;
 if((o==="auto"||o==="scroll")&&el.scrollHeight>el.clientHeight+1){if(dy<0?el.scrollTop>0:el.scrollTop+el.clientHeight<el.scrollHeight-1)return true}}return false}
if(!TOUCH)addEventListener("wheel",e=>{if(e.ctrlKey||e.defaultPrevented||e.shiftKey)return;const sc=scroller(e.target);if(!sc)return;
 if(inner(e.target,e.deltaY,sc))return;let dy=e.deltaY;if(!dy)return;if(e.deltaMode===1)dy*=34;else if(e.deltaMode===2)dy*=innerHeight;
 const en=eng(sc);e.preventDefault();en.go((en.raf?en.t:en.pos)+dy)},{passive:false});
if(!TOUCH)addEventListener("keydown",e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;const sc=scroller(e.target);if(!sc)return;
 const t=e.target,tag=t&&t.tagName;if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||(t&&t.isContentEditable))return;
 const k=e.key,btn=tag==="BUTTON"||tag==="A"||(t&&t.getAttribute&&t.getAttribute("role")==="button"),en=eng(sc),base=en.raf?en.t:en.pos,H=sc===root?innerHeight:sc.clientHeight;let d=0;
 if(k==="ArrowDown")d=64;else if(k==="ArrowUp")d=-64;else if(k==="PageDown"||(k===" "&&!btn&&!e.shiftKey))d=H*.88;else if(k==="PageUp"||(k===" "&&!btn&&e.shiftKey))d=-H*.88;
 else if(k==="Home"){e.preventDefault();en.go(0);return}else if(k==="End"){e.preventDefault();en.go(en.max());return}else return;
 if(!d)return;e.preventDefault();en.go(base+d)});
if(!TOUCH)document.addEventListener("click",e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||overlay()||pageLocked())return;
 const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute("href").slice(1);if(!id)return;
 if(/^(all-works|about|contact|project-\d+)$/.test(id))return;const el=document.getElementById(id);if(!el)return;
 e.preventDefault();eng(root).go(id==="hero"?0:el.getBoundingClientRect().top+scrollY)});
addEventListener("resize",()=>{const e=engines.get(root);if(e)e.t=Math.min(e.t,e.max())});
window.SMOOTH_SCROLL={to:y=>eng(root).go(y)};
})();
