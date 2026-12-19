/* CONTACT PAGE — ASCII terminal redesign. Scoped to #cts. Uses globals from main.js: LINKS, ENQUIRY_ENDPOINT, M, RM, TOUCH, rc. */
(()=>{
const root=document.querySelector("#cts");if(!root)return;
const q=(s,r=root)=>r.querySelector(s),qa=(s,r=root)=>[...r.querySelectorAll(s)];
const HOVER=matchMedia("(hover:hover) and (pointer:fine)").matches,CH="ANUJ0123456789#%*+=:/<>_";
const rch=()=>CH[Math.random()*CH.length|0];

/* ---------- data ---------- */
const SERVICES=["Creative Direction & Concept Development","Pre-Production, Storyboarding & Visual Planning","Filmmaking & Video Production","Cinematography & Director of Photography (DOP)","VFX & Visual Effects Compositing","Video Editing & Post-Production","Motion Graphics & 2D/3D Animation","AI Creative Technology & Generative AI","Photography & Photo Post-Production","Brand Content Creation & Advertising","Scriptwriting, Content Writing & Storytelling","Graphic Design & Branding","Sound Design & Audio Post-Production","Color Grading & Visual Finishing","Web Design & Development","Event Production & Management","Art, Illustration & Visual Development","Freelance, Remote & Creative Production Services","Set Designing & Production Design"];
const BUDGET={INR:["₹50,000–₹1,00,000","₹1,00,000–₹2,50,000","₹2,50,000–₹5,00,000","₹5,00,000–₹10,00,000","₹10,00,000–₹25,00,000","₹25,00,000+","Custom / Let's Discuss"],
USD:["$600–$1,200","$1,200–$3,000","$3,000–$6,000","$6,000–$12,000","$12,000–$30,000","$30,000+","Custom / Let's Discuss"]};

/* ---------- year indicator ---------- */
q(".ct-yr").textContent="// "+new Date().getFullYear();

/* ---------- terminal dropdown (listbox pattern) ---------- */
const all=[];
function Dropdown(el,opts,onPick){
 const tg=q(".ct-tg",el),ls=q(".ct-ls",el),val=q(".ct-v",el),hid=q("input[type=hidden]",el),uid=el.dataset.dd;let items=[],act=-1,open=false,tClose=0,sel=null,by="";
 function render(list){ls.innerHTML="";items=list.map((t,i)=>{const li=document.createElement("li");li.setAttribute("role","option");li.id=`ct-${uid}-${i}`;li.dataset.v=t;li.innerHTML=`<span class="n">${String(i+1).padStart(2,"0")}</span><span class="t"></span>`;li.lastChild.textContent=t;li.setAttribute("aria-selected",t===sel?"true":"false");if(t===sel)li.classList.add("sel");
  li.addEventListener("pointerenter",()=>setAct(i,false));li.addEventListener("click",e=>{e.stopPropagation();pick(i)});ls.appendChild(li);return li});act=-1}
 function setAct(i,scroll=true){items.forEach(x=>x.classList.remove("act"));act=i;if(i<0){ls.removeAttribute("aria-activedescendant");return}const li=items[i];li.classList.add("act");ls.setAttribute("aria-activedescendant",li.id);if(scroll)li.scrollIntoView({block:"nearest"})}
 function show(){if(open)return;all.forEach(d=>d!==api&&d.close());open=true;el.classList.add("op");tg.setAttribute("aria-expanded","true");const si=items.findIndex(x=>x.dataset.v===sel);setAct(si>=0?si:0)}
 function close(focus){if(!open)return;open=false;el.classList.remove("op");tg.setAttribute("aria-expanded","false");setAct(-1);if(focus)tg.focus()}
 function pick(i){const t=items[i].dataset.v;sel=t;hid.value=t;val.textContent=t;el.classList.add("has");items.forEach(x=>{const on=x.dataset.v===t;x.classList.toggle("sel",on);x.setAttribute("aria-selected",on)});close(true);onPick&&onPick(t);if(!RM){el.classList.remove("ping");void el.offsetWidth;el.classList.add("ping")}}
 tg.addEventListener("click",e=>{e.stopPropagation();if(open&&by==="hover"){by="click";return}if(open)close();else{show();by="click"}});
 if(HOVER){el.addEventListener("pointerenter",e=>{if(e.pointerType!=="mouse")return;clearTimeout(tClose);if(!open){show();by="hover"}});el.addEventListener("pointerleave",e=>{if(e.pointerType!=="mouse")return;tClose=setTimeout(()=>close(),260)})}
 const key=e=>{const n=items.length;
  if(!open&&["ArrowDown","ArrowUp","Enter"," "].includes(e.key)){e.preventDefault();show();return}
  if(!open)return;
  if(e.key==="ArrowDown"){e.preventDefault();setAct((act+1)%n)}else if(e.key==="ArrowUp"){e.preventDefault();setAct((act-1+n)%n)}
  else if(e.key==="Home"){e.preventDefault();setAct(0)}else if(e.key==="End"){e.preventDefault();setAct(n-1)}
  else if(e.key==="Enter"||e.key===" "){e.preventDefault();if(act>=0)pick(act)}
  else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close(true)}
  else if(e.key==="Tab")close();
  else if(e.key.length===1&&/\S/.test(e.key)){const k=e.key.toLowerCase(),st=(act+1)%n;for(let j=0;j<n;j++){const i=(st+j)%n;if(items[i].dataset.v.toLowerCase().replace(/^[₹$]/,"").startsWith(k)){setAct(i);break}}}};
 tg.addEventListener("keydown",key);ls.addEventListener("keydown",key);
 const api={render,close,get value(){return sel},clear(){sel=null;hid.value="";val.textContent="—";el.classList.remove("has");items.forEach(x=>{x.classList.remove("sel");x.setAttribute("aria-selected","false")})},keepSel(t){sel=t;render(opts())}};
 render(opts());all.push(api);return api}
document.addEventListener("click",e=>{if(!e.target.closest("#cts .ct-dd"))all.forEach(d=>d.close())});

const svc=Dropdown(q('[data-dd="service"]'),()=>SERVICES);
/* budget: currency switch only swaps the option list; a chosen bracket is never converted or silently changed */
let cur="INR",budCur=null;const bEl=q('[data-dd="budget"]'),note=q(".ct-note",bEl),curIn=q('input[name="currency"]',bEl);
const bud=Dropdown(bEl,()=>BUDGET[cur],()=>{budCur=cur;curIn.value=cur;note.textContent=""});
qa(".ct-cur button",bEl).forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();const c=b.dataset.c;if(c===cur)return;cur=c;
 qa(".ct-cur button",bEl).forEach(x=>x.setAttribute("aria-checked",x.dataset.c===c));bud.keepSel(bud.value);
 if(!bud.value)curIn.value=c;
 note.textContent=bud.value&&budCur!==c?`SELECTED: ${bud.value} (${budCur}) — CHOOSE A NEW ${c} BRACKET TO REPLACE IT.`:""}));
qa(".ct-cur button",bEl).forEach(b=>b.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();const o=qa(".ct-cur button",bEl).find(x=>x!==b);o.click();o.focus()}}));

/* ---------- submission: real backend only; no fake success ---------- */
const f=q("#ctf"),stEl=q(".ct-st"),send=q(".ct-send"),sendT=send.firstChild;
const setSt=(t,k)=>{stEl.textContent=t;stEl.dataset.k=k||""};
f.addEventListener("input",e=>{const l=e.target.closest(".ct-f,.ct-msg");if(l)l.classList.remove("bad")});
f.addEventListener("submit",async e=>{e.preventDefault();if(f.classList.contains("busy"))return;
 const d=Object.fromEntries(new FormData(f));const bad=[];
 const mark=(n,m)=>{const el=f.querySelector(`[name=${n}]`);el.closest(".ct-f,.ct-msg").classList.add("bad");bad.push(m)};
 if(!d.name.trim())mark("name","NAME REQUIRED");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim()))mark("email","VALID EMAIL REQUIRED");
 if(d.message.trim().length<10)mark("message","MESSAGE REQUIRED (MIN 10 CHARACTERS)");
 if(bad.length){setSt("> ERROR: "+bad.join(" · "),"err");f.querySelector(".bad input,.bad textarea").focus();return}
 if(typeof ENQUIRY_ENDPOINT==="undefined"||!ENQUIRY_ENDPOINT){setSt("> ERROR: NO SUBMISSION BACKEND CONFIGURED — MESSAGE NOT SENT.","err");return}
 const payload={name:d.name.trim(),email:d.email.trim(),service:d.service||"",budget:d.budget||"",currency:d.budget?(budCur||cur):"",message:d.message.trim(),website:d.website||"",page:location.href};
 f.classList.add("busy");send.disabled=true;sendT.textContent="[ SENDING ··· ]";setSt("> TRANSMITTING…","load");
 try{const r=await fetch(ENQUIRY_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(payload)});
  let j={};try{j=await r.json()}catch{}
  /* GitHub Pages / static hosts have no PHP: contact.php answers 404/405/501 -> fall back to the visitor's mail app */
  if(!r.ok&&[404,405,501].includes(r.status)){const to=(typeof LINKS!=="undefined"&&LINKS.email)||"anuj.kataria.insan@gmail.com";
   const body=["Name: "+payload.name,"Email: "+payload.email,"Service: "+(payload.service||"-"),"Budget: "+(payload.budget?payload.budget+" "+payload.currency:"-"),"","Message:",payload.message].join("\n");
   location.href="mailto:"+to.replace(/^mailto:/,"")+"?subject="+encodeURIComponent("Project enquiry — "+payload.name)+"&body="+encodeURIComponent(body);
   setSt("> OPENING YOUR MAIL APP — PRESS SEND THERE TO DELIVER THE MESSAGE.","ok");return}
  if(!r.ok||!j.ok)throw new Error(j.error||("HTTP "+r.status));
  setSt("> MESSAGE RECEIVED. THANK YOU — ANUJ WILL GET BACK TO YOU SOON.","ok");f.reset();svc.clear();bud.clear();budCur=null;curIn.value=cur;note.textContent=""}
 catch(err){setSt("> ERROR: MESSAGE NOT SENT ("+String(err.message||"NETWORK").toUpperCase().slice(0,80)+"). PLEASE TRY AGAIN.","err")}
 finally{f.classList.remove("busy");send.disabled=false;sendT.textContent="[ SEND MESSAGE → ]"}});

/* ---------- social links: only the ones configured in LINKS (main.js); nothing invented ---------- */
qa(".ct-soc a").forEach(a=>{let h=(typeof LINKS!=="undefined"&&LINKS[a.dataset.k])||"";if(a.dataset.k==="email"&&h&&!/^(mailto:|https?:)/.test(h))h="mailto:"+h;
 if(h){a.href=h;if(/^https?:/.test(h)){a.target="_blank";a.rel="noopener"}}else{a.classList.add("off");a.setAttribute("aria-disabled","true");a.title=a.getAttribute("aria-label")+" — link not set yet"}});

/* ---------- canvases ---------- */
const DPR=Math.min(2,devicePixelRatio||1);
function fit(c){const r=c.getBoundingClientRect(),w=Math.max(1,r.width|0),h=Math.max(1,r.height|0);if(c._w!==w||c._h!==h){c._w=w;c._h=h;c.width=w*DPR;c.height=h*DPR;c.getContext("2d").setTransform(DPR,0,0,DPR,0,0);return true}return false}

/* portrait: Anuj's own photograph (assets/images/anuj-portrait.webp, from his Hero photo2) rendered as white ASCII on black */
const PSRC="assets/images/anuj-portrait.webp",por=q(".ct-por"),px=por.getContext("2d"),img=new Image();let pcells=null,pcs=0;
const RAMP=".:-=+*#%@";
function buildPortrait(){if(!img.complete||!img.naturalWidth)return;fit(por);const W=por._w,H=por._h;pcs=W<360?5:6;const cols=Math.ceil(W/pcs),rows=Math.ceil(H/pcs);
 const s=document.createElement("canvas");s.width=cols;s.height=rows;const sx=s.getContext("2d",{willReadFrequently:true});
 const r=Math.max(cols/img.naturalWidth,rows/img.naturalHeight);const sh=W<500?0:.12;sx.drawImage(img,(cols-img.naturalWidth*r)/2-cols*sh,(rows-img.naturalHeight*r)/2+rows*sh*.6,img.naturalWidth*r,img.naturalHeight*r);
 const d=sx.getImageData(0,0,cols,rows).data,L=new Float32Array(cols*rows);let mn=1,mx=0;
 for(let i=0;i<L.length;i++){const l=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;L[i]=l;if(l<mn)mn=l;if(l>mx)mx=l}
 const srt=Array.from(L).sort((p,q)=>p-q),lo=srt[(srt.length*.05)|0]+.02,hi=srt[(srt.length*.995)|0];
 pcells=[];for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const l=Math.min(1,Math.max(0,(L[y*cols+x]-lo)/(hi-lo||1)));let v=Math.pow(l,.78);
  const e=x>0&&y>0?Math.abs(L[y*cols+x]-L[y*cols+x-1])+Math.abs(L[y*cols+x]-L[(y-1)*cols+x]):0;v=Math.min(1,v+e*.9);
  const fy=y/rows,fx=x/cols;v*=fy>.86?Math.max(0,(1-fy)/.14):1;v*=fx>.88?Math.max(0,(1-fx)/.12):1;
  if(v>.1)pcells.push({x:x*pcs+pcs/2,y:y*pcs+pcs/2,v,c:RAMP[Math.min(RAMP.length-1,(v*RAMP.length)|0)],ox:0,oy:0})}}
/* portrait canvas retired: the panel now shows Anuj's own artwork image */
function drawPortrait(t){if(!pcells)return;if(fit(por))buildPortrait();const W=por._w,H=por._h;px.clearRect(0,0,W,H);px.font=`${pcs*1.15}px "Space Mono","IBM Plex Mono",monospace`;px.textAlign="center";px.textBaseline="middle";px.fillStyle="#fff";
 const r=por.getBoundingClientRect(),mx=M.x-r.left,my=M.y-r.top,R=70,R2=R*R,band=(t*.06)%(H+120)-60;
 for(const c of pcells){let ch=c.c,a=.12+c.v*.95;const dx=c.x-mx,dy=c.y-my,d2=dx*dx+dy*dy;let tx=0,ty=0;
  if(!RM){if(d2<R2){const dd=Math.sqrt(d2)||1,f=1-dd/R;tx=dx/dd*f*pcs*1.8;ty=dy/dd*f*pcs*1.8;if(Math.random()<.35)ch=rch()}
   if(Math.random()<.004)ch=rch();if(Math.abs(c.y-band)<10)a=Math.min(1,a+.35)}
  c.ox+=(tx-c.ox)*.2;c.oy+=(ty-c.oy)*.2;px.globalAlpha=Math.min(1,a);px.fillText(ch,c.x+c.ox,c.y+c.oy)}px.globalAlpha=1}

/* big dot-matrix ANUJ */
const nm=q(".ct-nm"),nx=nm.getContext("2d");let ncells=null;
function buildName(){fit(nm);const W=nm._w,H=nm._h,m=document.createElement("canvas");m.width=W;m.height=H;const g=m.getContext("2d");g.fillStyle="#fff";const fs=Math.min(H*.95,W*.3);g.font=`${fs}px "Archivo Black","Arial Black",sans-serif`;g.textAlign="right";g.textBaseline="middle";g.fillText("ANUJ",W-2,H*.54);
 const d=g.getImageData(0,0,W,H).data,cs=Math.max(3,Math.round(fs/22));ncells=[];for(let y=0;y<H;y+=cs)for(let x=0;x<W;x+=cs)if(d[((y+cs/2|0)*W+(x+cs/2|0))*4+3]>120)ncells.push({x,y,cs,f:Math.random()})}
function drawName(t){if(fit(nm)||!ncells)buildName();const W=nm._w,H=nm._h;nx.clearRect(0,0,W,H);nx.fillStyle="#fff";
 for(const c of ncells){let a=.92;if(!RM){if(c.f<.08)a=.35+.5*Math.abs(Math.sin(t*.003+c.f*80));if(Math.random()<.003)a=.15}nx.globalAlpha=a;nx.fillRect(c.x+.5,c.y+.5,c.cs-1.2,c.cs-1.2)}nx.globalAlpha=1}
document.fonts&&document.fonts.load('40px "Archivo Black"').then(()=>{ncells=null},()=>{});

/* waveform beside SEND MESSAGE */
const wv=q(".ct-wave"),wx=wv.getContext("2d");let boost=0;send.addEventListener("pointerenter",()=>boost=1);send.addEventListener("focus",()=>boost=1);
function drawWave(t){fit(wv);const W=wv._w,H=wv._h,n=Math.floor(W/4);wx.clearRect(0,0,W,H);wx.fillStyle="#fff";boost*=.97;const busy=f.classList.contains("busy");
 for(let i=0;i<n;i++){const u=i/n,env=Math.exp(-Math.pow((u-.5)*3.4,2)),a=RM?.6:(.35+.65*Math.abs(Math.sin(t*.006+i*.7)*Math.sin(t*.0023+i*.31)));const h=Math.max(1,env*(H*.9)*a*(1+boost*.6+(busy?.5:0)));wx.globalAlpha=.4+env*.6;wx.fillRect(i*4,(H-h)/2,2,h)}
 wx.globalAlpha=.35;wx.fillRect(0,H/2-.5,W,1);wx.globalAlpha=1}

/* grain + halftone noise layer for the whole contact area */
const gr=q(".ct-grain"),gx=gr.getContext("2d");let gimg=null;
let gbuf=[],gk=0;
function drawGrain(){const r=gr.getBoundingClientRect(),w=Math.max(1,(r.width/2)|0),h=Math.max(1,(r.height/2)|0);
 if(gr.width!==w||gr.height!==h||!gbuf.length){gr.width=w;gr.height=h;gbuf=[];for(let n=0;n<5;n++){const im=gx.createImageData(w,h),p=im.data;for(let i=0;i<p.length;i+=4){if(Math.random()<.06){p[i]=p[i+1]=p[i+2]=255;p[i+3]=Math.random()*70}}gbuf.push(im)}}
 gx.putImageData(gbuf[gk=(gk+1+(Math.random()*3|0))%gbuf.length],0,0)}

/* subtle character flicker on bracketed labels */
const fl=qa("[data-fl]").map(el=>({el,o:el.textContent}));
function flick(){if(RM)return;const k=fl[Math.random()*fl.length|0],o=k.o;k.el.textContent=[...o].map(c=>/[A-Z]/.test(c)&&Math.random()<.3?rch():c).join("");setTimeout(()=>k.el.textContent=o,140)}

/* ---------- loop: only while #cts is on screen ---------- */
let on=false,raf=0,lg=0,lp=0,lf=0;
function frame(t){raf=0;if(!on)return;drawWave(t);if(t-lg>90){lg=t;drawGrain()}if(t-lf>1800){lf=t;flick()}if(!RM)raf=requestAnimationFrame(frame)}
const io=new IntersectionObserver(es=>es.forEach(en=>{on=en.isIntersecting;if(on){if(!root.classList.contains("in"))setTimeout(()=>root.classList.add("done"),1400);root.classList.add("in");if(!raf)raf=requestAnimationFrame(frame)}}),{threshold:.08});io.observe(root);
addEventListener("resize",()=>{ncells=null;if(pcells){por._w=0;buildPortrait()}if(RM&&on)requestAnimationFrame(frame)});
if(RM)root.classList.add("in","done");
/* reduced motion: draw once when shown (frame does not reschedule) */
})();
