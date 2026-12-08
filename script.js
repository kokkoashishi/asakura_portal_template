* { box-sizing: border-box; }
:root {
  --green: #526d50; --green-dark: #344d3b; --sage: #e8eee4;
  --cream: #f7f5ed; --beige: #eee8d9; --ink: #30382f; --muted: #788075;
  --serif: "Noto Sans JP", sans-serif;
}
html { scroll-behavior: smooth; }
body { margin: 0; color: var(--ink); font-family: var(--serif); line-height: 1.8; background: #fff; }
a { color: inherit; text-decoration: none; }
.top-strip { background: var(--green-dark); color: #f7f5ed; text-align: center; padding: 7px 16px; font-size: 11px; letter-spacing: .12em; }
.site-header { height: 86px; display: flex; align-items: center; justify-content: space-between; padding: 0 max(5vw, calc((100vw - 1180px)/2)); background: rgba(255,255,255,.96); position: sticky; top: 0; z-index: 20; box-shadow: 0 2px 16px #243b2810; }
.brand { display: flex; align-items: center; gap: 12px; color: var(--green-dark); }
.brand-mark { width: 42px; height: 42px; display: grid; place-items: center; background: var(--green); color: white; border-radius: 50% 50% 45% 45%; font-size: 19px; font-weight: 800; }
.brand strong { display: block; font-size: 20px; letter-spacing: .08em; line-height: 1.35; }
.brand small { display: block; font-size: 8px; letter-spacing: .16em; color: #899386; }
.main-nav { display: flex; gap: clamp(16px, 2.4vw, 34px); font-size: 12px; font-weight: 600; }
.main-nav a { transition: color .2s; }
.main-nav a:hover, .text-link:hover { color: #9a8051; }
.menu-toggle { display: none; border: 0; background: none; font-size: 25px; color: var(--green-dark); }
.hero { min-height: 570px; position: relative; display: flex; align-items: center; background: url("https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85") center 48%/cover; color: white; }
.hero-shade { position: absolute; inset: 0; background: linear-gradient(90deg,rgba(24,43,30,.68),rgba(24,43,30,.15) 75%),linear-gradient(0deg,rgba(24,43,30,.2),transparent); }
.hero-content { position: relative; width: min(1120px, 90%); margin: 0 auto; padding: 70px 0 85px; }
.eyebrow { font-size: 10px; letter-spacing: .2em; font-weight: 700; color: #9aa98f; margin: 0 0 12px; }
.hero .eyebrow { color: #e2dfc8; }
.hero h1 { font-size: clamp(38px, 6vw, 68px); line-height: 1.45; letter-spacing: .08em; margin: 0 0 17px; font-weight: 700; }
.hero h1 em { color: #e4d7ad; font-style: normal; }
.hero-copy { font-size: 14px; line-height: 2.1; color: #f1f1e9; margin-bottom: 30px; }
.button { display: inline-flex; align-items: center; justify-content: center; gap: 26px; border: 0; border-radius: 2px; padding: 13px 22px; font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; transition: transform .2s, background .2s; }
.button:hover { transform: translateY(-2px); }
.button-light { background: #fff; color: var(--green-dark); }
.button-green { background: var(--green); color: white; }
.hero-note { position: absolute; bottom: 22px; right: 5%; font-size: 10px; letter-spacing: .12em; color: #f4f0df; }
.wrap { width: min(1120px, 90%); margin: 0 auto; }
.quick-links { display: grid; grid-template-columns: repeat(4,1fr); background: white; position: relative; margin-top: -35px; z-index: 2; box-shadow: 0 10px 35px #283b2810; }
.quick-links a { padding: 22px 14px; text-align: center; border-right: 1px solid #edf0e9; display: flex; flex-direction: column; align-items: center; }
.quick-links a:last-child { border: 0; }
.quick-icon { color: #839579; font-size: 27px; line-height: 1.4; }
.quick-links b { font-size: 13px; margin: 5px 0 0; }
.quick-links small { font-size: 10px; color: var(--muted); }
.section { padding-top: 100px; padding-bottom: 100px; }
.section-heading { display: flex; justify-content: space-between; align-items: end; margin-bottom: 38px; gap: 20px; }
.section-heading h2 { margin: 0; font-size: clamp(25px,3vw,34px); letter-spacing: .07em; color: var(--green-dark); }
.section-heading > p { color: var(--muted); font-size: 12px; margin: 0 0 5px; }
.about-grid { display: grid; grid-template-columns: 1.08fr .92fr; gap: 7%; align-items: center; }
.about-photo { min-height: 380px; background: url("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85") center/cover; }
.about-text { padding: 15px 0; }
.mini-label { font-size: 9px; letter-spacing: .2em; color: #9b9b7d; font-weight: 700; }
.about-text h3 { font-size: 27px; line-height: 1.7; color: var(--green-dark); margin: 12px 0 18px; }
.about-text p { color: #737b70; font-size: 12px; line-height: 2.2; }
.text-link { display: inline-flex; gap: 18px; align-items: center; color: var(--green); font-size: 11px; font-weight: 700; margin-top: 10px; border-bottom: 1px solid #cbd4c5; padding-bottom: 4px; }
.section-tint { background: var(--cream); }
.card-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
.info-card { background: white; box-shadow: 0 8px 25px #263b2410; }
.card-image { height: 205px; position: relative; background-position: center; background-size: cover; }
.image-shop { background-image: url("https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=80"); }
.image-bakery { background-image: url("https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"); }
.image-flower { background-image: url("https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80"); }
.photo-tag { position: absolute; top: 13px; left: 13px; background: #ffffffeb; color: var(--green); padding: 4px 9px; font-size: 8px; letter-spacing: .12em; }
.card-body { padding: 19px 21px 22px; }
.card-meta { color: #9a9b87; font-size: 10px; margin: 0; }
.card-body h3 { color: var(--green-dark); font-size: 17px; margin: 4px 0 8px; }
.card-body > p:not(.card-meta) { color: var(--muted); font-size: 11px; min-height: 44px; margin: 0; }
.event-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 42px; }
.event-feature { background: var(--cream); }
.event-feature-photo { height: 220px; background: url("https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=80") center/cover; }
.event-feature-body { padding: 22px 25px 25px; }
.category-pill { background: #e2e9dc; color: var(--green); padding: 5px 10px; font-size: 9px; }
.event-feature h3 { font-size: 19px; color: var(--green-dark); margin: 14px 0 8px; }
.event-feature p { color: var(--muted); font-size: 11px; }
.event-date { font-size: 10px; color: #8d927f; }
.notice-list { border-top: 1px solid #e8ebe4; }
.notice { display: grid; grid-template-columns: 52px 72px 1fr 18px; align-items: center; gap: 10px; padding: 17px 0; border-bottom: 1px solid #e8ebe4; font-size: 11px; }
.notice time { color: #969b8d; font-size: 10px; }
.notice-type { background: var(--sage); color: var(--green); text-align: center; padding: 3px 5px; font-size: 9px; }
.notice b { font-weight: 500; }
.notice-arrow { color: #9aaa91; }
.all-link { display: block; text-align: right; font-size: 11px; color: var(--green); padding-top: 20px; font-weight: 700; }
.kids-section { background: #f2f0e5; }
.kids-inner { display: grid; grid-template-columns: .8fr 1.2fr; gap: 7%; align-items: center; }
.kids-inner h2 { color: var(--green-dark); font-size: 31px; line-height: 1.65; margin: 0 0 14px; }
.kids-inner p:not(.eyebrow) { color: var(--muted); font-size: 12px; margin-bottom: 24px; }
.kids-photo { min-height: 330px; background: url("https://images.unsplash.com/photo-1503454537195-1dc7d1f0f9f4?auto=format&fit=crop&w=1000&q=80") center/cover; }
.memory-grid { display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 16px; }
.memory-card { height: 230px; background-size: cover; background-position: center; display: flex; flex-direction: column; justify-content: end; padding: 20px; color: white; position: relative; overflow: hidden; }
.memory-card::before { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg,rgba(20,35,24,.7),transparent 75%); }
.memory-card span,.memory-card small { position: relative; }
.memory-card span { font-size: 17px; font-weight: 700; }
.memory-card small { font-size: 8px; letter-spacing: .15em; }
.memory-one { background-image: url("https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=80"); }
.memory-two { background-image: url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80"); }
.memory-three { background-image: url("https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80"); }
.image-caption { color: #9a9d94; font-size: 9px; text-align: right; margin-top: 10px; }
.voices-section { background: #f8f7f1; }
.voice-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }
.voice-card { background: white; padding: 22px; display: flex; gap: 14px; min-height: 145px; }
.avatar { flex: 0 0 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: #dce6d7; color: var(--green); font-weight: 700; }
.avatar-yellow { background: #f0e7cc; color: #9b8350; }
.avatar-blue { background: #dce7e8; color: #607d7c; }
.voice-meta { color: #969b8d; font-size: 9px; margin: 0 0 5px; }
.voice-card p:not(.voice-meta) { font-size: 11px; line-height: 1.9; margin: 0 0 7px; }
.voice-card small { color: #a2a69c; font-size: 8px; }
.voice-form { margin-top: 35px; padding: 27px; background: white; }
.voice-form h3 { margin: 0; color: var(--green-dark); font-size: 16px; }
.voice-form > p { color: #999f93; font-size: 10px; margin: 5px 0 15px; }
.form-row { display: grid; grid-template-columns: .7fr 1.6fr auto; gap: 10px; align-items: stretch; }
input, textarea { border: 1px solid #e0e5dc; padding: 12px; font: inherit; font-size: 11px; resize: vertical; min-width: 0; }
input:focus, textarea:focus { outline: 1px solid #8ea186; }
.new-voices { margin-top: 10px; font-size: 11px; color: var(--green); }
.site-footer { background: var(--green-dark); color: #f4f2e9; padding: 48px 0 25px; }
.footer-inner { text-align: center; }
.footer-brand { justify-content: center; color: white; }
.footer-brand small { color: #bdc8b8; }
.footer-inner > p { font-size: 12px; color: #d2d9cc; margin: 15px 0 25px; }
.footer-links { display: flex; justify-content: center; gap: 25px; font-size: 10px; color: #d2d9cc; }
.copyright { display: block; margin-top: 35px; color: #aebba9; font-size: 9px; }
@media (max-width: 760px) {
  .site-header { height: 72px; padding: 0 5%; }
  .brand strong { font-size: 17px; }
  .menu-toggle { display: block; }
  .main-nav { display: none; position: absolute; top: 72px; left: 0; right: 0; background: white; padding: 16px 6% 22px; flex-direction: column; gap: 13px; box-shadow: 0 12px 18px #243b2812; }
  .main-nav.open { display: flex; }
  .hero { min-height: 510px; background-position: 58% center; }
  .hero-content { width: 86%; }
  .hero-note { display: none; }
  .quick-links { grid-template-columns: repeat(2,1fr); margin-top: -20px; }
  .quick-links a { border-bottom: 1px solid #edf0e9; }
  .section { padding-top: 70px; padding-bottom: 70px; }
  .section-heading { align-items: start; flex-direction: column; margin-bottom: 25px; }
  .about-grid,.event-layout,.kids-inner { grid-template-columns: 1fr; gap: 25px; }
  .about-photo { min-height: 260px; }
  .card-grid,.voice-grid { grid-template-columns: 1fr; }
  .card-image { height: 220px; }
  .kids-photo { min-height: 240px; grid-row: 1; }
  .memory-grid { grid-template-columns: 1fr 1fr; }
  .memory-card:first-child { grid-column: span 2; }
  .form-row { grid-template-columns: 1fr; }
  .notice { grid-template-columns: 45px 65px 1fr 14px; gap: 6px; }
}


/* Gallery UI（授業テーマ：Gallery） */
.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
.gallery-item { padding: 0; border: 0; background: white; text-align: left; cursor: pointer; overflow: hidden; color: var(--green-dark); box-shadow: 0 5px 18px #263b2410; }
.gallery-item img { display: block; width: 100%; height: 190px; object-fit: cover; transition: transform .35s; }
.gallery-item:hover img { transform: scale(1.045); }
.gallery-item span { display: block; padding: 10px 13px; font-size: 11px; font-weight: 600; }
.gallery-modal { position: fixed; inset: 0; z-index: 100; display: none; align-items: center; justify-content: center; padding: 55px 70px; background: rgba(20, 29, 22, .94); }
.gallery-modal.open { display: flex; }
.gallery-modal figure { margin: 0; max-width: min(100%, 1050px); text-align: center; }
.gallery-modal img { display: block; max-width: 100%; max-height: 75vh; object-fit: contain; margin: auto; box-shadow: 0 15px 50px #0005; }
.gallery-modal figcaption { color: #fff; font-size: 12px; padding-top: 14px; }
.gallery-close, .gallery-prev, .gallery-next { position: absolute; border: 0; color: white; background: #ffffff20; cursor: pointer; border-radius: 50%; width: 42px; height: 42px; font-size: 28px; }
.gallery-close { top: 22px; right: 24px; font-size: 30px; }
.gallery-prev { left: 18px; top: 50%; }
.gallery-next { right: 18px; top: 50%; }
.gallery-close:hover, .gallery-prev:hover, .gallery-next:hover { background: #ffffff40; }
@media (max-width: 760px) {
  .gallery-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .gallery-item img { height: 135px; }
  .gallery-modal { padding: 60px 42px; }
  .gallery-prev { left: 5px; }
  .gallery-next { right: 5px; }
}
