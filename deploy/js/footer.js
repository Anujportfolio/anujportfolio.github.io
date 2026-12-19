/* Builds one rich footer and puts it at the end of the home page, About and Works. */
(()=>{
const L=typeof LINKS!=="undefined"?LINKS:{},yr=new Date().getFullYear();
const soc=[["LinkedIn",L.linkedin],["Instagram",L.instagram],["YouTube",L.youtube]].filter(x=>x[1]).map(([n,h])=>`<a href="${h}" target="_blank" rel="noopener">${n} ↗</a>`).join("");
const html=top=>`<footer class="xft" aria-label="Footer"><div><div class="xfb">Let’s make<br>something <em>unforgettable</em></div><p class="xfs">Films, frames and visual systems — built with intent. Based in India, working worldwide.</p><a class="xfa" href="mailto:anuj.kataria.insan@gmail.com"><i></i>Available for projects</a></div>
<div><h4>NAVIGATE</h4><a href="#all-works">Works</a><a href="#about">About</a><a href="#cts">Contact</a><a href="#hero" ${top}>Home</a></div>
<div><h4>CONTACT</h4><a href="mailto:anuj.kataria.insan@gmail.com" style="text-transform:none">anuj.kataria.insan@gmail.com</a><a href="tel:+919217721004">+91 92177 21004</a></div>
<div><h4>ELSEWHERE</h4>${soc||'<a href="mailto:anuj.kataria.insan@gmail.com">Email ↗</a>'}</div>
<div class="xfl"><span>© ${yr} WORK WITH ANUJ — ALL RIGHTS RESERVED</span><span>WORKWITHANUJ.COM</span><a href="#hero" data-top>BACK TO TOP ↑</a></div></footer>`;
const fin=document.getElementById("fin");if(fin&&!fin.querySelector(".xft"))fin.insertAdjacentHTML("beforeend",html(""));
const ax=document.querySelector("#ap .ax-wrap");if(ax)ax.insertAdjacentHTML("beforeend",html('data-top'));
function wk(){const w=document.getElementById("wk");if(w&&!w.querySelector(".xft")){w.insertAdjacentHTML("beforeend",html('data-top'))}}
wk();new MutationObserver(wk).observe(document.body,{childList:true});
/* back-to-top inside overlays scrolls the overlay, not the page */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[data-top]");if(!a)return;const sc=a.closest("#ap,#wk");if(sc){e.preventDefault();e.stopPropagation();sc.scrollTo({top:0,behavior:"smooth"})}},true);
})();
