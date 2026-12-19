# ANUJ / Work With Anuj — static portfolio

No build step or npm dependencies. Plain HTML + CSS + JavaScript.

## Run locally
    cd anuj-portfolio
    python3 -m http.server 8000     # then open http://localhost:8000
(Use a server, not file://, so video and font loading behave.)

## Edit content (top of js/main.js)
- LINKS: email, linkedin, instagram, location. Empty = visible placeholder, nothing invented.
- WORKS: four featured projects (t, client, type, date, role, mp4, webm, poster).
- HERO_IMAGES / HYBRID_IMAGES: paths to your photographs.
- ABOUT_MEDIA: portrait image or video for the About page ASCII portrait.
- ENQUIRY_ENDPOINT: URL of a form service (e.g. Formspree). Without it the form says it was not sent.
- DISC: the full 18-discipline catalogue. DIV4: the four expertise categories.

## Deploy to workwithanuj.com
Upload the whole folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages), set the domain in the host's settings, and point your DNS to it. No build command; publish directory is the folder root.

## Structure
index.html, css/styles.css, js/main.js, assets/{images,videos}

## Known limits
JavaScript is one file (not split into components); routes are hash-based (#all-works, #about, #project-N) so browser Back/Forward work on a static host. No GSAP/Three.js/React are used.

## Works page + project detail (added)
- js/works.js + css/works.css: Works listing (#wk), ALL WORKS filter (#wf), project detail (#pd). No new libraries.
- Data: the single WORKS array at the top of js/main.js (19 slots; fill t, client, type, date, role, desc, mp4, webm, poster, gallery). Set feat:true on up to 4 for the homepage.
- Filter categories and counts are generated from each project's `type` (placeholders are ignored).
- Routes: #all-works, #project-1 … #project-19. Esc closes; ←/→ switch project; Space plays/pauses.

## v3 notes
- Categories: CATS at top of js/main.js = MUSIC VIDEOS 2, PRODUCTION 7, COMMERCIALS 6, VISUAL WORKS 4. Each project's `cat` is currently a PROVISIONAL slot assignment (no real data yet) — edit `cat` per project, keeping your counts.
- js/ending.js: footer ANUJ character composition on #fc. js/works.js: one Works system (#all-works, #project-N), hover-opened project list, text scramble, glitch bursts.
- Old #aw overlay is kept in the HTML but permanently hidden (main.js still references it); it is never shown.

## Hybrid Production field (js/hybrid.js + css/hybrid.css)
- Four panels per row on desktop (2 tablet, 1 mobile) over a wide multi-row canvas; mouse position pans it with spring + momentum, touch devices drag with inertia.
- Assets come from WORKS (poster / gallery / mp4 / webm) and HYBRID_IMAGES (paths or {src,mp4,webm,w,h,t}); placeholders only fill up to HC.min (48). Tune HC at the top of js/hybrid.js.
- Click opens a FLIP expansion (Esc / backdrop / button closes it back to its position). Cursor, HUD and glitch effects are scoped to #hy.

## v4 — Artefakt-inspired update (Dec 2026)
- Expertise sphere (js/main.js "EXPERTISE" block): 21 panels on a full Fibonacci sphere, diagonal axis (STILT), depth-lit, hover brings a panel forward. Panels with no project poster use SPHERE_IMAGES (assets/images/sphere/).
- Works footer: js/works-footer.js (ASCII ANUJ, taglines, Back to Top / Start a Project (#contact) / Explore More (#about)).
- Contact page: #cts markup in index.html + js/contact.js. 19 services, INR/USD budget, real submission to contact.php.
- Styles for all three: css/upgrades.css (scoped to #ex #gl/#sp, #wk .wkf, #cts).
- Backend: contact.php stores every enquiry (outside public_html when possible) and e-mails CONTACT_TO from contact-config.php. Read enquiries at enquiries.php?key=ADMIN_KEY.
- Social icons read LINKS in js/main.js (email, instagram, youtube, linkedin). Empty = icon shown disabled, nothing invented.
- ASCII portrait source: assets/images/anuj-portrait.webp (from Hero photo2).

## Smooth pass (hero)
- js/main.js `AF()` engine: draws every display frame (was throttled to 20fps), glyph atlas + drawImage instead of ~4000 fillText/frame, DPR-sharp canvas, time-based easing (same feel at 60/120/144Hz), soft-edged ANUJ reveal that starts once fonts are ready. Only the glyph flicker stays stepped (~20Hz) so the digital look is unchanged.
- Hero floating photos: eased/inertial motion with velocity tilt, zoom-settle entrance (css/smooth.css), spawn-relative parallax (no jump).
- Hero photos now load 4:5 WebP thumbnails from assets/images/hero/t/ (174 KB total) instead of ~21 MB of PNG; originals untouched. Images decode off the main thread.
- Grid glow (#grid .gh) and custom cursor are transform-only (no per-frame full-screen mask repaint).
- Tuning knobs: ASCII hover easing `dt/130` and mouse smoothing `dt/55` inside AF(); reveal length `3400` in tick(); photo smoothing `DT/90`.

## v5 — Works page filled with the 18 showreel projects
- Data: the `PROJECTS` table at the top of js/works.js (file name, project name, client, year, category, video width, video height). The Works page and project detail read it; the placeholder `WORKS` array in js/main.js is untouched (homepage Selected Works, Expertise sphere and Hybrid field still use it).
- Media: assets/videos/works/<name>.mp4 + <name>.webp (poster). Festival-Of-Lights was transcoded from 4K HEVC to 1080p H.264 so it plays in every browser.
- Layout: each frame uses its video's real ratio (`--ar`), so 9:16, 4:3, square and 16:9 clips are never cropped. Orientation classes `.kl .km .ks .kp` (+ `.sa/.sb` for alternating sides) are in css/works.css.
- Role, description and gallery are not in the Project Index, so they are empty and not shown. Fill `role`/`desc` per project in js/works.js when you have them.
- Filter categories are generated from each project's category in the index.

## v6 — smooth + logo + bug pass (Dec 2026)
- Logo: assets/logo/ (anuj-logo-120/180/full.webp, favicon, apple-touch-icon, icon-512) from the supplied ANUJ image. Used in the home header, Works header and About header (class .anuj-logo, css/smooth.css).
- js/smooth-scroll.js: eased wheel / keyboard / anchor scrolling (desktop). Overlays and nested scrollers keep native scrolling. Tune TAU (ms) at the top.
- main.js: one getBoundingClientRect per element per frame (rect()), home effects pause while Works/About/project overlays cover the page, bg canvas capped at 30fps, ring + dot cursor (first-move reveal), lens ASCII two-pass + palette.
- js/ending.js: footer ANUJ uses a glyph atlas and runs every frame; the pointer now reaches it (old code read window.M, which does not exist for a const).
- css/smooth.css: sphere tiles no longer use filter/blur shadows (depth shade = overlay); About page blend-mode layers removed.
- contact.js: grain uses 5 pre-generated noise frames instead of per-pixel Math.random.
- index.html: css/js links carry ?v=20261210 (bump on every deploy: .htaccess caches them 7 days), Google Fonts no longer render-blocking, favicon/meta added.
- contact-config.php: CONTACT_TO set so enquiries are e-mailed. contact.php needs PHP hosting (not Netlify/GitHub Pages).

## v7 (finalwebsite)
- Logo: transparent PNG (ANUJ lettering + seated figure only) in assets/logo/, shown 1.5x bigger on home (#lgo, outside the blended header).
- Mobile: css/mobile.css (header, hero, footer, spacing), hero text sized for phones.
- About: rebuilt (css/about2.css, js/about2.js) with Anuj's hero photos, "4+ years" experience, parallax, reveal, drag gallery.
- Footer: js/footer.js + css/footer.css — one rich footer on Home, About and Works.
- Smooth scroll now also drives the About and Works overlays.
