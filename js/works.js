/* WORKS page + project detail. ONE system: reads WORKS/CATS/media/ph/LINKS from main.js; routes are #all-works and #project-N. */
(()=>{
/* ===== WORKS DATA — the 22 showreel projects (source: Project Index). Edit here. =====
   [file name (no extension), project name, client, year, category, video width, video height]
   Files: assets/videos/works/<file>.mp4 + <file>.webp (poster). Frame ratio = width/height, so every video keeps its real shape.
   Role / description / gallery are not in the index, so they are left empty and simply not shown. */
const VID="assets/videos/works/",
PROJECTS=window.PROJECTS_DATA,
WORKS=PROJECTS.map(([f,t,client,date,cat,w,h],i)=>({id:i+1,n:i,t,client,date,cat,type:cat,role:"",desc:"",gallery:[],mp4:VID+f+".mp4",webm:"",poster:VID+f+".webp",ar:w/h})),
CATS=[...new Set(WORKS.map(w=>w.cat))].map(c=>[c]);
/* Export real project data for sphere-upgrade.js */
window.WORKS_REAL = WORKS;
/* frame size helper: long side L, true aspect ratio */
/* a few source clips have black bars baked into the file; zoom (CSS only, files untouched) so they fill their card */
const ZM={"Quiet-The-Noise":";--z:1.2","Style-In-Motion":";--z:1.24","Last-Train-Daydream":";--z:1.08;--zo:50% 100%"};
const dims=(ar,L)=>ar>=1?[L,Math.round(L/ar)]:[Math.round(L*ar),L],kindOf=ar=>ar>=1.6?"l":ar>=1.15?"m":ar>=.9?"s":"p";
const q=(s,r=document)=>r.querySelector(s),pad=n=>String(n).padStart(2,"0"),N=WORKS.length,RMo=matchMedia("(prefers-reduced-motion:reduce)").matches,HOVER=matchMedia("(hover:hover)").matches;
const isPh=v=>!v||/^\[/.test(v),show=v=>isPh(v)?"—":v,body=document.body;
let filter="",cur=-1,fromList=false,lastScroll=0,geoOK=false;
/* ---------- cheap, cached placeholders/images: the generated noise is built once per size, images decoded once ---------- */
const PHB=new Map(),IMG=new Map();
function imgFor(src){let e=IMG.get(src);if(!e){e={im:new Image(),ok:false,cbs:[]};e.im.decoding="async";e.im.onload=()=>{e.ok=true;e.cbs.splice(0).forEach(f=>f())};e.im.src=src;IMG.set(src,e)}return e}
function phx(w,h,src){if(src){const im=new Image();im.className="phi";im.alt="";im.decoding="async";im.draggable=false;im.src=src;return im}
 const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),k=w+"x"+h;let b=PHB.get(k);if(!b){b=ph(w,h,null);PHB.set(k,b)}x.drawImage(b,0,0);return c}
/* ---------- text scramble (hover only; original text always restored) ---------- */
const SCR="01#%*+/<>_=:",SEL=".sx,.wkh a:not(.lg),.pdl li button,.pdx,.wob,#awb,#wf button,.pdl>b,.pdl .cn,#hd nav a",st=new Map();let sraf=0;
const tgt=el=>{if(el.querySelector(".rv-w"))return null;const k=[...el.children].find(c=>c.tagName==="SPAN"&&c.textContent.trim());return k&&!el.matches("#wf .hd button")?k:(el.children.length&&!k?null:el.children.length?k:el)};
function scrTick(now){sraf=0;st.forEach((s,el)=>{const p=now-s.t0;let out="";let done=true;for(let i=0;i<s.o.length;i++){const ch=s.o[i];if(ch===" "||p>s.d+i*26){out+=ch}else{done=false;out+=p<i*14?ch:SCR[Math.random()*SCR.length|0]}}
 s.el.textContent=out;if(done){s.el.textContent=s.o;st.delete(el)}});if(st.size)sraf=requestAnimationFrame(scrTick)}
function scramble(el){if(RMo)return;const t=tgt(el);if(!t)return;let s=st.get(el);if(!s){s={el:t,o:t.dataset.o||t.textContent,d:160}}t.dataset.o=s.o;s.t0=performance.now();st.set(el,s);if(!sraf)sraf=requestAnimationFrame(scrTick)}
function unscramble(el){const s=st.get(el);if(s){s.el.textContent=s.o;st.delete(el)}}
if(HOVER){document.addEventListener("mouseover",e=>{const el=e.target.closest(SEL);if(el&&!(e.relatedTarget&&el.contains(e.relatedTarget)))scramble(el)});
 document.addEventListener("mouseout",e=>{const el=e.target.closest(SEL);if(el&&!(e.relatedTarget&&el.contains(e.relatedTarget)))unscramble(el)})}
/* ---------- DOM ---------- */
const wk=document.createElement("div");wk.id="wk";wk.setAttribute("role","dialog");wk.setAttribute("aria-label","Works");
wk.innerHTML=`<canvas class="wkg" aria-hidden="true"></canvas><header class="wkh"><a href="#hero" class="lg anuj-logo" aria-label="ANUJ — home"><img src="assets/logo/anuj-logo-440.png" srcset="assets/logo/anuj-logo-220.png 1x,assets/logo/anuj-logo-440.png 2x,assets/logo/anuj-logo-880.png 3x" width="110" height="78" alt="ANUJ" decoding="async"></a><nav><a href="#all-works" aria-current="page" class="sx">WORKS</a><a href="#about" class="sx">ABOUT</a></nav><div class="hc"><span>${q("#hl").innerHTML}</span><span>${q("#he").innerHTML}</span></div><div class="r">PRODUCTION STUDIO</div></header><div class="wkl"><div class="wkt"><h1 class="d">SELECTED <em>WORK</em></h1><span class="wkc"></span></div><section class="wsec" data-k="h" aria-label="Horizontal projects"><h2 class="wsh"><span>CINEMATIC</span></h2><div class="wgrid wg-h"></div></section><section class="wsec" data-k="s" aria-label="Square projects"><h2 class="wsh"><span>EDITORIAL</span></h2><div class="wgrid wg-s"></div></section><section class="wsec" data-k="v" aria-label="Vertical projects"><h2 class="wsh"><span>VERTICAL STORIES</span></h2><div class="wgrid wg-v"></div></section></div>`;
const list=q(".wkl",wk),wkc=q(".wkc",wk),wf=document.createElement("div"),pd=document.createElement("div");
wf.id="wf";pd.id="pd";pd.setAttribute("role","dialog");pd.setAttribute("aria-label","Project");document.body.append(wk,wf,pd);
const catN=c=>WORKS.filter(w=>w.cat===c).length;
const items=WORKS.map((w,i)=>{const a=document.createElement("article");a.className="wi2 k"+(w.ar>=1.6?"l":w.ar>=.9?"s":"p");
 a.innerHTML=`<div class="wm" tabindex="0" role="button" aria-label="Open ${w.t}" style="--ar:${w.ar.toFixed(4)}${ZM[w.poster.split("/").pop().replace(".webp","")]||""}"><div class="wmi"></div><canvas class="wfx"></canvas></div><div class="wtx"><div class="wtt"><h3 class="d"><span>${w.t}</span></h3><p><span>${show(w.cat)}</span></p></div><svg class="wpl" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg><button class="sx wob" tabindex="-1" aria-hidden="true">OPEN PROJECT</button></div>`;
 const o={w,i,a,wm:q(".wm",a),mi:q(".wmi",a),fx:q(".wfx",a),v:null,ph:null,hid:false};
 const open=()=>{fromList=true;location.hash="project-"+(i+1)};o.wm.onclick=open;q(".wob",a).onclick=open;o.wm.onkeydown=e=>{if(e.key==="Enter")open()};q(".wg-"+(w.ar>=1.6?"h":w.ar>=.9?"s":"v"),list).appendChild(a);return o});
/* ---------- layout rhythm + category filter ---------- */
const vis=()=>items.filter(o=>!filter||o.w.cat===filter);
function relayout(){let k=0;items.forEach(o=>{if(o.hid)return;k++})}
function heading(){const n=vis().length;wkc.textContent=`${N} PROJECTS`}
function buildFilter(){const op=wf.classList.contains("op");
 wf.innerHTML=`<div class="pn">${[["",N]].concat(CATS.map(([c])=>[c,catN(c)])).map(([c,n])=>`<button data-t="${c}" class="${c===filter?"cur":""}"><span>${c||"ALL WORKS"} — ${pad(n)}</span></button>`).join("")}</div><div class="hd"><button id="wft" aria-expanded="${op}"><span>${filter||"ALL WORKS"}</span><span class="sg">${op?"−":"+"}</span></button></div><div class="fq"><span>:/FILTERS</span><span>${vis().length} PROJECTS</span></div>`;heading()}
wf.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.id==="wft"){const on=wf.classList.toggle("op");b.setAttribute("aria-expanded",on);b.lastElementChild.textContent=on?"−":"+";return}
 const t=b.dataset.t;if(t===undefined||t===filter)return;filter=t;{const on=wf.classList.contains("op");buildFilter();if(!on)wf.classList.remove("op")}
 const keep=vis();items.forEach(o=>{if(!keep.includes(o))o.a.classList.add("fo");else if(o.hid){o.hid=false;o.a.classList.remove("hid");o.a.classList.add("fo");o.a.classList.remove("in");requestAnimationFrame(()=>requestAnimationFrame(()=>{o.a.classList.remove("fo");io.unobserve(o.a);io.observe(o.a)}))}});
 setTimeout(()=>{items.forEach(o=>{if(!keep.includes(o)){o.hid=true;o.a.classList.add("hid");o.a.classList.remove("in")}o.a.classList.remove("fo")});relayout();wk.scrollTo({top:0,behavior:"instant"});keep.forEach(o=>{io.unobserve(o.a);io.observe(o.a)})},RMo?0:240)};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&wf.classList.contains("op")){wf.classList.remove("op");const g=q("#wft",wf);if(g){g.setAttribute("aria-expanded","false");g.lastElementChild.textContent="+"}}});
buildFilter();relayout();
/* ---------- lazy media, reveal, autoplay, next-project preload ---------- */
const placeholder=o=>{if(o.ph)return;o.ph=phx(...dims(o.w.ar,480),o.w.poster);o.mi.appendChild(o.ph);if(!o.w.poster&&!o.w.mp4&&!o.w.webm){const l=document.createElement("span");l.className="wkp";l.textContent="MEDIA TO BE ADDED";o.mi.appendChild(l)}};
function vidEl(w,pre){const v=document.createElement("video");v.muted=v.loop=v.playsInline=true;v.autoplay=false;v.controls=false;v.disablePictureInPicture=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("loop","");v.setAttribute("disablepictureinpicture","");v.setAttribute("preload",pre);if(w.poster)v.poster=w.poster;v.preload=pre;v.innerHTML=`<source src="${w.mp4}" type="video/mp4">`;return v}
function ensureVideo(o,pre){if(!o||o.v||!(o.w.mp4||o.w.webm))return;const v=vidEl(o.w,pre);v.style.opacity=0;v.style.transition="opacity .4s";v.addEventListener("loadeddata",()=>{v.style.opacity=1},{once:true});o.mi.appendChild(v);o.v=v}
const byEl=new Map(items.map(o=>[o.a,o])),io=new IntersectionObserver(es=>es.forEach(en=>{const o=byEl.get(en.target);if(!o||o.hid)return;
 if(en.isIntersecting){placeholder(o);o.a.classList.add("in");ensureVideo(o,"auto");syncPlay();const nx=items.slice(o.i+1).find(x=>!x.hid);if(nx)ensureVideo(nx,"metadata")}
 else if(o.v){o.v.pause();if(Math.abs(en.boundingClientRect.top)>innerHeight*1.2){o.v.removeAttribute("src");o.v.querySelectorAll("source").forEach(x=>x.remove());o.v.load();o.v.remove();o.v=null}} /* off-screen clips release their download so the visible ones always get a connection */}),{root:wk,rootMargin:"20% 0px 20% 0px",threshold:.05});
items.forEach(o=>io.observe(o.a));
/* autoplay safety net: if a browser blocked play() (e.g. iOS Low Power Mode) or the tab was hidden, retry for on-screen cards on the first touch/click and when the tab returns */
/* cached geometry: every card's top/height in scroll-content coordinates. Measured only when the layout changed (never while scrolling), so scroll handlers do zero layout reads. */
function geo(){const st=wk.scrollTop;for(const o of items){if(o.hid){o.gt=-1e9;o.gh=0;continue}const r=o.a.getBoundingClientRect();o.gt=r.top+st;o.gh=r.height}geoOK=true}
new ResizeObserver(()=>{geoOK=false}).observe(list);addEventListener("resize",()=>{geoOK=false});
function syncPlay(){if(!wk.classList.contains("on")||pd.classList.contains("on"))return;if(!geoOK)geo();const H=innerHeight,st=wk.scrollTop,mid=st+H/2;let best=null,bd=1e9;
 for(const o of items){if(o.hid||!o.v||o.gt+o.gh<st||o.gt>st+H)continue;const d=Math.abs(o.gt+o.gh/2-mid);if(d<bd){bd=d;best=o}}
 for(const o of items){if(!o.v)continue;if(o===best){if(o.v.paused)o.v.play().catch(()=>{})}else if(!o.v.paused)o.v.pause()}}
let spT=0;wk.addEventListener("scroll",()=>{if(!spT)spT=setTimeout(()=>{spT=0;syncPlay()},140)},{passive:true});
const kick=()=>syncPlay();
["touchstart","pointerdown"].forEach(ev=>wk.addEventListener(ev,kick,{passive:true,once:true}));
document.addEventListener("visibilitychange",()=>{if(!document.hidden)kick()});
/* ---------- media pointer reaction: only while the pointer moves; one shared loop that stops itself ---------- */
const CH="+=#%@*:/<>";let act=null,cells=[],raf=0,mx=0,my=0,lastMv=0,cellOwner=null;
function loop(now){raf=0;const o=act||cellOwner;if(!o)return;const c=o.fx,x=c.getContext("2d"),r=c.getBoundingClientRect();
 if(c.width!==(r.width|0)||c.height!==(r.height|0)){c.width=r.width|0;c.height=r.height|0}
 x.clearRect(0,0,c.width,c.height);const S=14;
 if(act&&now-lastMv<90){const cx=Math.round((mx-r.left)/S),cy=Math.round((my-r.top)/S);for(let k=0;k<4;k++){const dx=(Math.random()*7|0)-3,dy=(Math.random()*5|0)-2;if(dx*dx+dy*dy<=10)cells.push({x:cx+dx,y:cy+dy,l:1,c:CH[Math.random()*CH.length|0],b:Math.random()<.55})}}
 else if(act)o.mi.style.transform=""; /* pointer stopped: media returns to rest */
 cells=cells.filter(k=>(k.l-=.05)>0);x.font="11px DotGothic16, monospace";x.textAlign="center";x.textBaseline="middle";
 cells.forEach(k=>{x.globalAlpha=Math.min(1,k.l*1.6);x.fillStyle=k.b?"#000":"#fff";x.fillRect(k.x*S,k.y*S,S,S);x.fillStyle=k.b?"#fff":"#000";x.fillText(k.c,k.x*S+S/2,k.y*S+S/2)});x.globalAlpha=1;
 if(cells.length||(act&&now-lastMv<90))raf=requestAnimationFrame(loop);else{x.clearRect(0,0,c.width,c.height);cellOwner=null}}
if(!RMo&&HOVER)items.forEach(o=>{
 o.wm.addEventListener("pointermove",e=>{if(act&&act!==o){cells=[]}mx=e.clientX;my=e.clientY;lastMv=performance.now();act=cellOwner=o;const r=o.wm.getBoundingClientRect();o.mi.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*-14}px,${((e.clientY-r.top)/r.height-.5)*-10}px) scale(1.04)`;if(!raf)raf=requestAnimationFrame(loop)});
 o.wm.addEventListener("pointerleave",()=>{if(act===o)act=null;o.mi.style.transform="";if(!raf&&cells.length)raf=requestAnimationFrame(loop)})});
/* ---------- background glitch: a few small independent ASCII clusters, each born / fading / re-born elsewhere; one canvas, 20fps, idle when hidden ---------- */
const gc=q(".wkg",wk),gx=gc.getContext("2d");let gRaf=0,gLast=0,gW=0,gH=0,CL=[];
const GCH="ARTEFK0123456789%#*+:<>/_=",gch=()=>GCH[Math.random()*GCH.length|0];
function newCl(){const cs=10+(Math.random()*3|0)*2,w=2+(Math.random()*6|0),h=1+(Math.random()*3|0);return{x:Math.round(Math.random()*gW/cs)*cs,y:Math.round(Math.random()*gH/cs)*cs,cs,w,h,t:0,life:1400+Math.random()*3200,cells:Array.from({length:w*h},()=>Math.random()<.7?gch():""),bar:Math.random()<.35}}
function glLoop(now){gRaf=0;return;if(RMo||!wk.classList.contains("on")||document.hidden)return;gRaf=requestAnimationFrame(glLoop);if(now-gLast<50)return;const dt=now-gLast;gLast=now;
 if(gc.width!==innerWidth||gc.height!==innerHeight){gW=gc.width=innerWidth;gH=gc.height=innerHeight}
 if(pd.classList.contains("on")){gx.clearRect(0,0,gW,gH);return}
 if(!CL.length)CL=Array.from({length:TOUCHW?4:7},()=>{const c=newCl();c.t=Math.random()*c.life;return c});
 gx.clearRect(0,0,gW,gH);
 for(let i=0;i<CL.length;i++){const c=CL[i];c.t+=dt;if(c.t>c.life){CL[i]=newCl();continue}
  const p=c.t/c.life,a=Math.sin(Math.PI*Math.min(1,p))*.55,sh=Math.random()<.06?(Math.random()-.5)*c.cs*3:0;
  if(c.bar&&Math.random()<.5){gx.fillStyle=`rgba(255,255,255,${a*.14})`;gx.fillRect(c.x+sh,c.y-c.cs/2,c.w*c.cs*.8,c.cs*.5)}
  gx.font=`${c.cs}px DotGothic16, monospace`;gx.textBaseline="top";gx.fillStyle=`rgba(255,255,255,${a})`;
  for(let k=0;k<c.cells.length;k++){if(Math.random()<.04)c.cells[k]=Math.random()<.7?gch():"";if(c.cells[k])gx.fillText(c.cells[k],c.x+(k%c.w)*c.cs*.8+sh,c.y+((k/c.w)|0)*c.cs)}}}
const TOUCHW=!HOVER;
function sched(){if(!gRaf&&!RMo)gRaf=requestAnimationFrame(glLoop)}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)sched()});
/* ---------- scroll-linked motion: inertial parallax on media + text blocks (translate property, GPU, no layout) ---------- */
let pxRaf=0,pxCur=0,pxTgt=0;
const pxVis=o=>{const r=o.a.getBoundingClientRect();return r.bottom>-100&&r.top<innerHeight+100?r:null};
function pxStep(){pxRaf=0;if(!geoOK)geo();const st=wk.scrollTop,H=innerHeight;pxCur+=(st-pxCur)*.12;const vel=st-pxCur;
 for(const o of items){if(o.hid||o.gt-st>H+100||o.gt+o.gh-st<-100)continue;const p=((o.gt+o.gh/2-st)-H/2)/H,v=RMo?"":(p*-26).toFixed(1);
  if(o._p!==v){o._p=v;o.wm.style.translate=v===""?"":"0 "+v+"px"}}
 if(Math.abs(vel)>.3&&wk.classList.contains("on"))pxRaf=requestAnimationFrame(pxStep)}
function pxStart(){if(RMo)return;pxTgt=wk.scrollTop;pxCur=pxTgt;pxRaf=requestAnimationFrame(pxStep)}
wk.addEventListener("scroll",()=>{if(RMo)return;pxTgt=wk.scrollTop;if(!pxRaf)pxRaf=requestAnimationFrame(pxStep)},{passive:true});
/* ---------- project detail ---------- */
const clipOf=b=>`inset(${Math.max(0,b.top)}px ${Math.max(0,innerWidth-b.right)}px ${Math.max(0,innerHeight-b.bottom)}px ${Math.max(0,b.left)}px)`;
const fmt=s=>isFinite(s)?pad(Math.floor(s/60))+":"+pad(Math.floor(s%60)):"00:00";
let ogEl=null,pdm=null,pv=null,pdTimer=0,fieldBuilt=false,fieldGeo=null;
/* Project media: poster <img> underneath, THE project's own <video> layered on top (both absolutely positioned — previously both were block-level
   at 100% height so the video was pushed below the poster and clipped: audio played, picture never showed). Source is set on this element only. */
function startVideo(v){v.muted=false;const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(()=>{})})} /* sound first (the open was a user gesture); falls back to muted if the browser refuses */
function mediaFor(w){const m=document.createElement("div");m.className="pdm";m.dataset.p=w.n;m.appendChild(phx(...dims(w.ar,960),w.poster));
 if(w.mp4){const v=document.createElement("video");v.playsInline=true;v.loop=true;v.preload="auto";v.dataset.src=w.mp4;v.setAttribute("playsinline","");v.style.opacity=0;v.style.transition="opacity .35s";
  v.addEventListener("loadeddata",()=>{if(v.dataset.src===w.mp4)v.style.opacity=1},{once:true});
  v.addEventListener("error",()=>{if(!v.dataset.retry){v.dataset.retry=1;v.src=w.mp4+"?r=1";v.load();startVideo(v)}},{once:false});
  v.src=w.mp4;m.appendChild(v);v.load();startVideo(v)}return m}

function bar(m,w){const b=q(".pdb",pd),v=q("video",m);b.classList.toggle("nv",!v);pv=v||null;const tm=q(".tm",b),pl=q(".pl",b),sk=q(".sk",b),vo=q(".vol",b);tm.textContent="00:00";sk.value=0;pl.textContent="▶";if(!v)return;v.volume=+vo.value;q(".mu",b).textContent=v.muted?"🔇":"🔊";
 v.ontimeupdate=()=>{if(v.duration)sk.value=v.currentTime/v.duration*1000;tm.textContent=fmt(v.currentTime)};v.onvolumechange=()=>{q(".mu",b).textContent=v.muted||!v.volume?"🔇":"🔊"};v.onplay=()=>pl.textContent="❚❚";v.onpause=()=>pl.textContent="▶";if(!v.paused)pl.textContent="❚❚"}
/* hover-opened project list */
function setOpen(on){const l=q(".pdl",pd);if(!l)return;clearTimeout(pdTimer);l.classList.toggle("o",on);const f=q(".pdf",pd);if(f)f.classList.toggle("o",on);if(on){buildField();hoverProj(-1)}else{resetNeighbours();stopPreview()}}
function hoverClose(){clearTimeout(pdTimer);pdTimer=setTimeout(()=>setOpen(false),240)}
function resetNeighbours(){pd.querySelectorAll(".pdl li").forEach(li=>li.style.removeProperty("--dx"))}
function neighbours(k){pd.querySelectorAll(".pdl li").forEach((li,j)=>{const d=Math.abs(j-k);li.style.setProperty("--dx",k<0?"0px":d===0?"10px":d<4?((j%2?1:-1)*(4-d)*2+4)+"px":"0px")})}
function buildField(){const f=q(".pdf",pd);if(fieldBuilt||!f)return;fieldBuilt=true;WORKS.forEach((w,i)=>{const t=document.createElement("div");t.className="pt";t.dataset.i=i;t.appendChild(phx(0,0,w.poster));f.appendChild(t)});measure();hoverProj(-1)}
function measure(){const f=q(".pdf",pd);if(!f)return;const r=f.getBoundingClientRect();fieldGeo={W:r.width,H:r.height}}
/* hover preview: ONE preview <video> exists at a time, created for the hovered project only (debounced so sweeping the list never starts downloads), removed when the pointer leaves */
let prV=null,prI=-1,prT=0;
function stopPreview(){clearTimeout(prT);prI=-1;if(prV){const v=prV;prV=null;v.pause();v.removeAttribute("src");v.load();v.remove()}}
function startPreview(h){if(h===prI)return;stopPreview();prI=h;if(h<0)return;const w=WORKS[h];if(!w||!w.mp4)return;
 prT=setTimeout(()=>{const t=pd.querySelector('.pdf .pt[data-i="'+h+'"]');if(!t||prI!==h)return;const v=document.createElement("video");v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.preload="auto";v.disablePictureInPicture=true;v.className="pvv";v.setAttribute("playsinline","");v.style.opacity=0;
  v.addEventListener("playing",()=>{if(prV===v)v.style.opacity=1},{once:true});v.src=w.mp4;prV=v;t.appendChild(v);v.load();v.play().catch(()=>{})},140)}
function hoverProj(h){startPreview(h);const f=q(".pdf",pd);if(!f||!fieldGeo)return;const C=5,R=Math.ceil(N/C),{W,H}=fieldGeo,tw=Math.min(W/C*.8,200),th=tw*9/16,bx=i=>{const a=WORKS[i].ar;return a>=tw/th?[tw,tw/a]:[th*a,th]},pos=i=>[((i%C)+.5)/C*W,((i/C|0)+.5)/R*H];
 f.querySelectorAll(".pt").forEach(t=>{const i=+t.dataset.i,[cx,cy]=pos(i),[bw,bh]=bx(i);t.style.width=bw+"px";t.style.height=bh+"px";t.style.left=(cx-bw/2)+"px";t.style.top=(cy-bh/2)+"px";
  let tx=0,ty=0,sc=1,op=i===cur?.7:.38,z=1,dl=0;
  if(h>=0){const [hx,hy]=pos(h);if(i===h){tx=W/2-cx;ty=H/2-cy;sc=Math.min(bw>=bh?2.8:4,(W*.4)/bw,(H*.6)/bh);op=1;z=5}else{const dx=cx-hx,dy=cy-hy,d=Math.hypot(dx,dy)||1,push=Math.min(W*.18,420)*Math.exp(-d/(W*.28));tx=dx/d*push;ty=dy/d*push;sc=.82+.12*Math.min(1,d/(W*.4));op=.22+.2*Math.min(1,d/(W*.5));dl=Math.min(160,d/W*260)}}
  t.style.transitionDelay=dl+"ms";t.style.opacity=op;t.style.zIndex=z;t.style.transform=`translate3d(${tx}px,${ty}px,0) scale(${sc})`})}
function buildPD(){fieldBuilt=false;pd.innerHTML=`<div class="pdh"><div class="pdl"><i class="pdz"></i><b>WORKS /</b><span class="cn"></span><ul>${WORKS.map((w,i)=>`<li style="--i:${i}"><button data-i="${i}">${w.t}</button></li>`).join("")}</ul></div><div class="pdc"></div><button class="pdx">CLOSE ↵</button></div><div class="pds"><div class="pdf" aria-hidden="true"></div><div class="pdb"><div class="bar"><button class="pr" aria-label="Previous project">⏮</button><button class="pl" aria-label="Play or pause">▶</button><button class="nx" aria-label="Next project">⏭</button><input class="sk" type="range" min="0" max="1000" value="0" aria-label="Seek"><span class="tm">00:00</span><button class="mu" aria-label="Mute">🔊</button><input class="vol" type="range" min="0" max="1" step=".05" value="1" aria-label="Volume"><button class="fs" aria-label="Fullscreen">⛶</button></div><div class="sub"><span class="tt">00:00</span><span>SCROLL DOWN FOR MORE INFO</span></div></div></div><div class="pdi"></div>`;
 const b=q(".pdb",pd),l=q(".pdl",pd),ul=q("ul",l);
 if(HOVER){l.addEventListener("pointerenter",()=>setOpen(true));l.addEventListener("pointerleave",hoverClose);
  ul.addEventListener("mouseover",e=>{const bt=e.target.closest("button");if(!bt)return;const k=+bt.dataset.i;neighbours(k);hoverProj(k)});ul.addEventListener("mouseleave",()=>{resetNeighbours();hoverProj(-1)})}
 else{const tg=()=>setOpen(!l.classList.contains("o"));q("b",l).onclick=tg;q(".cn",l).onclick=tg}
 ul.onclick=e=>{const k=e.target.closest("button");if(k){go(+k.dataset.i,+k.dataset.i>cur?1:-1);if(!HOVER)setOpen(false)}};
 pd.onpointerdown=e=>{if(!HOVER&&!e.target.closest(".pdl"))setOpen(false)};
 q(".pdx",pd).onclick=closeP;q(".pr",b).onclick=()=>go((cur-1+N)%N,-1);q(".nx",b).onclick=()=>go((cur+1)%N,1);
 q(".pl",b).onclick=()=>{if(pv)pv.paused?pv.play():pv.pause()};q(".sk",b).oninput=e=>{if(pv&&pv.duration)pv.currentTime=e.target.value/1000*pv.duration};
 q(".vol",b).oninput=e=>{if(pv){pv.muted=false;pv.volume=+e.target.value}q(".mu",b).textContent=+e.target.value?"🔊":"🔇"};q(".mu",b).onclick=()=>{if(!pv)return;pv.muted=!pv.muted;q(".mu",b).textContent=pv.muted?"🔇":"🔊"};
 q(".fs",b).onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else{const t=pv||pdm;t&&t.requestFullscreen&&t.requestFullscreen().catch(()=>{})}};
 pd._io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{root:pd,threshold:.15})}
function fillInfo(w){const g=(w.gallery&&w.gallery.length)?w.gallery.map(s=>`<img loading="lazy" src="${s}" alt="">`).join(""):"";
 const inf=q(".pdi",pd);inf.innerHTML=`<h2 class="d">${w.t}</h2>${isPh(w.desc)?"":`<p class="ds">${w.desc}</p>`}<dl><div><dt>CLIENT</dt><dd>${show(w.client)}</dd></div><div><dt>CATEGORY</dt><dd>${show(w.cat)}</dd></div><div><dt>YEAR</dt><dd>${show(w.date)}</dd></div>${w.role?`<div><dt>ROLE</dt><dd>${w.role}</dd></div>`:""}</dl>${g?`<div class="gl">${g}</div>`:""}`;[...inf.children].forEach(c=>pd._io.observe(c))}
function setMeta(i){const w=WORKS[i];q(".pdc",pd).textContent=isPh(w.client)?w.t:w.client;q(".cn",pd).textContent=w.t;pd.querySelectorAll(".pdl li button").forEach((b,k)=>k===i?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current"));document.title="ANUJ — "+w.t}
function openP(i){buildPD();cur=i;const w=WORKS[i],s=q(".pds",pd);body.classList.add("pd-on");pd.classList.add("on");pd.scrollTop=0;
 const m=mediaFor(w);s.insertBefore(m,s.firstChild);pdm=m;bar(m,w);setMeta(i);fillInfo(w);
 const items_i=items[i];items.forEach(o=>{if(o.v)o.v.pause()});
 ogEl=window.WKORIGIN&&window.WKORIGIN.isConnected&&+window.WKORIGIN.dataset.p===i?window.WKORIGIN:null;window.WKORIGIN=null;const r=(ogEl||items_i.wm).getBoundingClientRect();
 if(!RMo){pd.style.transition="none";pd.style.clipPath=clipOf(r);pd.getBoundingClientRect();pd.style.transition="";requestAnimationFrame(()=>requestAnimationFrame(()=>pd.style.clipPath="inset(0 0 0 0)"))}else pd.style.clipPath="none";
 q(".pdx",pd).focus({preventScroll:true})}
function go(i,d){if(i===cur||pd.dataset.cl)return;history.replaceState(null,"",location.pathname+location.search+"#project-"+(i+1));swap(i,d)}
function swap(i,d){const w=WORKS[i],s=q(".pds",pd),old=pdm;cur=i;pd.scrollTo({top:0});if(pv)pv.pause();
 const m=mediaFor(w);m.classList.add("en");if(d<0)m.classList.add("up");s.insertBefore(m,q(".pdf",s));pdm=m;bar(m,w);setMeta(i);
 pd.querySelectorAll(".pdi>*").forEach(c=>c.classList.remove("in"));fillInfo(w);
 if(old){old.classList.add("lv");setTimeout(()=>{old.querySelectorAll("video").forEach(v=>{v.pause();v.removeAttribute("src");v.load()});old.remove()},RMo?0:820)}setTimeout(()=>m.classList.remove("en","up"),RMo?0:820)}
function closeP(){if(!pd.classList.contains("on")||pd.dataset.cl)return;if(fromList){fromList=false;history.back()}else location.hash="all-works"}
function hardClose(){stopPreview();pd.querySelectorAll("video").forEach(v=>{v.pause();v.removeAttribute("src");v.load()});pd.classList.remove("on");body.classList.remove("pd-on");delete pd.dataset.cl;if(pd._io){pd._io.disconnect();pd._io=null}pd.innerHTML="";pd.style.clipPath="";pdm=pv=null;cur=-1;ogEl=null;clearTimeout(pdTimer);setTimeout(syncPlay,60)}
function finishClose(){if(!pd.classList.contains("on"))return;pd.dataset.cl=1;const o=items[cur];if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 let r=ogEl&&ogEl.isConnected&&+ogEl.dataset.p===cur?ogEl.getBoundingClientRect():o&&!o.hid&&o.wm.getBoundingClientRect();if(r&&(r.bottom<0||r.top>innerHeight)){wk.scrollTo({top:wk.scrollTop+r.top-innerHeight*.25,behavior:"instant"});r=o.wm.getBoundingClientRect()}
 if(RMo||!r){hardClose();return}pd.style.clipPath=clipOf(r);setTimeout(hardClose,900)}
/* ---------- routing (called from main.js route()) ---------- */
function openWorks(){if(wk.classList.contains("on"))return;geoOK=false;wk.classList.add("on");if(!RMo)wk.classList.add("in");body.classList.add("wk-on");body.style.overflow="hidden";wk.scrollTop=lastScroll;buildFilter();setTimeout(()=>wk.classList.remove("in"),950);sched();pxStart()}
function closeWorks(){if(!wk.classList.contains("on"))return;lastScroll=wk.scrollTop;wk.classList.remove("on");body.classList.remove("wk-on");wf.classList.remove("op");items.forEach(o=>{if(o.v)o.v.pause()});CL=[];gx.clearRect(0,0,gW,gH)}
window.WK={handle(h){const m=h.match(/^project-(\d+)$/);if(m&&+m[1]>N){history.replaceState(null,"",location.pathname+location.search+"#all-works");h="all-works"}const mm=h.match(/^project-(\d+)$/),pj=mm&&+mm[1]>=1&&+mm[1]<=N?+mm[1]-1:-1;
 if(pj>=0){openWorks();if(pd.classList.contains("on")){if(pj!==cur)swap(pj,pj>cur?1:-1)}else{if(filter&&items[pj].hid){filter="";items.forEach(o=>{o.hid=false;o.a.classList.remove("hid")});relayout();buildFilter()}placeholder(items[pj]);openP(pj)}body.style.overflow="hidden";return true}
 if(h==="all-works"){if(pd.classList.contains("on"))finishClose();openWorks();body.style.overflow="hidden";return true}
 if(pd.classList.contains("on"))hardClose();closeWorks();document.title="ANUJ — Work With Anuj · Production Studio";return false}};
/* header WORKS / SEE ALL WORKS: same destination; also works when the hash is already #all-works */
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#all-works"],#awb');if(a&&location.hash==="#all-works"){e.preventDefault();WK.handle("all-works")}},true);
addEventListener("keydown",e=>{const pdOn=pd.classList.contains("on");
 if(e.key==="Escape"&&pdOn){e.stopImmediatePropagation();closeP()}
 else if(e.key==="Escape"&&wk.classList.contains("on")&&!wf.classList.contains("op")){e.stopImmediatePropagation();location.hash="hero"}
 else if(pdOn&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){e.stopImmediatePropagation();const d=e.key==="ArrowRight"?1:-1;go((cur+d+N)%N,d)}
 else if(pdOn&&e.key===" "&&pv&&!/BUTTON|INPUT/.test(document.activeElement.tagName)){e.preventDefault();pv.paused?pv.play():pv.pause()}},true);
addEventListener("resize",()=>{if(pd.classList.contains("on")){measure();hoverProj(-1)}});
document.addEventListener("visibilitychange",()=>{if(document.hidden)items.forEach(o=>o.v&&o.v.pause())});
if(/^#(project-\d+|all-works)$/.test(location.hash))setTimeout(()=>WK.handle(location.hash.slice(1)),450);
})();
