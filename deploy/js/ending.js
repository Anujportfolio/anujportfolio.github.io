/* Footer ending: large ANUJ built from characters on the existing #fc canvas.
   SMOOTH PASS: glyph atlas + drawImage (was ~2000 fillText calls per frame at ~22fps), runs on every display frame with
   time-based easing; only the character flicker stays stepped. Pointer position now really reaches the footer
   (main.js `M` is a global lexical binding, it is NOT window.M, so the old `window.M` lookup never saw the mouse). */
(()=>{
const cv=document.querySelector("#fc");if(!cv)return;const x=cv.getContext("2d"),RM=matchMedia("(prefers-reduced-motion:reduce)").matches,TOUCH=matchMedia("(hover:none)").matches;
const SET="ANUJ0123456789#%*+=:/<>_",NS=SET.length,CS=TOUCH?9:11,ri=()=>Math.random()*NS|0;
let W=0,H=0,DPR=1,cells=[],last=0,gl=null,nextG=0,atlas=null,gw=1,gh=1,aw=1,ah=1,fk=999;
const PM=()=>typeof M!=="undefined"?M:{x:-1e4,y:-1e4};
function mkAtlas(){const fs=CS*1.05,w=Math.ceil(fs*.95)+2,h=Math.ceil(fs*1.5)+2;gw=w;gh=h;aw=Math.ceil(w*DPR);ah=Math.ceil(h*DPR);
 const a=document.createElement("canvas");a.width=aw*NS;a.height=ah;const q=a.getContext("2d");q.scale(aw/w,ah/h);
 q.font=`${fs}px "IBM Plex Mono",monospace`;q.textAlign="center";q.textBaseline="middle";q.fillStyle="#fff";
 for(let i=0;i<NS;i++)q.fillText(SET[i],i*w+w/2,h/2);atlas=a}
function build(){const r=cv.getBoundingClientRect();W=Math.max(1,r.width|0);H=Math.max(1,r.height|0);DPR=Math.min(devicePixelRatio||1,1.5);
 cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);x.setTransform(DPR,0,0,DPR,0,0);atlas=null;cells=[];
 const m=document.createElement("canvas");m.width=W;m.height=H;const q=m.getContext("2d"),fs=Math.min(W*.34,H*.78);q.fillStyle="#fff";q.font=`${fs}px "Boom Sans UW","Archivo Black","Arial Black",sans-serif`;q.textAlign="center";q.textBaseline="middle";q.fillText("ANUJ",W/2,H*.5);
 const d=q.getImageData(0,0,W,H).data;
 for(let y=CS/2;y<H;y+=CS)for(let xx=CS/2;xx<W;xx+=CS)if(d[((y|0)*W+(xx|0))*4+3]>110)cells.push({x:xx,y,c:ri(),r:Math.random()*.55+(xx/W)*.45,ox:0,oy:0,f:Math.random(),sx:(Math.random()-.5)*W*.45,sy:(Math.random()-.5)*H*.8,fa:.86,fc:0});
 /* loose characters that never join the letters: a quiet pixel haze around them */
 for(let i=0;i<(TOUCH?40:90);i++)cells.push({x:Math.random()*W,y:Math.random()*H,c:ri(),r:2,ox:0,oy:0,f:Math.random(),h:1,fa:1,fc:0})}
let rt=0;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{const r=cv.getBoundingClientRect();if((r.width|0)!==W||(r.height|0)!==H)build()},150)});
document.fonts.load('20px "Boom Sans UW","Archivo Black"').then(build,build);document.fonts.load('12px "IBM Plex Mono"').then(()=>{atlas=null},()=>{});build();
const dg=(i,px,py)=>x.drawImage(atlas,i*aw,0,aw,ah,px-gw/2,py-gh/2,gw,gh);
window.END={draw(t,prog){const dt=Math.min(64,Math.max(0,t-last));last=t;const r=(typeof rect==="function"?rect(cv):cv.getBoundingClientRect());if(r.bottom<0||r.top>innerHeight)return;
 if(!atlas)mkAtlas();
 fk+=dt;const fl=fk>=45;if(fl)fk=0;
 const m=PM(),mx=m.x-r.left,my=m.y-r.top,R=120,R2=R*R,ex=1-Math.exp(-dt/200);
 if(!gl&&!RM&&prog>.95&&t>nextG){gl={y:(Math.random()*H/CS|0)*CS,h:CS*(1+(Math.random()*3|0)),dx:(Math.random()-.5)*CS*8,end:t+170};nextG=t+2400+Math.random()*3200}
 if(gl&&t>gl.end)gl=null;
 x.clearRect(0,0,W,H);
 for(const c of cells){
  if(c.h){if(fl&&!RM&&Math.random()<.02)c.c=ri();x.globalAlpha=.14+.1*Math.sin(t*.002+c.f*9);dg(c.c,c.x,c.y);continue}
  const on=c.r<=prog,k=prog-c.r;
  /* digital state (character + base brightness) is re-rolled at ~22Hz only; motion below runs every frame */
  if(fl){
   if(!on){c.fa=prog<.02?0:.08;if(Math.random()<.08)c.c=ri();c.fc=c.c}
   else if(k<.12&&!RM){c.fa=.35+Math.random()*.5;c.fc=ri()}
   else{c.fa=.86+(Math.random()<.01?.14:0);if(!RM&&Math.random()<.006)c.c=ri();c.fc=c.c}}
  if(c.fa<=0)continue;
  let a=c.fa;if(on&&k>=.12&&c.f<.15)a-=.3*Math.abs(Math.sin(t*.0014+c.f*20));
  const dx=c.x-mx,dy=c.y-my,d2=dx*dx+dy*dy;let tx=0,ty=0,ch=c.fc;
  if(d2<R2){const dd=Math.sqrt(d2)||1,f=1-dd/R;tx=dx/dd*f*CS*2.4;ty=dy/dd*f*CS*2.4;if(fl&&Math.random()<.25)c.c=ri();ch=c.c}
  c.ox+=(tx-c.ox)*ex;c.oy+=(ty-c.oy)*ex;
  const e=on?Math.min(1,k/.3):0,ez=1-Math.pow(1-e,3),sc=1-ez;let px=c.x+c.ox+c.sx*sc;const py=c.y+c.sy*sc+c.oy;if(gl&&c.y>=gl.y&&c.y<gl.y+gl.h)px+=gl.dx;
  x.globalAlpha=a<0?0:a>1?1:a;dg(ch,px,py)}
 x.globalAlpha=1}};
})();
