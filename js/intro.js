/* Home-screen additions: nav active state + text reveal. Does not touch main.js logic. */
(()=>{
const $=s=>document.querySelector(s),RM=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* --- WORKS / ABOUT active (selected) state --- */
const navs=[...document.querySelectorAll("#hd nav a")],aw=$("#aw"),ap=$("#ap");
const sync=()=>{const k=ap&&ap.classList.contains("on")?"#about":aw&&aw.classList.contains("on")?"#all-works":null;
navs.forEach(a=>k&&a.getAttribute("href")===k?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
if(!k&&navs.includes(document.activeElement))document.activeElement.blur()};
navs.forEach(a=>a.addEventListener("click",()=>{navs.forEach(n=>n.removeAttribute("aria-current"));a.setAttribute("aria-current","page")}));
[aw,ap].forEach(e=>e&&new MutationObserver(sync).observe(e,{attributes:true,attributeFilter:["class"]}));
addEventListener("hashchange",()=>setTimeout(sync,0));sync();

/* --- Intro text reveal (skipped for reduced motion) --- */
if(RM)return;
const sel=["#hd nav a:nth-child(1)","#hd nav a:nth-child(2)","#hl","#he","#hd .r","#hero .bl","#hero .br"];
const items=sel.map($).filter(Boolean).map(el=>{
  const html=el.innerHTML,chars=[];
  (function walk(n){[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;
        if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}
        const w=document.createElement("span");w.className="rv-w";
        [...t].forEach(ch=>{const s=document.createElement("span");s.className="rv-c";s.textContent=ch;s.style.opacity="0";w.appendChild(s);chars.push(s)});
        f.appendChild(w)});
      c.replaceWith(f)}
    else if(c.nodeType===1&&c.tagName!=="BR")walk(c)})})(el);
  return{el,html,chars}});
let played=false;
const play=()=>{if(played)return;played=true;
  items.forEach((it,k)=>{let last;
    it.chars.forEach((s,i)=>{
      last=s.animate([{opacity:0,transform:"translateY(.5em)"},{opacity:.4,transform:"translateY(.18em)",offset:.5},{opacity:1,transform:"none"}],
        {duration:460,delay:k*110+i*15,easing:"cubic-bezier(.2,.7,.2,1)",fill:"both"});
      s.style.opacity=""});
    if(last)last.finished.then(()=>{it.el.innerHTML=it.html}).catch(()=>{it.el.innerHTML=it.html})})};
if(!document.body.classList.contains("ld"))play();
else new MutationObserver((_,o)=>{if(!document.body.classList.contains("ld")){o.disconnect();play()}}).observe(document.body,{attributes:true,attributeFilter:["class"]});
})();
