 :root {
  --black: #090909;
  --panel: #121212;
  --panel-soft: #191919;
  --gold: #e8bd43;
  --gold-light: #f5d77f;
  --white: #f7f5ef;
  --muted: #a7a39a;
  --line: rgba(255,255,255,.13);
  --max: 1160px;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 90px; }
body { margin: 0; background: var(--black); color: var(--white); font-family: "DM Sans", sans-serif; line-height: 1.65; }
a { color: inherit; text-decoration: none; }
button { font: inherit; }
.site-header { height: 82px; padding: 0 max(5vw, calc((100vw - var(--max))/2)); display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--line); background: rgba(9,9,9,.96); position: sticky; top: 0; z-index: 20; }
.brand { display: inline-flex; align-items: center; gap: 11px; }
.brand-mark { width: 43px; height: 43px; border: 1.5px solid var(--gold); border-radius: 50%; display: grid; place-items: center; color: var(--gold); font: 700 24px "Space Grotesk"; position: relative; }
.brand-mark span { font-size: 9px; position: absolute; right: 5px; top: 4px; }
.brand-name { font: 700 14px "Space Grotesk"; letter-spacing: .12em; line-height: 1.2; }
.brand-name small { display: block; color: var(--gold); font-size: 10px; letter-spacing: .34em; margin-top: 4px; }
.nav { display: flex; align-items: center; gap: 34px; font-size: 13px; color: #d5d1c8; }
.nav a:hover, .text-link:hover { color: var(--gold); }
.nav-contact { border: 1px solid var(--gold); color: var(--gold); padding: 9px 17px; border-radius: 3px; }
.menu-toggle { display: none; color: var(--gold); border: 1px solid var(--line); background: transparent; padding: 8px 12px; }
.hero { min-height: 650px; position: relative; overflow: hidden; padding: 100px max(7vw, calc((100vw - var(--max))/2)) 70px; display: flex; align-items: center; border-bottom: 1px solid var(--line); background: radial-gradient(ellipse at 76% 45%, #332810 0, transparent 35%), linear-gradient(110deg,#090909 48%,#15120b 100%); }
.hero-content { max-width: 610px; position: relative; z-index: 2; }
.eyebrow, .section-kicker { color: var(--gold); font-size: 10px; font-weight: 700; letter-spacing: .25em; }
.eyebrow span { display: inline-block; width: 23px; height: 1px; background: var(--gold); vertical-align: middle; margin-right: 8px; }
h1, h2, h3, p { margin-top: 0; }
h1 { font: 700 clamp(54px,8vw,102px)/.98 "Space Grotesk"; letter-spacing: -.07em; margin: 22px 0; }
h1 em { color: var(--gold); font-style: normal; }
.hero-copy { color: #c2beb4; max-width: 490px; font-size: 16px; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 13px; margin-top: 30px; }
.button { display: inline-flex; align-items: center; gap: 18px; padding: 13px 19px; font-size: 12px; font-weight: 700; letter-spacing: .02em; border: 1px solid var(--line); transition: .2s; }
.button:hover { transform: translateY(-2px); }
.button-gold { background: var(--gold); color: #17130a; border-color: var(--gold); }
.button-gold:hover { background: var(--gold-light); }
.button-outline { color: var(--white); }
.hero-art { position: absolute; width: 430px; height: 430px; right: 9%; top: 50%; transform: translateY(-50%); display: grid; place-items: center; }
.orbit { position: absolute; border: 1px solid rgba(232,189,67,.24); border-radius: 50%; }
.orbit-one { width: 390px; height: 390px; }
.orbit-two { width: 300px; height: 300px; border-style: dashed; }
.spark-symbol { width: 220px; height: 220px; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--gold); color: var(--gold); font: 700 150px/.8 "Space Grotesk"; background: repeating-radial-gradient(circle,#1c1a15 0 4px,#0b0b0b 5px 9px); box-shadow: 0 0 75px #d8a92b24; position: relative; }
.spark-symbol span { position: absolute; font-size: 25px; right: 39px; top: 40px; }
.hero-stamp { position: absolute; right: -5px; bottom: 37px; color: var(--gold-light); font-size: 10px; line-height: 1.9; letter-spacing: .18em; transform: rotate(-8deg); }
.hero-bottom { position: absolute; bottom: 20px; left: max(7vw, calc((100vw - var(--max))/2)); right: max(7vw, calc((100vw - var(--max))/2)); display: flex; justify-content: space-between; color: #77736b; font-size: 9px; letter-spacing: .2em; }
.hero-bottom b { color: var(--gold); }
.section-wrap { max-width: var(--max); margin: auto; padding: 105px 28px; }
.intro-grid, .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 70px; margin-top: 25px; align-items: start; }
h2 { font: 700 clamp(35px,5vw,58px)/1.08 "Space Grotesk"; letter-spacing: -.055em; margin: 0; }
h2 span { color: var(--gold); }
.intro-grid p, .about-grid p { color: var(--muted); font-size: 14px; }
.intro-grid .lead, .about-grid .lead { color: var(--white); font-size: 19px; line-height: 1.5; }
.text-link { color: var(--gold); font-size: 12px; font-weight: 700; display: inline-flex; gap: 20px; margin-top: 12px; }
.section-heading { display: flex; justify-content: space-between; align-items: end; gap: 25px; margin-bottom: 35px; }
.section-heading h2 { margin-top: 13px; }
.section-heading > p { color: var(--muted); max-width: 310px; font-size: 13px; margin-bottom: 4px; }
.artists { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.artist-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 13px; }
.artist-card { min-height: 235px; position: relative; overflow: hidden; padding: 20px; border: 1px solid var(--line); background: linear-gradient(145deg,#1b1b1b,#0e0e0e); display: flex; flex-direction: column; justify-content: space-between; }
.artist-card:after { content: ""; position: absolute; width: 180px; height: 180px; border: 1px solid #e8bd4325; border-radius: 50%; right: -60px; top: 20px; box-shadow: 0 0 0 25px #e8bd4308,0 0 0 55px #e8bd4305; }
.artist-featured { background: linear-gradient(140deg,#382b0e,#17130b 70%); }
.artist-number { color: var(--gold); font-size: 10px; letter-spacing: .18em; }
.artist-monogram { position: absolute; right: 35px; top: 45px; color: #e8bd4325; font: 700 75px "Space Grotesk"; }
.artist-info { position: relative; z-index: 1; }
.artist-info h3 { font: 600 22px "Space Grotesk"; margin-bottom: 3px; }
.artist-info p { color: var(--muted); font-size: 11px; margin: 0; }
.card-arrow { position: absolute; right: 20px; bottom: 20px; color: var(--gold); z-index: 2; }
.roster-note, .release-note { color: #77736b; font-size: 11px; margin: 18px 0 0; }
.music { border-bottom: 1px solid var(--line); }
.release-panel { display: grid; grid-template-columns: .8fr 1.2fr; background: #131313; border: 1px solid var(--line); }
.release-art { min-height: 330px; background: radial-gradient(circle at center,#493813,#15120b 58%,#0b0b0b); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; }
.release-disc { width: 205px; height: 205px; border-radius: 50%; display: grid; place-items: center; border: 1px solid #e8bd4388; background: repeating-radial-gradient(circle,#151515 0 4px,#28231a 5px 7px); box-shadow: 0 0 50px #e8bd4318; }
.release-disc span { width: 78px; height: 78px; display: grid; place-items: center; border-radius: 50%; background: var(--gold); color: #17130a; font: 700 17px "Space Grotesk"; }
.release-art small { color: var(--gold); letter-spacing: .2em; font-size: 9px; }
.release-details { padding: 55px; align-self: center; }
.release-details h3 { font: 700 55px "Space Grotesk"; margin: 9px 0 0; }
.release-subtitle { color: var(--gold); letter-spacing: .2em; font-size: 10px; }
.release-details > p:not(.eyebrow):not(.release-subtitle) { color: var(--muted); font-size: 13px; max-width: 440px; margin: 22px 0; }
.about { border-bottom: 1px solid var(--line); }
.about-signature { margin-top: 27px; color: var(--gold); font: 700 12px "Space Grotesk"; letter-spacing: .2em; }
.about-signature b { padding: 0 8px; }
.contact-box { background: linear-gradient(110deg,#211b0d,#111 70%); border: 1px solid #6a5525; padding: 55px; display: grid; grid-template-columns: 1.1fr .9fr; gap: 50px; }
.contact-box h2 { margin: 14px 0; }
.contact-box p { color: var(--muted); font-size: 13px; max-width: 450px; }
.contact-side { border-left: 1px solid #6a552555; padding: 15px 0 15px 35px; align-self: center; }
.contact-side .contact-label { color: var(--gold); font-size: 9px; letter-spacing: .2em; }
.contact-side h3 { font: 600 22px "Space Grotesk"; margin: 8px 0; }
.contact-side .contact-hint { font-size: 11px; margin-top: 25px; }
.footer { border-top: 1px solid var(--line); padding: 27px max(5vw, calc((100vw - var(--max))/2)); display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
.footer > p { color: var(--gold); font-size: 10px; letter-spacing: .2em; margin: 0; }
.footer > small { color: #77736b; font-size: 10px; }
@media (max-width: 800px) {
  .hero { min-height: 670px; padding-top: 75px; align-items: flex-start; }
  .hero-art { width: 290px; height: 290px; right: 5%; top: auto; bottom: 65px; transform: none; opacity: .65; }
  .orbit-one { width: 270px; height: 270px; } .orbit-two { width: 210px; height: 210px; }
  .spark-symbol { width: 155px; height: 155px; font-size: 105px; }
  .intro-grid, .about-grid { gap: 30px; }
  .artist-grid { grid-template-columns: repeat(2,1fr); }
  .release-details { padding: 35px; }
}
@media (max-width: 600px) {
  .site-header { height: 70px; padding: 0 18px; }
  .menu-toggle { display: block; }
  .nav { display: none; position: absolute; top: 70px; left: 0; right: 0; padding: 20px; background: #111; border-bottom: 1px solid var(--line); flex-direction: column; align-items: stretch; gap: 15px; }
  .nav.open { display: flex; }
  .nav-contact { text-align: center; }
  .hero { min-height: 700px; padding: 75px 23px 70px; }
  h1 { font-size: clamp(53px,15vw,78px); }
  .hero-copy { font-size: 14px; }
  .hero-art { right: 0; bottom: 48px; }
  .hero-bottom { left: 23px; right: 23px; font-size: 7px; }
  .section-wrap { padding: 75px 22px; }
  .intro-grid, .about-grid, .release-panel, .contact-box { grid-template-columns: 1fr; }
  .intro-grid { gap: 25px; }
  .section-heading { display: block; }
  .section-heading > p { margin-top: 15px; }
  .artist-grid { grid-template-columns: 1fr 1fr; gap: 9px; }
  .artist-card { min-height: 190px; padding: 14px; }
  .artist-info h3 { font-size: 17px; }
  .artist-monogram { font-size: 55px; right: 18px; }
  .release-art { min-height: 260px; }
  .release-details { padding: 28px 23px; }
  .release-details h3 { font-size: 45px; }
  .contact-box { padding: 30px 23px; gap: 25px; }
  .contact-side { border-left: 0; border-top: 1px solid #6a552555; padding: 25px 0 0; }
  .footer { padding: 25px 22px; }
}

