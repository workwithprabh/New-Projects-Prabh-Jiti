// Makes every image ad: node make.js  (writes the PNGs next to this file)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const A = path.join(__dirname, '../../../video_reels/academy_ai_hiring/assets/');
const uri = f => `data:${{svg:'image/svg+xml',png:'image/png',webp:'image/webp'}[f.split('.').pop()]};base64,${fs.readFileSync(A+f).toString('base64')}`;
const img = (f, h) => `<img src="${uri(f)}" style="height:${h}px">`;

// Facts come from the live academy pages. Change them there first.
const FEE = '₹35,000', PART = '₹11,667 x 3 months';
const PARTNERS = k => `<div class="logos">${[
  img('partners/accenture.svg', 50*k), img('partners/cognizant.svg', 46*k), img('partners/genpact.png', 68*k),
  img('partners/concentrix.svg', 38*k), img('partners/wns.png', 66*k), `<b style="font-size:${31*k}px">Teleperformance</b>`,
].map(x => `<span>${x}</span>`).join('')}</div>`;
const BRANDS = `<div class="logos">${[['hyundai.svg',34],['tata-motors.svg',32],['mahindra.svg',34],['myntra.svg',54],['zepto.svg',48],['fortis.svg',56]]
  .map(([f, h]) => `<span>${img('brands/'+f, h)}</span>`).join('')}</div>`;
const tools = (...t) => t.map(x => img(`tools/${x}.svg`, 62)).join('');
const RUNS = tall => `<div class="runs"><h3>Taught live by Jiti. She runs marketing for</h3>${tall ? BRANDS : `<div>${[['hyundai.svg',29],['tata-motors.svg',27],['mahindra.svg',27],['fortis.svg',54]]
  .map(([f, h]) => img('brands/'+f, h)).join('')}</div>`}</div>`;
const list = a => `<ul>${a.map(([b, t]) => `<li><b>${b}</b>${t ? `<i>${t}</i>` : ''}</li>`).join('')}</ul>`;
const cta = `<div class="btn">Register for demo <em>₹299</em></div>`;
const small = 'Job assistance, not a job guarantee. Each company decides who it hires.';

const poster = (h, who, lead) => ({ w: 1080, h, html: `
  <div class="poster ${h > 1500 ? 'tall' : ''}">
    <div class="top"><div class="txt"><p class="name">Jiti AI Academy</p>${who ? `<p class="who">${who}</p>` : ''}
      <h1>Digital<br>Marketing<br><u>+&nbsp;AI</u> Course</h1></div><div class="photo" style="background-image:url(${uri('jiti.webp')})"></div></div>
    <div class="job">with Job Assistance</div>
    ${RUNS(h > 1500)}
    <div class="facts"><span><b>3 months</b>live on Google Meet</span><span><b>Sat and Sun</b>every class recorded</span><span><b>10 students</b>in a batch</span></div>
    <div class="white"><h3>Our hiring partners</h3>${PARTNERS(1)}<p class="small">${small}</p></div>
    <div class="fee"><div><p>Course fee</p><strong>${FEE}</strong><p>or ${PART}</p></div><div>${cta}<p class="when">Saturday, 12 noon, live with Jiti</p></div></div>
  </div>` });
const card = (cls, html) => ({ w: 1080, h: 1080, html: `<div class="card ${cls}">${html}</div>` });
const offer = who => card('dark offer', `<div class="top"><div class="txt"><p class="name">Jiti AI Academy</p>${who ? `<p class="who">${who}</p>` : ''}
    <h1>Digital<br>Marketing<br><u>+&nbsp;AI</u> Course</h1></div><div class="photo" style="background-image:url(${uri('jiti.webp')})"></div></div>
    <div class="job">with Job Assistance</div><div class="feeline"><span>3 months, live<br>on weekends</span><span class="r">Course fee<strong>${FEE}</strong></span></div>`);
const partners = card('light', `<h2>Our hiring partners</h2>${PARTNERS(1.6)}<p class="note">They recruit in Delhi NCR and Hyderabad, mostly for ad support roles.</p><p class="small">${small}</p>`);
const fee = card('gold', `<p class="lab">Course fee</p><strong class="big">${FEE}</strong><p class="or">or ${PART}</p>
    <p class="line">Full refund in the first week if the course isn't right.</p>${cta}<p class="when">Saturday, 12 noon, live on Google Meet.<br>The ₹299 comes off the fee if you join.</p>`);

const ads = {
  'career-static-4x5': poster(1350), 'career-static-9x16': poster(1920),
  'parents-static-4x5': poster(1350, 'For your son or daughter'), 'parents-static-9x16': poster(1920, 'For your son or daughter'),
  'career-carousel-1': offer(), 'career-carousel-2': partners,
  'career-carousel-3': card('dark', `<h2>What you will learn</h2>${list([['Meta and Google ads', tools('meta', 'google-ads')], ['WhatsApp and Analytics', tools('whatsapp', 'google-analytics')], ['Reels and creatives', tools('canva')],
    ['AI for daily work', tools('chatgpt', 'claude', 'gemini')], ['Automation, no coding', tools('zapier', 'pabbly')]])}`),
  'career-carousel-4': card('light', `<h2>Job assistance you get</h2>${list([['CV building'], ['Mock interviews'], ['LinkedIn optimisation'], ['Profile shared with hiring partners'], ['WhatsApp job community']])}<p class="small">${small}</p>`),
  'career-carousel-5': fee,
  'parents-carousel-1': offer('For your son or daughter'), 'parents-carousel-2': partners,
  'parents-carousel-3': card('dark teacher', `<div class="photo" style="background-image:url(${uri('jiti.webp')})"></div><div class="t"><h2>Taught live by Jiteshwari Jain</h2><p>IIM Visakhapatnam alumna<br>7+ years in digital marketing<br>Trained teams at IRCTC and HCLTech</p></div><div class="run"><h3>She runs marketing for</h3>${BRANDS}</div>`),
  'parents-carousel-4': card('light', `<h2>What your child gets</h2>${list([['Only 10 students a batch'], ['Live classes on Saturday and Sunday'], ['Every class recorded'], ['CV building and mock interviews'], ['Profile shared with hiring partners']])}<p class="small">${small}</p>`),
  'parents-carousel-5': fee,
};

const css = `*{box-sizing:border-box;margin:0;padding:0}body{font-family:"Plus Jakarta Sans",sans-serif;color:#0F0F0F;-webkit-font-smoothing:antialiased}
u,em,i{text-decoration:none;font-style:normal}h1,h2,h3,b,strong{font-weight:800;letter-spacing:-.02em}
.poster{width:1080px;height:100vh;background:#0F0F0F;color:#fff;display:flex;flex-direction:column}
.top{display:flex;flex:1;min-height:0}.txt{flex:1;padding:40px 0 20px 60px}.name{font-size:34px;font-weight:700}.who{display:inline-block;margin-top:10px;font-size:32px;font-weight:700;color:#FFC527}
h1{font-size:90px;line-height:1.02;margin-top:20px;letter-spacing:-.035em}h1 u{color:#FFC527}
.photo{width:430px;background-size:cover;background-position:46% 18%}
.job{background:#FFC527;color:#0F0F0F;font-size:72px;font-weight:800;letter-spacing:-.03em;padding:8px 60px 16px;line-height:1.1}
.facts{display:flex;justify-content:space-between;padding:20px 60px 22px;font-size:25px;font-weight:500;color:#D6D6D6}.facts b{display:block;font-size:38px;color:#fff}
.runs{background:#fff;color:#0F0F0F;padding:24px 60px 26px}.runs h3{font-size:39px}.runs>div:not(.logos){display:flex;justify-content:space-between;align-items:center;margin-top:18px}
.white{background:#fff;color:#0F0F0F;padding:24px 60px 20px}h3{font-size:34px}
.logos{display:grid;grid-template-columns:repeat(3,1fr);row-gap:20px;column-gap:56px;align-items:center;margin:18px 0 14px}.logos span{display:flex;align-items:center}.logos img{max-width:100%;object-fit:contain}.logos b{font-weight:800}
.small{font-size:22px;font-weight:500;color:#4A4A4A}
.fee{background:#FFC527;color:#0F0F0F;display:flex;justify-content:space-between;align-items:center;padding:22px 60px 28px}.fee p{font-size:28px;font-weight:700}.fee strong{display:block;font-size:104px;line-height:1.05;letter-spacing:-.045em}
.btn{background:#0F0F0F;color:#fff;font-size:36px;font-weight:800;padding:26px 34px;border-radius:14px;white-space:nowrap;display:inline-block}.btn em{color:#FFC527}.fee .when{font-size:23px;margin-top:14px;text-align:center;font-weight:600}
.tall .txt{padding-top:140px}.tall .runs{padding:36px 60px 40px}.who~h1{font-size:84px}.tall h1{font-size:100px}.tall .photo{width:470px}.tall .job{font-size:86px}.tall .facts{padding:40px 60px}.tall .white{padding:36px 60px 30px}.tall .logos{row-gap:36px;margin:30px 0 26px}.tall .fee{padding:36px 60px 130px}
.card{width:1080px;height:1080px;padding:80px 76px;display:flex;flex-direction:column}.dark{background:#0F0F0F;color:#fff}.light{background:#fff}.gold{background:#FFC527}
.offer{padding:0}.offer .txt{padding-left:60px}.offer .txt h1{font-size:104px;margin-top:44px}.offer .photo{width:415px}.feeline{display:flex;justify-content:space-between;align-items:center;padding:34px 60px 44px;font-size:36px;font-weight:700;line-height:1.3}.feeline .r{text-align:right;color:#FFC527;font-size:30px;line-height:1.1}.feeline strong{display:block;font-size:92px;letter-spacing:-.045em;line-height:1.05}
h2{font-size:84px;line-height:1.05;letter-spacing:-.035em}ul{list-style:none;margin-top:50px;flex:1;display:flex;flex-direction:column;justify-content:space-between}li{display:flex;justify-content:space-between;align-items:center;font-size:44px;line-height:1.2;border-top:3px solid #ddd;padding-top:28px;padding-bottom:20px}.dark li{border-color:#3a3a3a}li b{font-weight:700}li i{display:flex;gap:16px}li i img{background:#fff;border-radius:12px;padding:9px;width:62px;object-fit:contain}
.light .small{margin-top:auto;font-size:26px;padding-top:24px}.light>.logos{grid-template-columns:repeat(2,1fr);row-gap:80px;margin:84px 0 76px}.note{font-size:40px;font-weight:600;line-height:1.35}
.gold{justify-content:space-between}.lab{font-size:52px;font-weight:700}.big{font-size:226px;line-height:.95;letter-spacing:-.06em;margin-left:-8px}.or{font-size:56px;font-weight:800;letter-spacing:-.02em}.line{font-size:38px;font-weight:600;border-top:3px solid #0F0F0F;padding-top:34px;margin-top:20px}.gold .btn{font-size:62px;padding:36px;text-align:center;border-radius:18px}.gold .when{font-size:33px;font-weight:600;line-height:1.4}
.teacher{padding:0;display:grid;grid-template-columns:450px 1fr;grid-template-rows:1fr auto}.teacher .photo{width:auto}.teacher .t{padding:70px 50px 40px}.teacher h2{font-size:72px}.teacher p{font-size:36px;font-weight:600;line-height:1.5;margin-top:36px}.run{grid-column:1/3;background:#fff;color:#0F0F0F;padding:40px 60px 34px}.run .logos{row-gap:36px;margin-top:34px}`;

(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  for (const [name, a] of Object.entries(ads)) {
    await p.setViewportSize({ width: a.w, height: a.h });
    await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet"><style>${css}</style>${a.html}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    // Fails instead of saving a picture with text cut off or the wrong font.
    const bad = await p.evaluate(() => [document.fonts.check('800 40px "Plus Jakarta Sans"') && document.fonts.size > 0 ? '' : 'font missing',
      document.documentElement.scrollHeight > innerHeight || document.documentElement.scrollWidth > innerWidth ? 'too big for the page' : '',
      ...[...document.querySelectorAll('.top .txt,.t,.card,.btn')].filter(e => e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2).map(e => 'cut off: ' + e.className)].filter(Boolean));
    if (bad.length) { console.error(name, bad); process.exitCode = 1; }
    await p.screenshot({ path: path.join(__dirname, name + '.png') });
  }
  await b.close();
})();
