
/* ===== EDITABLE DATA ===== */
const LINKS={email:"mailto:anuj.kataria.insan@gmail.com",linkedin:"",instagram:"",youtube:"",location:""}; // full URLs (mailto: for email). Empty = placeholder, nothing invented.
// Four featured projects. Add mp4/webm/poster paths when you have real media.
const CATS=[["MUSIC VIDEOS",2],["PRODUCTION",7],["COMMERCIALS",6],["VISUAL WORKS",4]],CATOF=i=>{let k=i;for(const[c,n]of CATS){if(k<n)return c;k-=n}return"PRODUCTION"}; // PROVISIONAL: slots are assigned 2/7/6/4 in order until real projects exist. Change `cat` per project when you add real work (keep the counts you want).
const WORKS=Array.from({length:19},(_,i)=>({id:i+1,n:i,feat:i<4,cat:CATOF(i),t:"Project "+String(i+1).padStart(2,"0"),client:"[CLIENT TO BE ADDED]",type:CATOF(i),date:"[YEAR]",role:"[ROLE TO BE ADDED]",desc:"[DESCRIPTION TO BE ADDED]",gallery:[],mp4:"",webm:"",poster:""})); // ONE list powers home, Works page, filters and detail. Set feat:true on the ones to feature on the homepage (first 4 used).
const HYBRID_IMAGES=[{"src":"assets/images/works/bride-in-motion.webp","w":1260,"h":1498,"t":"BRIDE IN MOTION"},{"src":"assets/images/works/dreamland-bold-type.webp","w":1072,"h":1600,"t":"DREAMLAND BOLD TYPE"},{"src":"assets/images/works/cheers-at-the-long-table.webp","w":1260,"h":1568,"t":"CHEERS AT THE LONG TABLE"},{"src":"assets/images/works/every-frame-tells-a-story.webp","w":1151,"h":1600,"t":"EVERY FRAME TELLS A STORY"},{"src":"assets/images/works/coastal-watermelon-coco-water.webp","w":1059,"h":1600,"t":"COASTAL WATERMELON COCO WATER"},{"src":"assets/images/works/crispy-chicken-sauce-drizzle.webp","w":928,"h":1152,"t":"CRISPY CHICKEN SAUCE DRIZZLE"},{"src":"assets/images/works/graffiti-fashion-script.webp","w":1260,"h":1578,"t":"GRAFFITI FASHION SCRIPT"},{"src":"assets/images/works/emerald-drop-earrings.webp","w":1260,"h":1487,"t":"EMERALD DROP EARRINGS"},{"src":"assets/images/works/let-there-be-noor-jewellery.webp","w":1260,"h":1574,"t":"LET THERE BE NOOR JEWELLERY"},{"src":"assets/images/works/fireworks-first-embrace.webp","w":1062,"h":1600,"t":"FIREWORKS FIRST EMBRACE"},{"src":"assets/images/works/gateway-of-india-golden-hour.webp","w":1260,"h":1577,"t":"GATEWAY OF INDIA GOLDEN HOUR"},{"src":"assets/images/works/sunny-side-liquid-type.webp","w":1260,"h":1565,"t":"SUNNY SIDE LIQUID TYPE"},{"src":"assets/images/works/lord-krishna-eternal-guide.webp","w":1054,"h":1492,"t":"LORD KRISHNA ETERNAL GUIDE"},{"src":"assets/images/works/golden-hour-expecting.webp","w":1260,"h":1569,"t":"GOLDEN HOUR EXPECTING"},{"src":"assets/images/works/make-an-entrance-red-lipstick.webp","w":1030,"h":1600,"t":"MAKE AN ENTRANCE RED LIPSTICK"},{"src":"assets/images/works/holi-riot-of-colours.webp","w":1260,"h":1535,"t":"HOLI RIOT OF COLOURS"},{"src":"assets/images/works/instagram-frame-fashion.webp","w":905,"h":903,"t":"INSTAGRAM FRAME FASHION"},{"src":"assets/images/works/pink-attitude-pop-cover.webp","w":1073,"h":1600,"t":"PINK ATTITUDE POP COVER"},{"src":"assets/images/works/monochrome-red-pulse.webp","w":1142,"h":1600,"t":"MONOCHROME RED PULSE"},{"src":"assets/images/works/motherhood-in-bloom.webp","w":896,"h":1600,"t":"MOTHERHOOD IN BLOOM"},{"src":"assets/images/works/pink-streetwear-giant-type.webp","w":1072,"h":1600,"t":"PINK STREETWEAR GIANT TYPE"},{"src":"assets/images/works/motion-blur-moodboard.webp","w":902,"h":1600,"t":"MOTION BLUR MOODBOARD"},{"src":"assets/images/works/porsche-911-gt3-rs-pink-power.webp","w":1055,"h":1491,"t":"PORSCHE 911 GT3 RS PINK POWER"},{"src":"assets/images/works/wow-3d-green-blocks.webp","w":1260,"h":1558,"t":"WOW 3D GREEN BLOCKS"},{"src":"assets/images/works/mumbai-sea-link.webp","w":1236,"h":1600,"t":"MUMBAI SEA LINK"},{"src":"assets/images/works/oak-essentials-shadow-play.webp","w":1260,"h":1551,"t":"OAK ESSENTIALS SHADOW PLAY"},{"src":"assets/images/works/rebel-heart-street-cover.webp","w":934,"h":1600,"t":"REBEL HEART STREET COVER"},{"src":"assets/images/works/paper-by-kala-bottles.webp","w":1200,"h":1600,"t":"PAPER BY KALA BOTTLES"},{"src":"assets/images/works/red-line-street-energy.webp","w":1260,"h":1573,"t":"RED LINE STREET ENERGY"},{"src":"assets/images/works/pizza-break-in-case-of-emergency.webp","w":1124,"h":1600,"t":"PIZZA BREAK IN CASE OF EMERGENCY"},{"src":"assets/images/works/pizza-face-cool-shades.webp","w":1137,"h":1600,"t":"PIZZA FACE COOL SHADES"},{"src":"assets/images/works/sara-outline-letters.webp","w":902,"h":1600,"t":"SARA OUTLINE LETTERS"},{"src":"assets/images/works/radha-krishna-divine-decor.webp","w":1132,"h":1390,"t":"RADHA KRISHNA DIVINE DECOR"},{"src":"assets/images/works/red-cap-bold-portrait.webp","w":980,"h":1600,"t":"RED CAP BOLD PORTRAIT"},{"src":"assets/images/works/sip-slow-look-expensive.webp","w":1260,"h":1565,"t":"SIP SLOW LOOK EXPENSIVE"},{"src":"assets/images/works/graffiti-fashion-script.webp","w":1260,"h":1578,"t":"GRAFFITI FASHION SCRIPT"},{"src":"assets/images/works/rickshaw-street-style.webp","w":946,"h":1600,"t":"RICKSHAW STREET STYLE"},{"src":"assets/images/works/summer-glow-skincare.webp","w":916,"h":1600,"t":"SUMMER GLOW SKINCARE"},{"src":"assets/images/works/royal-love-stories.webp","w":1260,"h":1569,"t":"ROYAL LOVE STORIES"},{"src":"assets/images/works/sangeet-dance-night.webp","w":1141,"h":1600,"t":"SANGEET DANCE NIGHT"},{"src":"assets/images/works/sunny-side-liquid-type.webp","w":1260,"h":1565,"t":"SUNNY SIDE LIQUID TYPE"},{"src":"assets/images/works/sweet-scoop-newborn.webp","w":1600,"h":1600,"t":"SWEET SCOOP NEWBORN"},{"src":"assets/images/works/valoir-the-new-bold.webp","w":893,"h":1600,"t":"VALOIR THE NEW BOLD"},{"src":"assets/images/works/taj-heritage-facade.webp","w":923,"h":1600,"t":"TAJ HERITAGE FACADE"},{"src":"assets/images/works/the-grand-bridal-entry.webp","w":1260,"h":1566,"t":"THE GRAND BRIDAL ENTRY"},{"src":"assets/images/works/wow-3d-green-blocks.webp","w":1260,"h":1558,"t":"WOW 3D GREEN BLOCKS"},{"src":"assets/images/works/tiny-dreams-newborn-collage.webp","w":1600,"h":1600,"t":"TINY DREAMS NEWBORN COLLAGE"},{"src":"assets/images/works/pink-streetwear-giant-type.webp","w":1072,"h":1600,"t":"PINK STREETWEAR GIANT TYPE"}],IDENTITY_IMAGES=[]; // image paths (or {src,mp4,webm,w,h,t} objects) for the Hybrid field — see js/hybrid.js; empty = generated placeholders
const ENQUIRY_ENDPOINT="contact.php"; // your form API URL; no success message is shown without it
const TYPES=["Commercial","Music Video","Short Film","VFX & Post-Production","AI Creative Project","Photography","Other"],BUDGETS=["Under 1K","1K–5K","5K–15K","15K+","Not sure yet"];
const DIV4=[["CREATIVE DIRECTION",["Concept Development","Creative Consulting & Oversight","Talent Curation","Visual Direction","Creative Strategy"]],["PRODUCTION",["International Production Network","Cinematography & Filmmaking","Photography & Videography","Production Planning","End-to-End Production Management"]],["POST PRODUCTION",["Editorial & Offline","Colour & Online","VFX & Compositing","Motion Graphics & Animation","AI-Enhanced Post Work","Mastering & Delivery"]],["HYBRID APPROACH",["Full AI & Hybrid Production Models","Continuous AI Workflow Optimisation","AI Image & Video Generation","Web Development","Experimental Visual Arts"]]];
const ROLES=["Creative Director","VFX Compositor","Filmmaker","AI Creative Technologist","Prompt Engineer","Visual Storyteller"];
const ABOUT_MEDIA=""; // path to your portrait image or video (mp4/webm); empty = labelled placeholder
const INTRO="MY STUDIES\nI hold a B.Sc. in VFX & Animation from AAFT, where I developed a foundation in filmmaking, visual effects, animation, graphics, motion design, CGI, web development and pre-production.\n\nI have also explored Generative AI, Agentic AI, prompt engineering, creative writing, scriptwriting, storytelling, sound design, colour grading, digital marketing and event production through workshops, courses and continuous learning.\n\nMY EXPERIENCE\nI started freelancing during my 12th grade, working with local businesses, restaurants, brands and individual clients. My experience includes filmmaking, cinematography, photography, video editing, VFX, graphic design, motion graphics, branding and website development.\n\nI have worked on weddings, corporate events, birthdays, maternity and family shoots, short films, creative projects and promotional campaigns. I also work across social media content, advertising, AI-powered creative production and end-to-end project execution.\n\nABOUT ME\nI am a multidisciplinary creative who enjoys bringing ideas to life through visual storytelling, technology and design. I love exploring different creative fields, experimenting with new tools and finding fresh ways to communicate ideas.\n\nI believe creativity has no boundaries. My approach is driven by curiosity, imagination, continuous learning and the desire to create meaningful work.";
const DISC=[
["Creative Direction & Concept Development",{"Creative Direction":"Creative direction for brands and businesses, Visual direction for films and advertisements, Campaign concept development, Art direction, Visual storytelling, Creative research and development, Brand visual identity direction, Creative treatment development, Production concept development, Visual style and mood development","Pre-Production":"Concept development, Moodboard creation, Storyboarding, Shot division and shot planning, Script breakdown, Location and visual references, Production planning, Creative presentations, Visual research and references, Production coordination"}],
["Filmmaking & Video Production",{"Film Production":"Short films, Feature film projects, Documentary films, Web series, Music videos, Corporate films, Brand films, Commercial advertisements, Promotional films, Social media films, Event films, YouTube productions","Cinematography & DOP":"Director of Photography, Camera operation, Cinematic framing and composition, Camera movement, Lighting design, Lens selection, Exposure and camera settings, Shot planning, Visual continuity, Cinematic look development","Video Production":"Product videos, Brand commercials, Lifestyle videos, Promotional videos, Interviews and testimonials, Podcast video production, Corporate videos, Social media reels, YouTube videos, Event aftermovies, Behind-the-scenes videos, Real estate and hospitality videos"}],
["VFX — Visual Effects",{"VFX Compositing":"Advanced compositing, Green screen compositing, Chroma keying, Multi-layer compositing, CGI integration, Live-action and CGI integration, Photorealistic compositing, Beauty compositing","Rotoscoping & Paint":"Rotoscoping, Object isolation, Wire removal, Rig removal, Object removal, Clean plate creation, Paint and cleanup, Background cleanup, Frame restoration","Tracking & Matchmoving":"2D motion tracking, 3D camera tracking, Object tracking, Matchmoving, Screen replacement, Planar tracking, Camera solving","Digital Environments & CGI":"Environment replacement, Set extensions, Digital matte painting, 3D environment integration, CGI product integration, Digital background creation, Sky replacement, Virtual environment creation","Visual Effects":"Fire and smoke effects, Particle simulations, Energy effects, Magic and fantasy effects, Weather effects, Destruction effects, Cinematic effects, VFX title sequences, Logo reveals, AI-assisted VFX","VFX Finishing":"VFX shot integration, Shot matching, Color matching, Final compositing, VFX breakdowns, Shot preparation and delivery"}],
["Video Editing & Post-Production",{"Video Editing":"Commercial editing, Film editing, Short film editing, Wedding film editing, Music video editing, Documentary editing, YouTube editing, Podcast editing, Social media editing, Promotional video editing, Corporate video editing, Event highlight editing","Advanced Editing":"Cinematic storytelling, Multi-camera editing, Montage editing, Speed ramping, Smooth transitions, Beat synchronization, Visual storytelling through editing, Dynamic cuts, Narrative editing","Post-Production":"Video assembly, Shot selection, Footage organization, Color correction, Cinematic color grading, Shot matching, Skin tone correction, Subtitle integration, Audio synchronization, Final video finishing, Export and delivery optimization"}],
["Motion Graphics & Animation",{"Motion Graphics":"Logo animation, Brand identity animation, Logo reveals, Intro and outro animations, Kinetic typography, Animated titles, Lower thirds, Explainer animations, Infographics, Lyric videos, Product animations, Promotional animations, Social media animations, Event screen graphics, LED wall visuals, Countdown animations, UI animations","2D Animation":"2D character animation, Cartoon animation, Explainer videos, Story-based animations, Animated short films, Educational animations, Social media animations, Character movement and expressions","3D Animation":"3D product animation, 3D logo animation, 3D typography, 3D character animation, 3D environment animation, Product visualization, Architectural visualization, 3D commercial visuals, CGI animation, 3D scene creation"}],
["AI Creative Technology & Generative AI",{"AI Image Generation":"Photorealistic AI images, AI product photography, AI fashion campaigns, AI beauty campaigns, AI lifestyle photography, AI concept art, AI character creation, AI environment creation, AI background generation, AI image enhancement, AI image editing, AI image upscaling","AI Video Generation":"AI commercial videos, AI brand advertisements, AI cinematic videos, AI short films, AI storytelling, AI product videos, AI music videos, AI animation, AI scene generation, Image-to-video production, Video-to-video transformation, AI video enhancement","AI Characters & Digital Experiences":"AI character development, AI avatars, Virtual influencers, Digital personalities, Talking characters, AI spokesperson concepts, Character consistency workflows","AI Audio & Music":"AI voice generation, AI voiceovers, AI dubbing, AI music generation, Background music generation, AI sound effects, AI audio enhancement","Prompt Engineering":"Advanced prompt engineering, Text-to-image prompting, Text-to-video prompting, Image-to-video prompting, Cinematic prompt development, Product photography prompts, Character consistency prompting, Lighting and camera prompt development, Style and composition control, Multimodal AI workflows, Prompt optimization","AI Production & Automation":"AI content production workflows, AI-assisted editing workflows, AI creative pipelines, AI video production automation, AI image production automation, Content generation workflows, AI tools integration, AI workflow optimization"}],
["Photography & Photo Post-Production",{"Photography":"Product photography, Commercial photography, E-commerce photography, Jewellery photography, Food photography, Fashion photography, Portrait photography, Corporate photography, Wedding photography, Pre-wedding photography, Maternity photography, Newborn photography, Baby milestone photography, Family photography, Event photography, Podcast photography, Music video stills, Model portfolios, Headshots, Real estate photography, Interior photography, Lifestyle photography, Creative and fine-art photography","Photo Editing":"Professional photo retouching, Skin retouching, Beauty retouching, Color correction, Color grading, Background removal, Background replacement, Photo compositing, Image manipulation, Image restoration, Old photo restoration, Wedding album design, High-resolution image enhancement"}],
["Brand Content Creation & Advertising",{"Brand Content Production":"Brand promotional content, Social media brand content, Product promotional videos, Brand storytelling videos, Product demonstration videos, Lifestyle brand content, Brand awareness campaigns, Brand launch content, Promotional reels, Digital advertising content, Commercial video production, UGC-style brand content","Advertising & Campaigns":"Advertising concepts, Commercial campaign development, Product advertising, Digital ad creatives, Video ad production, Social media campaigns, Promotional campaigns, Seasonal campaigns, Brand launch campaigns, Creative campaign execution","Content Creation":"Instagram content, YouTube content, Facebook content, Short-form video content, Long-form video content, Reels and Shorts, Promotional content, Educational content, Informational content, Creative brand content, Content series development","Complete Brand Content Packages":"Content concept development, Scriptwriting, Creative direction, Visual planning, Photography and videography, Video editing, Motion graphics, VFX integration, AI-generated creative assets, Final content delivery"}],
["Scriptwriting, Content Writing & Storytelling",{"Scriptwriting":"Short film scripts, Feature film scripts, Advertisement scripts, Commercial scripts, Brand film scripts, YouTube video scripts, Instagram reel scripts, Promotional video scripts, Documentary scripts, Explainer video scripts, Corporate film scripts, Podcast scripts, Music video concepts, Animation scripts, Educational video scripts","Creative Writing":"Story development, Storytelling, Character development, Plot development, Dialogue writing, Scene writing, Narrative development, Creative concepts, Story structure, Story treatments, Screenplay development, Visual storytelling","Brand & Marketing Copywriting":"Brand taglines, Advertising copy, Marketing copy, Website content, Brand descriptions, Brand stories, Product descriptions, Promotional text, Social media captions, Campaign messaging, Headlines and hooks, Call-to-action writing, Brand voice development","Social Media Content Writing":"Instagram captions, Reel hooks, Reel scripts, Carousel content, YouTube titles and descriptions, Video descriptions, Social media post copy, Content calendars, Educational content writing, Promotional content writing","Pre-Production Writing":"Storyboards, Shot lists, Scene breakdowns, Creative treatments, Director's notes, Visual references, Production briefs, Presentation and pitch deck content"}],
["Graphic Design & Branding",{"Brand Identity":"Logo design, Brand identity development, Brand guidelines, Color palette development, Typography systems, Visual identity systems, Brand collateral","Digital Design":"Social media posts, Instagram carousels, Stories and highlights, YouTube thumbnails, Channel art, Digital advertisements, Website graphics, Podcast covers, Album artwork","Print Design":"Posters, Flyers, Brochures, Catalogues, Business cards, Letterheads, Invitations, Banners, Standee designs, Hoardings","Packaging & Promotional Design":"Product packaging, Product labels, Packaging layouts, Marketing materials, Promotional merchandise, Event branding, Presentation design, Pitch decks, Infographics"}],
["Sound Design & Audio Post-Production",{"Audio Services":"Sound design for films, Sound design for advertisements, Cinematic sound effects, Foley sound effects, Audio editing, Audio cleanup, Noise reduction, Background score integration, Music synchronization, Voiceover integration, Sound mixing, Audio enhancement, AI-generated sound effects, AI-assisted music production"}],
["Color Grading & Visual Finishing",{"Color & Finishing":"Cinematic color grading, Commercial color grading, Film look development, Creative color styling, Skin tone correction, Shot matching, Scene matching, Color consistency, Mood-based grading, Final visual finishing, Professional delivery preparation"}],
["Web Design & Development",{"Website Design":"Creative portfolio websites, Business websites, Corporate websites, Photography websites, Filmmaker websites, Studio websites, Agency websites, Landing pages, E-commerce website design, Interactive website design, Animation-based website design","Web Development":"Front-end development, Responsive website development, HTML and CSS, JavaScript, Website animations, Interactive experiences, Website integration, Website redesign, Website maintenance, Website optimization, Basic SEO implementation","Digital Experiences":"Animated scrolling websites, Interactive portfolios, Creative landing pages, Brand experience websites, Digital presentation experiences"}],
["Event Production & Management",{"Event Categories":"Weddings, Engagements, Birthdays, Anniversaries, Baby showers, Corporate events, Conferences, Seminars, Product launches, Brand activations, Concerts, Music shows, College festivals, Exhibitions, Pop-up events, Cultural events","Event Planning & Production":"Event concept development, Theme development, Budget planning, Venue coordination, Vendor management, Stage and set planning, Lighting and sound coordination, LED wall visuals, Event branding, Guest coordination, Photography and videography, Live streaming, Event aftermovies, Event promotional content"}],
["Art, Illustration & Visual Development",{"Art & Visual Development":"Concept art, Digital illustration, Character design, Environment design, Visual development, Creative artwork, Digital painting, Artistic compositions, Visual reference development, Creative artwork for campaigns"}],
["Freelance, Remote & Creative Production Services",{"Project & Production Support":"Remote video editing, Freelance VFX compositing, AI creative production, Brand content production, Graphic design services, Motion graphics services, Scriptwriting projects, Creative consultation, Remote production support, Monthly content packages, Agency production support, Creator content support, End-to-end creative project execution"}],
["Software & Technical Expertise",{"Tools Directory":"See the interactive Tools & Software directory below"}],
["Portfolio Presentation & Case Studies",{"Portfolio System":"Showreel (45–90 seconds), Selected projects (8–12), Case studies (brief, role, approach, process, output), Before and after breakdowns, Writing samples, Brand work, Photography gallery, Tools and expertise, Project enquiries and collaboration"}]];


const TOOLS={"VFX & Compositing":["Nuke","After Effects","Mocha Pro","Silhouette"],"Editing & Color":["Premiere Pro","DaVinci Resolve"],"3D & Animation":["Blender","Cinema 4D"],"Design":["Photoshop","Illustrator","Figma"],"AI Production":["Higgsfield","Midjourney","Runway","Kling","ComfyUI"],"Web Development":["HTML","CSS","JavaScript","React"]};
/* ===== CORE ===== */
const $=s=>document.querySelector(s),RM=matchMedia("(prefers-reduced-motion:reduce)").matches,TOUCH=matchMedia("(hover:none)").matches;
const rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),SC="ARTEFKANUJ0123456789%#*+:<>/_",rc=()=>SC[Math.random()*SC.length|0];
let MV=0;addEventListener("mousemove",()=>{MV=performance.now()});addEventListener("touchmove",()=>{MV=performance.now()},{passive:true});const M={x:-1e4,y:-1e4};addEventListener("mousemove",e=>{M.x=e.clientX;M.y=e.clientY});addEventListener("touchmove",e=>{M.x=e.touches[0].clientX;M.y=e.touches[0].clientY},{passive:true});
const ph=(w,h,src)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");
const g=()=>{x.fillStyle="#111";x.fillRect(0,0,w,h);for(let i=0;i<5;i++){const r=x.createRadialGradient(rnd(0,w),rnd(0,h),0,rnd(0,w),rnd(0,h),rnd(w*.3,w));r.addColorStop(0,`hsl(0 0% ${rnd(30,80)}%)`);r.addColorStop(1,"#050505");x.globalAlpha=.8;x.fillStyle=r;x.fillRect(0,0,w,h)}x.globalAlpha=.12;for(let i=0;i<w*h/30;i++){x.fillStyle=Math.random()<.5?"#000":"#fff";x.fillRect(rnd(0,w),rnd(0,h),1,1)}x.globalAlpha=1};
g();if(src){const im=new Image();im.onload=()=>{const r=Math.max(w/im.width,h/im.height);x.drawImage(im,(w-im.width*r)/2,(h-im.height*r)/2,im.width*r,im.height*r)};im.src=src}return c};
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],dith=c=>{const x=c.getContext("2d"),w=c.width,h=c.height,d=x.getImageData(0,0,w,h),p=d.data;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4,l=(p[k]*.3+p[k+1]*.59+p[k+2]*.11)*1.2,v=l>(BY[(j%4)*4+i%4]+.5)*16?238:14;p[k]=p[k+1]=p[k+2]=v}x.putImageData(d,0,0)};
const phd=(w,h,src,dt=true)=>{const c=ph(w,h,null),done=()=>{if(dt)dith(c)};if(src){const im=new Image(),go=()=>{const x=c.getContext("2d"),r=Math.max(w/im.width,h/im.height);x.drawImage(im,(w-im.width*r)/2,(h-im.height*r)/2,im.width*r,im.height*r);done()};im.decoding="async";im.src=src;(im.decode?im.decode():new Promise((a,b)=>{im.onload=a;im.onerror=b})).then(go,done)}else done();return c};
// character-level glitch utilities
const chars=el=>{const t=el.textContent;el.textContent="";return[...t].map(ch=>{const s=document.createElement("span");s.textContent=ch;s.dataset.c=ch;el.appendChild(s);return s})};
const res=(sp,k)=>sp.forEach((s,i)=>{const c=s.dataset.c;s.textContent=c===" "?" ":i<k?c:rc()});
const burst=(sp,ms=200)=>{if(RM)return;const id=setInterval(()=>sp.forEach(s=>{if(s.dataset.c!==" ")s.textContent=Math.random()<.18?rc():s.dataset.c}),50);setTimeout(()=>{clearInterval(id);res(sp,1e9)},ms)};
let FRAME=0;const _rc=new WeakMap();/* one getBoundingClientRect per element per frame (shared by every effect) */
const rect=el=>{let c=_rc.get(el);if(!c||c.f!==FRAME){c={f:FRAME,r:el.getBoundingClientRect()};_rc.set(el,c)}return c.r};
const GL=[]; // ordinary headings stay stable; glitch is limited to background, hero, images, terminal keywords and contact heading
/* ===== ASCII FIELD (hero, final, global background) ===== */
function AF(cv,o){const x=cv.getContext("2d"),cs=o.cs||12,gi=o.gi||1,NC=SC.length,ri=()=>Math.random()*NC|0;
let W=1,H=1,DPR=1,cells=[],cls=[],last=0,fk=999,fl=true,atlas=null,gw=1,gh=1,aw=1,ah=1,smx=-1e4,smy=-1e4;const S={prog:1};
/* SMOOTH ENGINE: motion + fades run on every display frame with time-based easing (frame-rate independent);
   only the "digital" glyph flicker is stepped at ~20Hz so the look stays the same. Glyphs are pre-rendered once
   into an atlas and blitted with drawImage (far cheaper than thousands of fillText calls per frame). */
const dpr=()=>Math.min(devicePixelRatio||1,o.dpr||2);
function mk(){const fs=cs*1.05,w=Math.ceil(fs*.95)+2,h=Math.ceil(fs*1.5)+2;gw=w;gh=h;aw=Math.ceil(w*DPR);ah=Math.ceil(h*DPR);
const a=document.createElement("canvas");a.width=aw*NC;a.height=ah;const q=a.getContext("2d");q.scale(aw/w,ah/h);
q.font=`${fs}px "IBM Plex Mono",monospace`;q.textAlign="center";q.textBaseline="middle";q.fillStyle="#fff";
for(let i=0;i<NC;i++){const cx=i*w+w/2,cy=h/2;q.globalAlpha=1;q.fillText(SC[i],cx,cy);if(o.heavy){q.fillText(SC[i],cx,cy);q.globalAlpha=.5;q.fillText(SC[i],cx+.4,cy)}}
atlas=a}
const dg=(i,px,py)=>x.drawImage(atlas,i*aw,0,aw,ah,px-gw/2,py-gh/2,gw,gh);
const kf=k=>{const n=k.w*k.h;if(!k.g||k.g.length!==n)k.g=new Int8Array(n);for(let j=0;j<n;j++)k.g[j]=Math.random()<.75?ri():-1;k.sh=Math.random()<.1?(Math.random()-.5)*cs*2:0};
const nc=()=>{const L=(20+Math.random()*60)*50,k={x:rnd(0,W),y:rnd(0,H),w:2+(Math.random()*6|0),h:1+(Math.random()*3|0),life:L,tot:L,hot:Math.random()<.2,sh:0,g:null};kf(k);return k};
function build(){const r=cv.getBoundingClientRect();W=Math.max(1,r.width|0);H=Math.max(1,r.height|0);DPR=dpr();cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);x.setTransform(DPR,0,0,DPR,0,0);atlas=null;cells=[];
if(o.text){const m=document.createElement("canvas");m.width=W;m.height=H;const q=m.getContext("2d"),fs=Math.min(W*.3,H*.72)*(o.sc||1);q.fillStyle="#fff";q.font=`${fs}px "Boom Sans UW","Archivo Black","Arial Black",sans-serif`;q.textAlign="center";q.textBaseline="middle";q.fillText(o.text,W/2,H*.5);const d=q.getImageData(0,0,W,H).data;
for(let y=cs/2;y<H;y+=cs)for(let xx=cs/2;xx<W;xx+=cs)if(d[((y|0)*W+(xx|0))*4+3]>110)cells.push({x:xx,y,i:ri(),sp:0,ox:0,oy:0,r:(xx/W)*.6+Math.random()*.4})}
cls=Array.from({length:o.cl||0},nc);fk=999;if(RM){S.prog=1;last=0;draw(0)}}
function draw(t){const dt0=t-last;if(o.fps&&dt0<1000/o.fps-4)return;const dt=Math.min(64,Math.max(0,dt0)),r=rect(cv);if(r.bottom<0||r.top>innerHeight){last=t;return}last=t;
fk+=dt;fl=fk>=50;if(fl)fk=0;if(!atlas)mk();
const R=o.R||110,R2=R*R,wv=t*.0008,ex=1-Math.exp(-dt/130),mex=1-Math.exp(-dt/55),mx=M.x-r.left,my=M.y-r.top;
if(M.x<-5e3||smx<-5e3){smx=mx;smy=my}else{smx+=(mx-smx)*mex;smy+=(my-smy)*mex}
x.clearRect(0,0,W,H);
for(const c of cells){const a0=(S.prog*1.15-c.r)/.15;if(a0<=0)continue;
const dx=c.x-smx,dy=c.y-smy,d2=dx*dx+dy*dy;let tx=0,ty=0,inr=false;
if(d2<R2){inr=true;const dd=Math.sqrt(d2)||1,f=1-dd/R;tx=dx/dd*f*cs*2.2;ty=dy/dd*f*cs*2.2}
if(fl){if(inr&&Math.random()<.3)c.i=ri();if(!RM&&Math.random()<.03*gi)c.i=ri();c.sp=Math.random()<.012?.5:0}
c.ox+=(tx-c.ox)*ex;c.oy+=(ty-c.oy)*ex;
let al=.5+.35*Math.sin(c.x*.012+wv)+c.sp;if(a0<1)al*=a0;x.globalAlpha=al>1?1:al;dg(c.i,c.x+c.ox,c.y+c.oy)}
for(const k of cls){if(!RM){k.life-=dt;if(k.life<=0)Object.assign(k,nc());else if(fl)kf(k)}
const e=Math.min(1,k.life/350,(k.tot-k.life)/350);x.globalAlpha=Math.max(0,e)*(k.hot?.85:.26)*gi;
for(let j=0;j<k.h;j++)for(let i=0;i<k.w;i++){const g=k.g[j*k.w+i];if(g<0)continue;let px=k.x+i*cs*.8+k.sh,py=k.y+j*cs;const dx=px-smx,dy=py-smy,d2=dx*dx+dy*dy;if(d2<R2){const dd=Math.sqrt(d2)||1,f=1-dd/R;px+=dx/dd*f*cs*2;py+=dy/dd*f*cs*2}dg(g,px,py)}}
x.globalAlpha=1}
let rt=0;const rb=()=>{const r=cv.getBoundingClientRect();if((r.width|0)===W&&(r.height|0)===H&&dpr()===DPR)return;build()};
addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(rb,120)});
document.fonts.load('20px "Boom Sans UW","Archivo Black"').then(build,build);document.fonts.load('12px "IBM Plex Mono"').then(()=>{atlas=null},()=>{});build();return{S,draw}}
const bg=AF($("#bg"),{cs:16,cl:TOUCH?8:16,R:90,gi:.7,dpr:1.25,fps:30}),hero=AF($("#hc"),{text:"ANUJ",sc:innerWidth<600?.82:.6,cs:TOUCH?7:8,cl:TOUCH?8:22,R:110,gi:1,dpr:1.5,heavy:true}),fin=AF($("#fc"),{text:"ANUJ",cs:TOUCH?9:12,cl:10,R:130,gi:.8,dpr:1});
/* ===== HERO FLOATING IMAGES (cursor-driven, hero only) ===== */
const HERO_IMAGES=["assets/images/hero/t/h01.webp","assets/images/hero/t/h02.webp","assets/images/hero/t/h03.webp","assets/images/hero/t/h04.webp","assets/images/hero/t/h05.webp","assets/images/hero/t/h06.webp","assets/images/hero/t/h07.webp","assets/images/hero/t/h08.webp","assets/images/hero/t/h09.webp","assets/images/hero/t/h10.webp","assets/images/hero/t/h11.webp","assets/images/hero/t/h12.webp","assets/images/hero/t/h13.webp"]; // paths to your photographs; empty = generated monochrome placeholders
const heroEl=$("#hero"),ht=$("#ht"),HP=[],HPOOL=[],HMAX=TOUCH?5:9;let lx=null,ly=0,hi=0;
for(let i=0;i<8;i++){const sr=HERO_IMAGES.length?HERO_IMAGES[i%HERO_IMAGES.length]:null;HPOOL.push([phd(160,200,sr),phd(34,42,sr)])}
function hmove(cx,cy){if(RM)return;const r=heroEl.getBoundingClientRect(),x=cx-r.left,y=cy-r.top;if(lx===null){lx=x;ly=y;return}if(Math.hypot(x-lx,y-ly)<(TOUCH?110:150))return;lx=x;ly=y;
const p=HPOOL[hi++%HPOOL.length],src=p[Math.random()<.22?1:0],w=rnd(110,250)*(TOUCH?.7:1),h=w*1.25,e=document.createElement("div");e.className="hp";e.style.width=w+"px";e.style.height=h+"px";
const c=document.createElement("canvas");c.width=src.width;c.height=src.height;c.getContext("2d").drawImage(src,0,0);e.appendChild(c);ht.appendChild(e);
const o={e,x,y,w,h,m:["follow","repel","par"][Math.random()*3|0],d:rnd(.3,1.4),z:rnd(-220,120),rot:rnd(-12,12),ox:rnd(-120,120),oy:rnd(-90,90),bx:x,by:y,dx:x,dy:y,sx:x,sy:y};HP.push(o);
requestAnimationFrame(()=>e.classList.add("on"));if(Math.random()<.3)setTimeout(()=>{e.classList.add("g");setTimeout(()=>e.classList.remove("g"),300)},900);
setTimeout(()=>e.classList.remove("on"),rnd(2600,3800));setTimeout(()=>{e.remove();const k=HP.indexOf(o);if(k>-1)HP.splice(k,1)},4800);
while(HP.length>HMAX){const q=HP.shift();q.e.classList.remove("on");setTimeout(()=>q.e.remove(),900)}}
heroEl.addEventListener("mousemove",e=>hmove(e.clientX,e.clientY));heroEl.addEventListener("touchmove",e=>hmove(e.touches[0].clientX,e.touches[0].clientY),{passive:true});heroEl.addEventListener("mouseleave",()=>{lx=null;HP.forEach(o=>o.e.classList.remove("on"))});
/* ===== HEADER LINKS ===== */
$("#hl").innerHTML=`<a href="#contact">CONTACT</a>`;$("#he").innerHTML=`<a href="assets/resume/Anuj_Kataria_Resume.pdf" target="_blank" rel="noopener">RESUME</a>`;
document.querySelectorAll("#hd a").forEach(a=>a.addEventListener("click",()=>{if(/#(all-works|about)$/.test(a.href))pushed=true}));setTimeout(()=>document.body.classList.remove("ld"),RM?0:2600);
/* ===== FEATURED PROJECTS: pinned, scroll-driven stage ===== */
const wk=$("#work"),wl=$("#wl"),PV=[],/* Selected Works = the five projects named in SELECTED_FILES (js/projects-data.js), each resolved by file name to its own record; n/id = its real project number in the Works list. */
FEAT=window.SELECTED_FILES.map(f=>{const P=window.PROJECTS_DATA,n=P.findIndex(p=>p[0]===f),[,t,client,date,cat,vw,vh]=P[n];return{n,id:n+1,t,client,type:cat,date,role:"—",mp4:"assets/videos/works/"+f+".mp4",webm:"",poster:"assets/videos/works/"+f+".webp",ar:vw/vh}}),WN=FEAT.length;let wa=0,HVel=null,fs=0;$("#wtot").textContent="/ "+String(WN).padStart(2,"0");
const media=(w,big)=>{if(w.mp4||w.webm){const v=document.createElement("video");v.muted=v.loop=v.playsInline=true;v.setAttribute("muted","");v.preload="none";if(w.poster)v.poster=w.poster;v.innerHTML=(w.webm?`<source src="${w.webm}" type="video/webm">`:"")+(w.mp4?`<source src="${w.mp4}" type="video/mp4">`:"");if(big)v.autoplay=true,v.play().catch(()=>{});return v}return ph(480,270,w.poster)};
FEAT.forEach((w,i)=>{const a=document.createElement("article");a.className="wp";a.style.zIndex=i+1;
a.innerHTML=`<div class="wv"><div class="wi">${w.mp4||w.webm?"":'<span class="wph">REPLACEABLE DEMO ASSET</span>'}</div></div><h3 class="d"><span>${w.t}</span></h3><dl>${[["CLIENT",w.client],["CATEGORY",w.type],["YEAR",w.date],["ROLE",w.role]].map(([k,v])=>`<div><dt>${k}</dt><dd><span>${v}</span></dd></div>`).join("")}</dl>`;
const v=a.firstChild,wi=v.firstChild,m=media(w);if(m.tagName==="VIDEO")m.preload=i<2?"auto":"metadata";wi.appendChild(m);wl.appendChild(a);
PV.push({pv:v,wi,m,w,a,i,st:"",lv:"",h:a.querySelector("h3 span"),dd:[...a.querySelectorAll("dd span")],dts:[...a.querySelectorAll("dt")]})});
const wn_=$("#wn");wn_.dataset.v="01";
function roll(n,fw){const t="0"+(n+1),old=wn_.dataset.v;wn_.dataset.v=t;if(RM){wn_.textContent=t;return}wn_.innerHTML=`<i class="ro" style="--d:${fw?-1:1}">${old}</i><i class="rn" style="--d:${fw?1:-1}">${t}</i>`}
const wsOpen=()=>{pushed=true;lastSrc=null;location.hash="project-"+(FEAT[wa].n+1)};
$("#ws").onclick=e=>{if(!e.target.closest("button"))wsOpen()};$("#ws").onkeydown=e=>{if(e.key==="Enter")wsOpen()};
/* cursor-reactive ASCII media surface: a cell grid sampled from the live project media; cells near the pointer
   become ASCII (character = luminance, colour = source), are pushed away from / dragged with the pointer, and decay back. */
const lc=$("#lc"),lcx=lc.getContext("2d"),smp=document.createElement("canvas"),smx=smp.getContext("2d",{willReadFrequently:true}),LRAMP=" .:-=+*#%@";
let lX=-1e4,lY=-1e4,lvx=0,lvy=0,pgx=0,pgy=0,tr=null,tgw=0,tgh=0,tcs=0,tlast=0,talive=0,drawn=false,touchOn=false;
addEventListener("touchstart",e=>{touchOn=true;M.x=e.touches[0].clientX;M.y=e.touches[0].clientY},{passive:true});
addEventListener("touchend",()=>{touchOn=false},{passive:true});addEventListener("touchcancel",()=>{touchOn=false},{passive:true});
const LQ=new Int32Array(5*3600),LPAL=Array.from({length:512},(_,k)=>`rgb(${(((k>>6)&7)*32+16+255)>>1},${(((k>>3)&7)*32+16+255)>>1},${((k&7)*32+16+255)>>1})`);
const hsh=(x,y)=>(((x*73856093)^(y*19349663))>>>0)%997/997;
function lens(o,on,k){if(RM||!o)return;
const W=innerWidth,H=innerHeight,cs=TOUCH?14:12;if(lc.width!==W||lc.height!==H){lc.width=W;lc.height=H;tr=null}
const now=performance.now();if(now-tlast<30)return;const dt=Math.min(3,(now-tlast)/16.7);tlast=now;
const gw=Math.ceil(W/cs),gh=Math.ceil(H/cs);if(!tr||tgw!==gw||tgh!==gh||tcs!==cs){tgw=gw;tgh=gh;tcs=cs;tr=new Float32Array(gw*gh);smp.width=gw;smp.height=gh;talive=0}
const act=on&&k>.3&&now-MV<110; /* only while the pointer is actually moving */
if(act){if(lX<-9e3){lX=M.x;lY=M.y}lvx+=((M.x-lX)-lvx)*.35;lvy+=((M.y-lY)-lvy)*.35;lX+=(M.x-lX)*.3;lY+=(M.y-lY)*.3;pgx=lX/cs;pgy=lY/cs;
const R=(TOUCH?100:180)/cs,y0=Math.max(0,(pgy-R)|0),y1=Math.min(gh-1,(pgy+R+1)|0),x0=Math.max(0,(pgx-R)|0),x1=Math.min(gw-1,(pgx+R+1)|0);
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const d=Math.hypot(x-pgx,y-pgy)/R;if(d<1){const f=1-d;if(f>hsh(x,y)*.45){const i=y*gw+x;if(tr[i]<f+.15)tr[i]=Math.min(1,f+.15)}}}}
else{lvx*=.9;lvy*=.9;lX=-1e4}
let alive=0;if(talive||act){const dec=Math.pow(.93,dt);for(let i=0;i<tr.length;i++){const v=tr[i];if(v>0){const nv=v*dec;if(nv<.04)tr[i]=0;else{tr[i]=nv;alive++}}}}talive=alive;
if(!alive){if(drawn){lcx.clearRect(0,0,W,H);drawn=false}return}
const el=o.m,sw=el.videoWidth||el.width,sh=el.videoHeight||el.height;if(!sw||!sh)return;
const sc=Math.max(W/sw,H/sh);smx.drawImage(el,(W-sw*sc)/2/cs,(H-sh*sc)/2/cs,sw*sc/cs,sh*sc/cs);const d=smx.getImageData(0,0,gw,gh).data;
lcx.clearRect(0,0,W,H);drawn=true;lcx.font=`${cs}px "IBM Plex Mono",monospace`;lcx.textAlign="center";lcx.textBaseline="middle";
/* two passes (all dark cell backs, then all glyphs) with a 512-colour palette: no per-cell fillStyle strings / state flips */
let n=0;const lq=LQ;
for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const t=tr[y*gw+x];if(t<.04)continue;
const dx=x-pgx,dy=y-pgy,dd=Math.hypot(dx,dy)||1,pu=t*2.2;let sx=Math.round(x-dx/dd*pu-lvx/cs*t*1.5),sy2=Math.round(y-dy/dd*pu-lvy/cs*t*1.5);
sx=sx<0?0:sx>=gw?gw-1:sx;sy2=sy2<0?0:sy2>=gh?gh-1:sy2;const q=(sy2*gw+sx)*4,r=d[q],g=d[q+1],b=d[q+2],lum=Math.min(1,(.3*r+.59*g+.11*b)/255*1.8);
let ch=LRAMP[1+Math.min(8,(lum*9)|0)];if(Math.random()<.05*t)ch=SC[Math.random()*SC.length|0];
if(n+5>lq.length)break;lq[n++]=x;lq[n++]=y;lq[n++]=ch.charCodeAt(0);lq[n++]=((r>>5)<<6)|((g>>5)<<3)|(b>>5);lq[n++]=(t*100)|0}
lcx.fillStyle="#050505";for(let k=0;k<n;k+=5){const t=lq[k+4]/100;lcx.globalAlpha=t*1.2>.9?.9:t*1.2;lcx.fillRect(lq[k]*cs,lq[k+1]*cs,cs,cs)}
let pc=-1;for(let k=0;k<n;k+=5){const t=lq[k+4]/100,c=lq[k+3];if(c!==pc){lcx.fillStyle=LPAL[c];pc=c}lcx.globalAlpha=t*1.6>1?1:t*1.6;lcx.fillText(String.fromCharCode(lq[k+2]),lq[k]*cs+cs/2,lq[k+1]*cs+cs/2)}
lcx.globalAlpha=1}
document.addEventListener("mouseover",e=>{HVel=e.target.closest(".at")||null});
let FX=null,dmv=0,spike=0,vel=0,pmx=0,pmy=0,cur=null,cs_=null,pushed=false,lastSrc=null;
/* Project detail: one persistent #xp shell, reusing the stage's own media element (moved, never recreated);
   opens/closes with a compositor-friendly clip-path instead of animating layout, no SVG filter, details built up front. */
let sdir=1;
const restore=o=>{if(o.m.parentNode!==o.wi)o.wi.appendChild(o.m)};
function layer(o){const L=document.createElement("div");L.className="xl";L.dataset.i=o.i;const mm=document.createElement("div");mm.className="xm";mm.appendChild(o.m);L.appendChild(mm);
if(o.m.play)o.m.play().catch(()=>{});
const f2=(k,v)=>`<div><dt>${k}</dt><dd><span>${v}</span></dd></div>`,pad=n=>String(n).padStart(2,"0"),d=document.createElement("div");d.className="dt";
d.innerHTML=`<div class="xh"><button class="sx xx">EXIT</button><nav class="xb" aria-label="Breadcrumb"><button class="sx xw">WORKS</button><span>/</span><span class="xc" aria-current="page">${o.w.t}</span></nav><div class="xs"><button class="sx xpv" aria-label="Previous project">← PREV</button><span>${pad(o.i+1)} / ${pad(WN)}</span><button class="sx xnx" aria-label="Next project">NEXT →</button></div></div><h2 class="d"><span>${o.w.t}</span></h2><dl>${f2("CLIENT",o.w.client)}${f2("CATEGORY",o.w.type)}${f2("YEAR",o.w.date)}${f2("ROLE",o.w.role)}${f2("DETAILS","[PROJECT DETAILS TO BE ADDED]")}</dl>`;
d.querySelector(".xx").onclick=()=>closePage();d.querySelector(".xw").onclick=()=>{location.hash="all-works"};d.querySelector(".xpv").onclick=()=>goP(-1);d.querySelector(".xnx").onclick=()=>goP(1);L.appendChild(d);return L}
const clipOf=b=>`inset(${Math.max(0,b.top)}px ${Math.max(0,innerWidth-b.right)}px ${Math.max(0,innerHeight-b.bottom)}px ${Math.max(0,b.left)}px)`;
function openP(o,src){if(cur)return;cur=o;cs_=src||o.pv;const x=document.createElement("div");x.id="xp";if(!src)x.className="st";
if(src&&!RM)x.style.clipPath=clipOf(src.getBoundingClientRect());const L=layer(o);x.appendChild(L);document.body.appendChild(x);document.body.style.overflow="hidden";
if(src&&!RM)requestAnimationFrame(()=>requestAnimationFrame(()=>{x.style.clipPath="inset(0 0 0 0)"}));
L.querySelector(".xx").focus({preventScroll:true})}
function swapP(o){const x=$("#xp");if(!x||!cur||cur===o||x.dataset.cl)return;const old=cur,oldL=x.lastElementChild;cur=o;
if(cs_===old.pv){cs_=o.pv;const h=wk.offsetHeight-innerHeight,top=wk.getBoundingClientRect().top+scrollY;scrollTo({top:top+(o.i+.5)/WN*h,behavior:"instant"});sy=scrollY}
const ae=document.activeElement,L=layer(o);L.classList.add("enter");if(sdir<0)L.classList.add("up");oldL.classList.add("leave");x.appendChild(L);
(L.querySelector(ae&&ae.classList.contains("xnx")?".xnx":ae&&ae.classList.contains("xpv")?".xpv":".xx")).focus({preventScroll:true});
setTimeout(()=>{restore(old);oldL.remove();L.classList.remove("enter","up")},RM?0:820)}
function goP(d){if(!cur)return;const x=$("#xp");if(x&&x.dataset.cl)return;sdir=d;const j=(cur.i+d+WN)%WN;history.replaceState(null,"","#project-"+(j+1));route()}
function closeP(){const x=$("#xp");if(!x||!cur||x.dataset.cl)return;x.dataset.cl=1;const st=PV.some(p=>p.pv===cs_);x.classList.add("out");
if(!st&&!RM&&cs_&&cs_.isConnected)x.style.clipPath=clipOf(cs_.getBoundingClientRect());
setTimeout(()=>{x.querySelectorAll(".xl").forEach(l=>restore(PV[l.dataset.i]));x.remove();document.body.style.overflow=document.querySelector("#aw.on,#ap.on")?"hidden":"";cur=null},RM?0:(st?420:860))}
addEventListener("keydown",e=>{if(!cur)return;if(e.key==="ArrowRight")goP(1);else if(e.key==="ArrowLeft")goP(-1)});
const aw=$("#aw"),awl=$("#awl"),awf=$("#awf");
addEventListener("keydown",e=>{if(e.key==="Escape"){if(cur)pushed?history.back():closeP();else if(document.querySelector("#aw.on,#ap.on"))closePage()}});
const awb=f=>{return;awl.innerHTML="";WORKS.forEach((w,i)=>{if(f&&w.type!==f)return;const r=document.createElement("div");r.className="ai";r.tabIndex=0;r.setAttribute("role","button");r.innerHTML=`<div class="at"></div><b class="d">${w.t}</b><span>${String(i+1).padStart(2,"0")} / ${w.type} / ${w.date}</span>`;r.firstChild.appendChild(media(w));
const go=()=>{pushed=true;lastSrc=r.firstChild;location.hash="project-"+(i+1)};r.onclick=go;r.onkeydown=e=>{if(e.key==="Enter")go()};awl.appendChild(r)})};
const WT=[...new Set(WORKS.map(w=>w.type))];if(WT.length>1)awf.innerHTML=["ALL",...WT].map(t=>`<button class="bt" data-t="${t}">${t}</button>`).join("");
awf.onclick=e=>{const t=e.target.dataset.t;if(t!==undefined)awb(t==="ALL"?"":t)};awb("");
$("#awv").onclick=()=>awl.classList.toggle("grid");$("#awb").onclick=()=>{location.hash="all-works"};$("#awx").onclick=()=>closePage();$("#apx").onclick=()=>closePage();
const ap=$("#ap");
function closePage(){pushed?history.back():(history.replaceState(null,"",location.pathname+location.search),route())}
function route(){const h=location.hash.slice(1),m=h.match(/^project-(\d)$/);if(typeof WK!=="undefined"&&WK.handle(h))return;
if(m&&PV[m[1]-1]){const o=PV[m[1]-1];if(cur&&cur!==o){swapP(o)}else if(!cur)openP(o,lastSrc&&lastSrc.isConnected?lastSrc:null)}
else{if(cur)closeP();aw.classList.toggle("on",h==="all-works");ap.classList.toggle("on",h==="about");if(h==="about"&&!tstate){tstate=1;$("#ts").textContent="● TYPING";type()}}
document.body.style.overflow=(document.querySelector("#aw.on,#ap.on")||cur)?"hidden":""}
addEventListener("hashchange",route);setTimeout(()=>{if(/^#(about)$/.test(location.hash))route()},400);
/* ===== IDENTITY ===== */
(()=>{const rows=$("#rows"),exEl=$("#ex"),pd2=n=>String(n).padStart(2,"0");
/* four horizontal groups: name + (NN) on the left, services in the middle; every line sits in a mask so it can rise into place */
rows.innerHTML=DIV4.map(([t,a],i)=>`<div class="eg" style="--i:${i}"><div class="en"><span>${t}</span><span>(${pd2(i+1)})</span></div><ul class="es">${a.map((s,j)=>`<li style="--j:${j}"><span>${s}</span></li>`).join("")}</ul></div>`).join("");
/* headline: split into characters, then size it so the longer line spans the same share of the width as the reference */
const h=$("#exh");h.querySelectorAll(".exl").forEach(l=>{const t=l.textContent;l.textContent="";[...t].forEach((c,i)=>{const w=document.createElement("span");w.className="exc";const s=document.createElement("span");s.textContent=c===" "?"\u00a0":c;s.style.setProperty("--k",i);w.appendChild(s);l.appendChild(w)})});
function fit(){h.style.fontSize="100px";let mx=0;h.querySelectorAll(".exl").forEach(l=>{l.style.width="max-content";mx=Math.max(mx,l.getBoundingClientRect().width);l.style.width=""});const tw=(h.clientWidth-2*(innerWidth*.02))*.97;h.style.fontSize=Math.min(220,100*tw/mx).toFixed(2)+"px"}
document.fonts.ready.then(fit);addEventListener("resize",fit);fit();
const eio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){exEl.classList.add("in");eio.disconnect()}}),{threshold:.12});eio.observe(exEl);
if(RM)exEl.classList.add("in")})();
/* section glitch: sparse clusters of white characters that appear, jitter sideways, flicker and vanish at different spots; one canvas, 25fps, idle off-screen */
(()=>{const cv=$("#exg"),x=cv.getContext("2d"),ex=$("#ex"),CHS="RT34%*#+AF3R",kinds=["col","dots","blk","scat"];let W=0,H=0,cl=[],last=0,band=null,nb=0;
const ch=()=>CHS[Math.random()*CHS.length|0],tiny=()=>".:·'`,"[Math.random()*7|0];
function mk(){const cs=TOUCH?9:11,k=kinds[Math.random()*4|0],w=k==="col"?2:k==="scat"?7:3+(Math.random()*3|0),hh=k==="col"?3+(Math.random()*4|0):k==="scat"?3:2+(Math.random()*3|0);
 return{cs,k,w,h:hh,x:Math.round(Math.random()*W/cs)*cs,y:Math.round(Math.random()*H/cs)*cs,t:0,life:700+Math.random()*2300,cells:Array.from({length:w*hh},()=>{const r=Math.random();return k==="scat"?(r<.65?tiny():r<.8?ch():""):r<(k==="dots"?.8:.6)?ch():r<.85?tiny():""})}}
function rs(){const r=ex.getBoundingClientRect();W=cv.width=Math.max(1,r.width|0);H=cv.height=Math.max(1,r.height|0);cl=Array.from({length:TOUCH?9:16},()=>{const c=mk();c.t=Math.random()*c.life;return c})}
addEventListener("resize",rs);rs();
function loop(t){requestAnimationFrame(loop);if(RM||t-last<40||document.body.classList.contains("wk-on"))return;const dt=t-last;last=t;const r=ex.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(cv.width!==(r.width|0)||cv.height!==(r.height|0))rs();
 x.clearRect(0,0,W,H);x.textAlign="left";x.textBaseline="top";
 for(let i=0;i<cl.length;i++){const c=cl[i];c.t+=dt;if(c.t>c.life){cl[i]=mk();continue}const p=c.t/c.life,a=Math.min(1,p*6,(1-p)*4)*.95,sh=Math.random()<.07?(Math.random()<.5?-1:1)*c.cs*(1+(Math.random()*3|0)):0;
  x.font=`${c.cs}px "Space Mono",monospace`;x.fillStyle="#fff";
  for(let k=0;k<c.cells.length;k++){if(Math.random()<.05)c.cells[k]=Math.random()<.6?ch():Math.random()<.5?tiny():"";const g=c.cells[k];if(!g)continue;const row=(k/c.w)|0;x.globalAlpha=a*(Math.random()<.04?.35:1);x.fillText(g,c.x+(k%c.w)*c.cs*.9+(row%2?sh:0),c.y+row*c.cs*1.05)}}
 /* brief horizontal disturbance: a few thin white slivers that jump sideways for ~120ms */
 if(!band&&t>nb){band={y:Math.round(Math.random()*H/4)*4,x:Math.random()*W*.8,w:60+Math.random()*260,n:2+(Math.random()*3|0),end:t+90+Math.random()*120};nb=t+1800+Math.random()*3200}
 if(band){if(t>band.end)band=null;else{x.globalAlpha=.55;x.fillStyle="#fff";for(let i=0;i<band.n;i++)x.fillRect(band.x+(Math.random()-.5)*40,band.y+i*5,band.w*(.3+Math.random()*.7),2)}}
 x.globalAlpha=1}
requestAnimationFrame(loop)})();
$("#cat").innerHTML=DISC_HTML();function DISC_HTML(){return DISC.map(([t,g],i)=>`<div><b>${String(i+1).padStart(2,"0")} ${t}</b><br>${Object.entries(g).map(([k,v])=>k+": "+v.split(", ").join(" / ")).join("<br>")}</div>`).join("")}
$("#cb").onclick=e=>{const c=$("#cat");c.hidden=!c.hidden;e.currentTarget.setAttribute("aria-expanded",!c.hidden)};
/* ===== ROLES ===== */
/* ===== EXPERTISE: project sphere ===== */
const sp=$("#sp"),gl=$("#gl"),gridEl=$("#grid"),SPT=[],SMALL=innerWidth<600,SR=SMALL?104:TOUCH?128:150,SPD=.0026,STILT=-18;let sgy=0,sgx=-12,stx=-12,stv=SPD,svy=SPD,sLast=0;
/* Sphere media: Anuj's own clips (assets/videos/sphere, autoplay muted loop, colour) and images (assets/images/sphere). A project's own poster/video wins. */
const SPHERE_VIDEOS=Array.from({length:18},(_,i)=>`assets/videos/sphere/v${String(i+1).padStart(2,"0")}`),SPHERE_IMAGES=Array.from({length:11},(_,i)=>`assets/images/sphere/s${String(i+1).padStart(2,"0")}.webp`);
const SPM=[];for(let i=0;i<Math.max(SPHERE_VIDEOS.length,SPHERE_IMAGES.length);i++){if(SPHERE_VIDEOS[i])SPM.push({v:SPHERE_VIDEOS[i]});if(i%2===0&&SPHERE_IMAGES[i>>1])SPM.push({im:SPHERE_IMAGES[i>>1]})}SPHERE_IMAGES.slice(Math.ceil(SPHERE_VIDEOS.length/2)).forEach(im=>SPM.push({im}));
gl.style.setProperty("--sr",SR+"px");const pd2s=n=>String(n).padStart(2,"0");
const nbr=h=>SPT.forEach((t,j)=>{t.b.classList.toggle("hv",j===h);const d=h<0||j===h?0:Math.max(0,(SPT[h].x*t.x+SPT[h].y*t.y+SPT[h].z*t.z-.6)/.4);t.i.style.transform=d>0?`translateZ(${(-18*d).toFixed(1)}px) scale(${(1-.08*d).toFixed(3)})`:""});
/* Sphere = dense mosaic globe (reference screenshot): 9 latitude rings, tiles per ring follow its circumference so they sit edge-to-edge with a thin gap,
   widths shrink toward the poles. Every tile is a real project poster resolved by file name -> a click always opens that exact project (#project-<real number>). */
const PRJ=window.PROJECTS_DATA.map((r,n)=>({n,id:n+1,t:r[1],poster:"assets/videos/works/"+r[0]+".webp"})),RINGS=[-72,-54,-36,-18,0,18,36,54,72],GAP=3,TH=Math.round(SR*.28),TWN=Math.round(SR*.44),tiles=[];let gi=0;
RINGS.forEach((lat,r)=>{const la=lat/57.2958,circ=2*Math.PI*SR*Math.cos(la),n=Math.max(4,Math.round(circ/(TWN+GAP)));for(let k=0;k<n;k++)tiles.push({la,lo:r*.45+k*2*Math.PI/n,w:Math.floor(circ/n-GAP),k:PRJ[(gi++*5)%PRJ.length]})});
tiles.forEach((t,n)=>{const k=t.k,la=t.la,lo=t.lo,W=t.w,x=Math.cos(la)*Math.sin(lo),y=-Math.sin(la),z=Math.cos(la)*Math.cos(lo),b=document.createElement("button");
 b.className="tl2";b.dataset.p=k.n;b.setAttribute("aria-label","Open "+k.t);b.style.cssText=`--tw:${W}px;--th:${TH}px;width:${W}px;height:${TH}px;left:${-W/2}px;top:${-TH/2}px;transform:rotateY(${(lo*57.2958).toFixed(2)}deg) rotateX(${(la*57.2958).toFixed(2)}deg) translateZ(${SR}px)`;
 const i=document.createElement("i"),im=document.createElement("img");im.alt="";im.loading="lazy";im.decoding="async";im.draggable=false;im.src=k.poster;i.appendChild(im);
 i.insertAdjacentHTML("beforeend",`<span>P-${pd2s(k.n+1)} · ${k.t}</span>`);b.appendChild(i);
 b.onclick=()=>{pushed=true;window.WKORIGIN=b;location.hash="project-"+k.id};b.addEventListener("pointerenter",()=>nbr(n));b.addEventListener("pointerleave",()=>nbr(-1));b.addEventListener("focus",()=>nbr(n));b.addEventListener("blur",()=>nbr(-1));
 sp.appendChild(b);SPT.push({b,i,v:null,x,y,z,bv:1,pl:false})});
gl.addEventListener("pointermove",e=>{const r=gl.getBoundingClientRect(),X=(e.clientX-r.left)/r.width-.5,Y=(e.clientY-r.top)/r.height-.5;stx=-12-Y*30;stv=SPD+X*.011});
gl.addEventListener("pointerleave",()=>{stx=-12;stv=SPD});
/* slow, eased: dt-based exponential smoothing; the axis stays tilted (STILT) so the spin reads diagonal, not as a flat carousel */
function sphereFrame(t){const dt=Math.min(50,t-sLast||16);sLast=t;const k=1-Math.pow(.992,dt);svy+=(stv-svy)*k*1.6;sgy+=svy*dt;sgx+=(stx-sgx)*k*1.6;sp.style.transform=`rotateZ(${STILT}deg) rotateX(${sgx.toFixed(3)}deg) rotateY(${sgy.toFixed(3)}deg)`;
const ry=sgy/57.2958,rx=sgx/57.2958,cY=Math.cos(ry),sY=Math.sin(ry),cX=Math.cos(rx),sX=Math.sin(rx);
for(const s of SPT){const z1=-s.x*sY+s.z*cY,z2=s.y*sX+z1*cX,bv=+(.12+.88*Math.pow((z2+1)/2,1.6)).toFixed(2);if(Math.abs(bv-s.bv)>.05){s.bv=bv;s.b.style.setProperty("--b",bv);s.b.style.zIndex=Math.round(bv*100);s.b.classList.toggle("bk",z2<-.15)}
 if(s.v){const want=z2>-.05&&!RM;if(want!==s.pl){s.pl=want;if(want){s.v.preload="auto";s.v.play().catch(()=>{})}else s.v.pause()}}}}
function sphereStop(){SPT.forEach(s=>{if(s.v&&s.pl){s.pl=false;s.v.pause()}})}
if(RM){sgy=28;sphereFrame(16)}
/* ===== ABOUT PAGE: ASCII portrait (image/video or placeholder) ===== */
$("#rl2").innerHTML=ROLES.map((r,i)=>`<li>${String(i+1).padStart(2,"0")} / ${r}</li>`).join("");
const pc=$("#pc"),pcx=pc.getContext("2d"),pS=document.createElement("canvas");pS.width=120;pS.height=150;const pSx=pS.getContext("2d",{willReadFrequently:true}),RAMP=" .:-=+*#%@";let pV=null,pI=null;
if(ABOUT_MEDIA){if(/\\.(mp4|webm)$/i.test(ABOUT_MEDIA)){pV=document.createElement("video");pV.src=ABOUT_MEDIA;pV.muted=pV.loop=pV.playsInline=true}else{pI=new Image();pI.src=ABOUT_MEDIA};$(".apl").style.display="none"}
function aboutFrame(t){if(!ap.classList.contains("on")||!pc.offsetWidth)return;const W=pc.clientWidth,H=pc.clientHeight;if(pc.width!==W||pc.height!==H){pc.width=W;pc.height=H}
pSx.fillStyle="#000";pSx.fillRect(0,0,120,150);const src=pV&&pV.readyState>1?(pV.paused&&pV.play().catch(()=>{}),pV):pI&&pI.complete&&pI.width?pI:null;
if(src){const w=src.videoWidth||src.width,h=src.videoHeight||src.height,s=Math.max(120/w,150/h);pSx.drawImage(src,(120-w*s)/2,(150-h*s)/2,w*s,h*s)}
else{const g=pSx.createRadialGradient(60,62,8,60,66,48);g.addColorStop(0,"#ddd");g.addColorStop(1,"#222");pSx.fillStyle=g;pSx.beginPath();pSx.ellipse(60,66,34,46,0,0,7);pSx.fill();pSx.fillStyle="#999";pSx.beginPath();pSx.ellipse(60,150,56,44,0,0,7);pSx.fill();pSx.fillStyle="#000";pSx.fillRect(44,58,10,5);pSx.fillRect(68,58,10,5);pSx.fillRect(52,84,16,3)}
const d=pSx.getImageData(0,0,120,150).data,sc=Math.min(W/120,H/150),ox=(W-120*sc)/2,oy=(H-150*sc)/2,r=pc.getBoundingClientRect(),mx=M.x-r.left,my=M.y-r.top;
pcx.clearRect(0,0,W,H);pcx.font=`${sc*2.3}px "IBM Plex Mono",monospace`;pcx.textAlign="center";pcx.textBaseline="middle";pcx.fillStyle="#fff";
for(let j=0;j<150;j+=3){const sh=Math.sin(j*.7+t*.004)>.985?sc*5:0;for(let i=0;i<120;i+=2){const k=(j*120+i)*4,l=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255;let c=RAMP[Math.min(9,l*10|0)];if(c===" ")continue;
let px=ox+(i+1)*sc+sh,py=oy+(j+1.5)*sc;const dx=px-mx,dy=py-my,dd=Math.hypot(dx,dy);if(dd<90){const f=1-dd/90;px+=dx/(dd||1)*f*14;py+=dy/(dd||1)*f*14;if(Math.random()<f*.3)c=rc()}pcx.globalAlpha=.35+.65*l;pcx.fillText(c,px,py)}}pcx.globalAlpha=1}

/* HYBRID PRODUCTION: field, heading, cursor and expand view live in js/hybrid.js (frame() is called from tick below) */
/* ===== ABOUT TERMINAL ===== */
const tb=$("#tb");let ti=0,tstate=0;const KW=/(MY STUDIES|MY EXPERIENCE|ABOUT ME)/g;
function type(){if(tstate!==1)return;ti=Math.min(INTRO.length,ti+(RM?9999:5));tb.innerHTML=INTRO.slice(0,ti).replace(/&/g,"&amp;")+(ti<INTRO.length?'<span class="cr"></span>':"");if(ti>=INTRO.length){tstate=2;tb.innerHTML=INTRO.replace(KW,'<b class="k">$1</b>')+' <span class="cr"></span>';$("#ts").textContent="● ONLINE"}else requestAnimationFrame(type)}
/* ===== CONTACT ===== */
/* The Contact page (#cts) is built by js/contact.js (ASCII terminal redesign). */
$("#yr").textContent=new Date().getFullYear();
/* ===== CURSOR ===== */
const cu=$("#cu"),cd=document.createElement("div");cd.id="cd";cd.setAttribute("aria-hidden","true");document.body.appendChild(cd);let cx=0,cy=0,dx_=0,dy_=0,cuOn=0;document.addEventListener("mouseover",e=>cu.classList.toggle("on",!!e.target.closest("a,button,.pv,input,select,textarea")));
/* ===== MASTER LOOP: scroll-linked, inertial ===== */
let sy=scrollY;const vis=(el,m=0)=>{const r=rect(el);return r.bottom>-m&&r.top<innerHeight+m?r:null};
let PT=0,H0=0,HF=false;const hfo=()=>{HF=true};document.fonts.load('20px "Boom Sans UW","Archivo Black"').then(hfo,hfo);setTimeout(hfo,1500);
const gHx=document.createElement("i"),gIx=document.createElement("i");gHx.className="gh";gIx.className="gi";gHx.appendChild(gIx);gridEl.appendChild(gHx);let gX=0,gY=0,gOn=false;
/* grid glow: only 2 compositor transforms per frame (the old version rewrote a full-screen CSS mask every frame) */
function gridFx(dt){if(M.x<-5e3){if(gOn){gHx.style.opacity="0";gOn=false}return}if(!gOn){gX=M.x;gY=M.y;gOn=true;gHx.style.opacity="1"}const k=1-Math.exp(-dt/70);gX+=(M.x-gX)*k;gY+=(M.y-gY)*k;const px=Math.round(gX)-170,py=Math.round(gY)-170;gHx.style.transform=`translate3d(${px}px,${py}px,0)`;gIx.style.transform=`translate3d(${-(((px%8)+8)%8)}px,${-(((py%8)+8)%8)}px,0)`}
const FIN=$("#fin"),GLEL=$("#gl"),DMEL=$("#dm"),COV=()=>cur!==null||ap.classList.contains("on")||document.body.classList.contains("wk-on")||document.hidden;
function tick(t){requestAnimationFrame(tick);FRAME++;const cov=COV(),W=document.body.classList.contains("wk-on")&&cur===null,DT=Math.min(64,PT?t-PT:16.667);PT=t;sy+=(scrollY-sy)*(1-Math.pow(.92,DT/16.667));const ds=scrollY-sy,IH=innerHeight;
if(HF&&!H0)H0=t;hero.S.prog=RM?1:H0?1-Math.pow(1-cl((t-H0-100)/3400),2.2):0;if(!RM&&!cov){bg.draw(t);hero.draw(t);const fr=rect(FIN);fin.S.prog=RM?1:cl((IH-fr.top)/(IH*.9));(window.END?END.draw(t,fin.S.prog):fin.draw(t))}
if(!W)for(const g of GL){if(!g.sl)continue;const r=g.el.getBoundingClientRect(),k=Math.round(cl((IH*.95-r.top-ds)/(IH*.45))*g.sp.length*1.1);if(k!==g.k){g.k=k;if(RM)res(g.sp,1e9);else res(g.sp,k)}}
if(!cov&&vis(heroEl)){const hr2=rect(heroEl),mx2=M.x-hr2.left,my2=M.y-hr2.top,fr=DT/16.667,ds2=1-Math.exp(-DT/90);for(const o of HP){
if(o.m==="follow"){const k=1-Math.pow(1-.03*o.d,fr);o.x+=(mx2+o.ox-o.x)*k;o.y+=(my2+o.oy-o.y)*k}
else if(o.m==="repel"){const dx=o.x-mx2,dy=o.y-my2,dd=Math.hypot(dx,dy)||1;if(dd<260){const spd=(1-dd/260)*4*o.d*fr;o.x+=dx/dd*spd;o.y+=dy/dd*spd}}
else{const k=1-Math.pow(.88,fr);o.x+=(o.bx+(mx2-o.sx)*-.18*o.d-o.x)*k;o.y+=(o.by+(my2-o.sy)*-.18*o.d-o.y)*k}
o.dx+=(o.x-o.dx)*ds2;o.dy+=(o.y-o.dy)*ds2;const tl=Math.max(-9,Math.min(9,(o.x-o.dx)*.5));
o.e.style.transform=`translate3d(${(o.dx-o.w/2).toFixed(2)}px,${(o.dy-o.h/2).toFixed(2)}px,${o.z}px) rotate(${(o.rot+tl).toFixed(2)}deg)`}}
// featured stage: continuous, scroll-linked; media wipes + parallax, titles/values slide through masks (no opacity fades, no blur)
if(W){if(!tick.p){tick.p=1;PV.forEach(o=>{if(o.m&&o.m.pause&&!o.m.paused)o.m.pause()})}}else{tick.p=0}
if(!W){const r=rect(wk),h=wk.offsetHeight-IH,raw=cl(-(r.top+ds)/h)*WN,off=r.bottom<0||r.top>IH||cov;
/* progress is critically eased toward the scroll position (time-based, ~170ms): fast wheel/trackpad flicks glide through projects instead of jumping; images, titles and numbers all read this ONE value so they stay in sync */
if(RM||off||Math.abs(raw-fs)>WN)fs=raw;else{fs+=(raw-fs)*(1-Math.pow(.0009,DT/1000));if(Math.abs(raw-fs)<.0004)fs=raw}
const f=fs,Wd=.62,ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,sn=RM?t=>t>.5?1:0:t=>t;
PV.forEach((o,i)=>{if(o===cur)return;
const pin=sn(i===0?1:ez(cl((f-i+Wd/2)/Wd))),pout=sn(i===WN-1?0:ez(cl((f-(i+1)+Wd/2)/Wd))),act=!off&&pin>0&&pout<1;
if(!act){if(o.st!=="h"){o.a.style.visibility="hidden";o.st="h"}if(o.m.pause&&!o.m.paused)o.m.pause();return}
if(o.st==="h"){o.a.style.visibility="visible";o.st=""}
const key=pin.toFixed(4)+"|"+pout.toFixed(4);
if(key!==o.st){o.st=key;const ty=(1-pin)*100,en=x=>ez(cl((pin-.35-x)/.5)),lv=x=>ez(cl((pout-x)/.45));
o.pv.style.transform=`translate3d(0,${ty.toFixed(2)}%,0)`;o.wi.style.transform=`translate3d(0,${(-ty-pout*8).toFixed(2)}%,0) scale(${(1+pout*.06+(1-pin)*.08).toFixed(4)})`;
o.h.style.transform=`translate3d(0,${((1-en(0))*110-lv(0)*110).toFixed(1)}%,0)`;
o.dd.forEach((e,j)=>e.style.transform=`translate3d(0,${((1-en(.06*(j+1)))*110-lv(.05*j)*110).toFixed(1)}%,0)`);
if(i>0){const v=pin>=1?"visible":"hidden";if(o.lv!==v){o.lv=v;o.dts.forEach(d=>d.style.visibility=v)}}}
if(o.m.play){if(pin>.5&&pout<.5){if(o.m.paused)o.m.play().catch(()=>{})}else if(!o.m.paused)o.m.pause()}});
const n=Math.min(WN-1,Math.floor(f));if(n!==wa){roll(n,n>wa);wa=n}
[wa-1,wa,wa+1].forEach(j=>{const m=PV[j]&&PV[j].m;if(m&&m.tagName==="VIDEO"&&m.preload!=="auto")m.preload="auto"});
const nb=cl(Math.round(f),1,WN-1),lk=cl((Math.abs(f-nb)-.06)/.1),ins=!off&&!cur&&(TOUCH?touchOn:(M.x>0&&M.x<innerWidth&&M.y>0&&M.y<innerHeight));lens(PV[wa],ins,lk)}
vel+=(Math.hypot(M.x-pmx,M.y-pmy)-vel)*.2;pmx=M.x;pmy=M.y;spike*=.94;const wantD=Math.max(spike,HVel?Math.min(16,vel*1.1):0);dmv+=(wantD-dmv)*.2;if(DMEL._s!==dmv.toFixed(1)){DMEL._s=dmv.toFixed(1);DMEL.setAttribute("scale",DMEL._s)};
const fxel=HVel;if(FX&&FX!==fxel)FX.style.filter="";FX=fxel;if(fxel)fxel.style.filter=dmv>.8?"url(#dis)":"";
{const gr=!cov&&vis(GLEL,80);if(gr){if(!RM)sphereFrame(t)}else{if(sLast!==t)sphereStop();sLast=t}}
if(!W){gridFx(DT);aboutFrame(t)}
// hybrid field: runs only while the section is on screen
if(window.HYB&&!cov)HYB.frame(t);
if(M.x>-5e3&&!TOUCH){if(!cuOn){cx=dx_=M.x;cy=dy_=M.y;cuOn=1;cu.style.opacity=1;cd.style.opacity=1}
const ck=1-Math.exp(-DT/80),dk=1-Math.exp(-DT/14);cx+=(M.x-cx)*ck;cy+=(M.y-cy)*ck;dx_+=(M.x-dx_)*dk;dy_+=(M.y-dy_)*dk;
cu.style.transform=`translate3d(${cx.toFixed(2)}px,${cy.toFixed(2)}px,0)`;cd.style.transform=`translate3d(${dx_.toFixed(2)}px,${dy_.toFixed(2)}px,0)`}}
requestAnimationFrame(tick);
setInterval(()=>{if(RM||document.body.classList.contains("wk-on"))return;const v=GL.filter(g=>vis(g.el));if(v.length)burst(v[Math.random()*v.length|0].sp,180);const k=document.querySelectorAll("#tb .k");if(k.length){const e=k[Math.random()*k.length|0],t=e.textContent;e.textContent=[...t].map(c=>c===" "||Math.random()>.35?c:rc()).join("");setTimeout(()=>e.textContent=t,180)}},2600);
