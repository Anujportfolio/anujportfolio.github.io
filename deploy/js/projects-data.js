/* SINGLE SOURCE OF TRUTH for project data (loaded first). Used by Selected Works (main.js), Works list/detail (works.js) and the Expertise sphere.
   [file name (no extension), project name, client, year, category, video width, video height]
   Files: assets/videos/works/<file>.mp4 + <file>.webp */
window.PROJECTS_DATA=[
["Off-Script-Dance-Night","Off-Script Dance Night","Neon Nights Events","2026","Event Highlight",960,720],
["Made-By-Machines","Made By Machines","Futura AI Labs","2026","AI Film",720,1280],
["Quiet-The-Noise","Quiet The Noise","Apple AirPods","2026","Commercial",1276,718],
["Sunrise-Sprint","Sunrise Sprint","Urban Stride Fitness","2026","Fitness Promo",720,1280],
["Coffee-Pour-Magic","Coffee Pour Magic","Brew Haven Cafe","2026","Cafe Promo",720,1280],
["Style-In-Motion","Style In Motion","Threadline Fashion","2026","Fashion Reel",1276,718],
["Neon-City-Drive","Neon City Drive","Velocity Motors","2026","Automobile Ad",960,720],
["Glow-Up-Story","Glow-Up Story","Aura Skin Studio","2026","Beauty Promo",720,1280],
["Wedding-Bells-Teaser","Wedding Bells Teaser","Silver Thread Weddings","2026","Wedding Teaser",896,720],
["Gadget-Unboxed","Gadget Unboxed","Pixel Mart Electronics","2026","Product Showcase",1276,720],
["Wander-Diaries","Wander Diaries","Wanderwise Travels","2026","Travel Vlog",960,720],
["Behind-The-Curtain","Behind The Curtain","Reel Roots Studio","2026","Behind The Scenes",1080,1080],
["Malang-Love-Story","Malang Love Story","Heartbeat Records","2026","Music Video",720,1280],
["Tokuten-Spark","Tokuten Spark","Onitsuka Tiger","2026","Sports Brand Ad",1276,718],
["Ganga-Aarti-Evening-Glow","Ganga Aarti: Evening Glow","Incredible Varanasi Tours","2026","Cinematic Documentary",1276,720],
["Pixel-Magic","Pixel Magic","Visionary FX Studio","2026","VFX & CGI",1080,608],
["Festival-Of-Lights","Festival Of Lights","Diya Decor House","2026","Festive Promo",1920,1080],
["Cheesy-Fever-Dream","Cheesy Fever Dream","McDonald's","2026","Food Commercial",1280,720],
["Ashes-Of-Ego","Ashes Of Ego","Moksha Path Films","2026","Motivational Reel",720,1280],
["Velvet-Rush-Sale","Velvet Rush Sale","Maison Velour Boutique","2026","Retail Campaign",1280,720],
["Last-Train-Daydream","Last Train Daydream","Hoshizora Animation Studio","2026","Anime Short",720,1280],
["Glossy-Heist","Glossy Heist","Rouge Revel Cosmetics","2026","Cosmetic Ad",720,1280]
];
/* Selected Works: exactly these five, in this order (file names — resolved to their own project record, never by position). */
window.SELECTED_FILES=["Off-Script-Dance-Night","Quiet-The-Noise","Tokuten-Spark","Wander-Diaries","Gadget-Unboxed"];
