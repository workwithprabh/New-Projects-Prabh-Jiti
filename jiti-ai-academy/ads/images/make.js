// Makes every image ad: node make.js  (writes the PNGs next to this file)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const A = path.join(__dirname, '../../../video_reels/academy_ai_hiring/assets/');
const uri = f => `data:${{svg:'image/svg+xml',png:'image/png',webp:'image/webp'}[f.split('.').pop()]};base64,${fs.readFileSync(A+f).toString('base64')}`;
const img = (f, h) => `<img src="${uri(f)}" style="height:${h}px">`;

// Facts come from the live academy pages. Change them there first.
// ₹40,000 is the plan with job assistance: every course static says "with Job Assistance", so never put the ₹30,000 plan here.
const FEE = '₹40,000', PART = '3 payments of about ₹13,333';
const PARTNERS = k => `<div class="logos">${[
  img('partners/accenture.svg', 50*k), img('partners/cognizant.svg', 46*k), img('partners/genpact.png', 68*k),
  img('partners/concentrix.svg', 38*k), img('partners/wns.png', 66*k), `<b style="font-size:${31*k}px">Teleperformance</b>`,
].map(x => `<span>${x}</span>`).join('')}</div>`;
const BRANDS = `<div class="logos">${[['hyundai.svg',34],['tata-motors.svg',32],['mahindra.svg',34],['myntra.svg',54],['zepto.svg',48],['fortis.svg',56]]
  .map(([f, h]) => `<span>${img('brands/'+f, h)}</span>`).join('')}</div>`;
const tools = (...t) => t.map(x => img(`tools/${x}.svg`, 62)).join('');
const row = a => `<div class="row">${a.map(([f, h]) => img(f, h)).join('')}</div>`;
const HIRING = row([['partners/accenture.svg',50],['partners/cognizant.svg',43],['partners/genpact.png',70],['partners/wns.png',60]]);
const BRANDROW = row([['brands/hyundai.svg',25],['brands/tata-motors.svg',23],['brands/fortis.svg',48]]);
const list = a => `<ul>${a.map(([b, t]) => `<li><b>${b}</b>${t ? `<i>${t}</i>` : ''}</li>`).join('')}</ul>`;
const cta = `<div class="btn">Register for demo <em>₹299</em></div>`;
const small = 'Job assistance, not a job guarantee. Each company decides who it hires.';

// Order = the viewer's questions: what is it, will I get a job, can I trust them, how much, what now.
// Gold stops the scroll, white holds the proof, black is the action. Keep it to these (user, 26 Dec 2026: not cluttered).
const BUTTON = '<div class="btn">Register for<br><em>₹299 demo</em></div>';
const WHEN = '3 months, live weekend classes';
const FEEROW = `<div class="fee"><div><strong>${FEE}</strong><p>course fee, or 3 payments of about ₹13,333</p></div>${BUTTON}</div>`;
// Lime and lavender for the young audience, gold for parents (user, 27 Dec 2026).
const AI = `<div class="ai"><b>${tools('claude')}Claude</b><b>${tools('chatgpt')}ChatGPT</b></div>`;
// Tall: everything a buyer needs ends above the bottom 35%, where Reels puts its caption and buttons. Only the teacher strip sits lower.
const poster = (colour, parents) => h => {
  const teacher = `<div class="teach"><div class="face" style="background-image:url(${uri('jiti.webp')})"></div><div><h3>${parents ? 'Their' : 'Your'} teacher Jiti runs marketing for</h3>${BRANDROW}</div></div>`;
  return { w: 1080, h, html: `<div class="custom offer3 ${colour} ${tall(h)}">
    <div class="names"><p class="name">Jiti AI Academy</p>${parents ? '<p class="name">For your son or daughter</p>' : ''}</div>
    <div><h1>Digital Marketing<br>+&nbsp;AI Course</h1>${AI}</div>
    <div class="line2"><p class="with">with Job Assistance</p><p>3 months, live on weekends<br>Only 10 students a batch</p></div>
    <div class="proof"><h3>Our hiring partners</h3>${HIRING}</div>
    ${h > 1500 ? FEEROW + teacher : teacher + FEEROW}</div>` };
};
const tall = h => h > 1500 ? 'tall' : '';
// Every static carries: course, job assistance, hiring partner logos, fee, button, academy name (user's list, 27 Dec 2026).
const FACE = `<div class="face" style="background-image:url(${uri('jiti.webp')})"></div>`;
// Common questions, never presented as a real student's chat. No WhatsApp logo.
const chat = h => ({ w: 1080, h, html: `<div class="poster chat ${tall(h)}">
    <div class="head">${FACE}<div><p class="name">Jiti AI Academy</p><h1>Digital Marketing +&nbsp;AI Course</h1><p class="with">with Job Assistance</p></div></div>
    <div class="talk"><p class="q">Experience nahi hai. Chalega?</p><p class="a"><b>Haan.</b> Zero se shuru karte hain.</p>
      <p class="q">Job dhoondhne mein help milegi?</p><div class="a"><p><b>Haan.</b> In hiring partners ke saath interview schedule karte hain:</p><div class="logobox">${HIRING}</div></div></div>
    ${FEEROW}</div>` });
const words = h => ({ w: 1080, h, html: `<div class="poster words ${tall(h)}">
    <div><p class="name">Jiti AI Academy</p><h1>Digital Marketing +&nbsp;AI Course</h1><div class="line2"><p class="with">with Job Assistance</p><p>${WHEN}</p></div></div>
    <div><p class="was">₹40,000 ka course.</p><p class="now">Pehle <em>₹299</em><br>mein demo dekho.</p></div>
    <div class="proof"><h3>Our hiring partners</h3>${HIRING}</div>
    <div class="foot">${FACE}<p>Join karo, toh ₹299<br>fees mein adjust.</p>${BUTTON}</div></div>` });
// Custom course (page /custom/): sells the choice, AI and digital marketing only. No hiring partners, no job assistance (27 Dec 2026).
// The ticked skill and the three topics must fit the ₹6,000 level (2 classes) in becarrot-website/academy/README.md.
// Tall: headline, list and price end above the bottom 35%, where Reels puts its caption and buttons. Only the teacher strip sits lower.
const TEACHER = `<div class="teach">${FACE}<div><h3>Learn from Jiti. She runs marketing for</h3>${BRANDROW}</div></div>`;
const FROM = `<div class="fee"><div><strong><small>From</small>₹6,000</strong><p>for 2 live, one-to-one classes, 1 hour each</p></div><div class="btn">Customise<br><em>my course</em></div></div>`;
const custom = (cls, title, middle) => h => ({ w: 1080, h, html: `<div class="custom ${cls} ${tall(h)}"><div class="names"><p class="name">Jiti AI Academy</p><p class="for">For students, professionals,<br>freelancers and business owners</p></div><div><h1>${title}</h1>${AI}</div>${middle}${h > 1500 ? FROM + TEACHER : TEACHER + FROM}</div>` });
const TICKED = ['Posts and captions'];
const menu = custom('menu', 'Choose the <u>AI and digital marketing</u> skills you want. Pay&nbsp;only for those.', `<div class="sheet"><h3>AI + Digital Marketing skills</h3><div class="skills">${
  ['Office work with AI', 'Posts and captions', 'Meta Ads', 'Google Ads', 'Video editing', 'Landing pages', 'SEO', 'Reports and analytics', 'WhatsApp automation', 'Connect AI to your tools']
    .map(x => `<span class="${TICKED.includes(x) ? 'on' : ''}"><i>${TICKED.includes(x) ? '<svg viewBox="0 0 24 24" fill="none" stroke="#0F0F0F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>' : ''}</i>${x}</span>`).join('')}</div></div>`);
const mine = custom('mine', 'Your own AI&nbsp;+&nbsp;Digital<br>Marketing course.<br>You choose the topics.', `<div class="paper"><h3>My course</h3><ol><li>1. Plan a month of posts</li><li>2. Design them in Canva</li><li>3. Write captions with AI</li></ol></div>`);
const both = (name, make) => ({ [`${name}-1x1`]: make(1080), [`${name}-9x16`]: make(1920) });
const card = (cls, html) => ({ w: 1080, h: 1080, html: `<div class="card ${cls}">${html}</div>` });
const offer = who => card('dark offer', `<div class="top"><div class="txt"><p class="name">Jiti AI Academy</p>${who ? `<p class="who">${who}</p>` : ''}
    <h1>Digital<br>Marketing<br><u>+&nbsp;AI</u> Course</h1></div><div class="photo" style="background-image:url(${uri('jiti.webp')})"></div></div>
    <div class="job">with Job Assistance</div><div class="feeline"><span>3 months, live<br>on weekends</span><span class="r">Course fee<strong>${FEE}</strong></span></div>`);
const partners = card('light', `<h2>Our hiring partners</h2>${PARTNERS(1.6)}<p class="note">They recruit in Delhi NCR and Hyderabad, mostly for ad support roles.</p><p class="small">${small}</p>`);
const fee = card('gold', `<p class="lab">Course fee</p><strong class="big">${FEE}</strong><p class="or">or ${PART}</p>
    <p class="line">Full refund in the first week if the course isn't right.</p>${cta}<p class="when">Saturday, 12 noon, live on Google Meet.<br>The ₹299 comes off the fee if you join.</p>`);

const ads = {
  ...both('career-offer-lime', poster('lime')), ...both('career-offer-lavender', poster('lavender')), ...both('parents-offer', poster('', true)), ...both('career-chat', chat), ...both('career-299', words), ...both('custom-skills', menu), ...both('custom-topics', mine),
  'career-carousel-1': offer(), 'career-carousel-2': partners,
  'career-carousel-3': card('dark', `<h2>What you will learn</h2>${list([['Meta and Google ads', tools('meta', 'google-ads')], ['WhatsApp and Analytics', tools('whatsapp', 'google-analytics')], ['Reels and creatives', tools('canva')],
    ['AI for daily work', tools('chatgpt', 'claude', 'gemini')], ['Automation, no coding', tools('zapier', 'pabbly')]])}`),
  'career-carousel-4': card('light', `<h2>Job assistance you get</h2>${list([['CV building'], ['Mock interviews'], ['LinkedIn optimisation'], ['Interviews with hiring partners'], ['WhatsApp job community']])}<p class="small">${small}</p>`),
  'career-carousel-5': fee,
  'parents-carousel-1': offer('For your son or daughter'), 'parents-carousel-2': partners,
  'parents-carousel-3': card('dark teacher', `<div class="photo" style="background-image:url(${uri('jiti.webp')})"></div><div class="t"><h2>Taught live by Jiteshwari Jain</h2><p>IIM Visakhapatnam alumna<br>7+ years in digital marketing<br>Trained teams at IRCTC and HCLTech</p></div><div class="run"><h3>She runs marketing for</h3>${BRANDS}</div>`),
  'parents-carousel-4': card('light', `<h2>What your child gets</h2>${list([['Only 10 students a batch'], ['Live classes on Saturday and Sunday'], ['Every class recorded'], ['CV building and mock interviews'], ['Interviews with hiring partners']])}<p class="small">${small}</p>`),
  'parents-carousel-5': fee,
};

const css = `*{box-sizing:border-box;margin:0;padding:0}body{font-family:"Plus Jakarta Sans",sans-serif;color:#0F0F0F;-webkit-font-smoothing:antialiased}
u,em,i{text-decoration:none;font-style:normal}h1,h2,h3,b,strong{font-weight:800;letter-spacing:-.02em}
.poster{height:100vh;background:#FFC527;color:#0F0F0F;display:flex;flex-direction:column;justify-content:space-between;padding:44px 60px 46px}.poster .name{font-size:29px}.poster h1{font-size:102px;margin-top:-4px;line-height:1;white-space:nowrap}
.with{align-self:flex-start;background:#0F0F0F;color:#fff;font-size:54px;font-weight:800;letter-spacing:-.03em;padding:7px 24px 14px;white-space:nowrap}
.proof{background:#fff;color:#0F0F0F;border-radius:26px;padding:28px 40px 28px}.poster .btn{background:#0F0F0F;color:#fff}.poster .btn em{color:#FFC527}
.proof h3{font-size:34px}.row{display:flex;justify-content:space-between;align-items:center;margin-top:20px}
.jiti{display:flex;align-items:center;gap:32px;border-top:2px solid #E4E4E4;margin-top:22px;padding-top:22px}.jiti>div:last-child{flex:1}.jiti .row{margin-top:16px}
.face{flex:none;width:138px;height:138px;border-radius:50%;border:5px solid #FFC527;background-size:320px;background-position:-102px -85px}
.poster.tall{padding:236px 64px 300px}.tall .name{font-size:34px}.poster.tall h1{font-size:114px}.tall .with{font-size:64px;padding:12px 28px 20px}.tall .proof{padding:44px 44px 42px}.tall .row{margin-top:32px}.tall .jiti{margin-top:40px;padding-top:36px}.tall .face{width:172px;height:172px;background-size:400px;background-position:-128px -106px}.poster.tall .fee strong{font-size:138px}
.chat{background:#F1EBDD}.chat .head{display:flex;align-items:center;gap:28px}.poster.chat h1,.poster.words h1{font-size:58px;margin-top:6px}.chat .with{display:inline-block;font-size:38px;padding:5px 18px 10px;margin-top:14px}
.talk{display:flex;flex-direction:column;gap:18px}.talk>*{font-size:39px;font-weight:600;line-height:1.28;padding:17px 30px 20px;border-radius:30px}.q{align-self:flex-start;background:#fff;border-bottom-left-radius:6px}.a{align-self:flex-end;background:#FFC527;border-bottom-right-radius:6px}.a b{letter-spacing:0}
div.a{text-wrap:balance;width:880px;padding:22px 26px 26px 30px}.logobox{background:#fff;border-radius:18px;padding:18px 28px;margin-top:18px}.logobox .row{margin-top:0}
.poster.chat.tall h1{font-size:58px}.chat.tall .with{font-size:46px;margin-top:18px}.chat.tall .talk{gap:26px}.chat.tall .talk>*{font-size:45px;padding:24px 34px 28px}.chat.tall div.a{width:920px}.chat.tall .logobox{padding:26px 26px;margin-top:24px}
.words{background:#0F0F0F;color:#fff}.poster.words h1{font-size:67px}.words .with{display:inline-block;background:#FFC527;color:#0F0F0F;font-size:42px;padding:6px 20px 11px;margin-top:16px}
.was{font-size:74px;font-weight:700;letter-spacing:-.03em;line-height:1.1;color:#D0D0D0}.now{font-size:100px;font-weight:800;letter-spacing:-.045em;line-height:1.02;white-space:nowrap}.now em{color:#FFC527;font-size:212px;line-height:.95;letter-spacing:-.06em}
.words .proof{padding:22px 34px 24px}.words .proof h3{font-size:30px}.words .proof .row{margin-top:14px}.foot{display:flex;align-items:center;gap:24px}.foot .face{width:118px;height:118px;background-size:274px;background-position:-87px -73px}.foot p{flex:1;font-size:29px;font-weight:600;line-height:1.32}.poster.words .btn{background:#FFC527;color:#0F0F0F;font-size:40px;line-height:1.2;text-align:center;padding:22px 34px 26px}.poster.words .btn em{color:#0F0F0F}
.words.tall .name{font-size:36px}.poster.words.tall h1{font-size:67px}.words.tall .with{font-size:54px;margin-top:24px}.words.tall .was{font-size:88px}.words.tall .now{font-size:112px}.words.tall .now em{font-size:262px}.words.tall .proof{padding:36px 40px 38px}.words.tall .proof h3{font-size:36px}.words.tall .proof .row{margin-top:26px}.words.tall .foot p{font-size:31px}.words.tall .foot .face{width:138px;height:138px;background-size:320px;background-position:-102px -85px}.cta{text-align:center}.cta p{margin-top:12px;font-size:29px}.line2{display:flex;align-items:center;gap:24px;margin-top:16px;white-space:nowrap}.line2 p:last-child{font-size:33px;font-weight:600}.words .line2 .with{margin-top:0}.tall .line2{display:block}.tall .line2 p:last-child{font-size:42px;margin-top:22px}.cta .btn{display:block}
.chat:not(.tall) .talk{gap:14px}.chat:not(.tall) .talk>*{font-size:37px;padding-top:12px;padding-bottom:15px}.chat:not(.tall) div.a{padding-top:16px;padding-bottom:20px}.chat:not(.tall) .logobox{padding:12px 28px;margin-top:14px}
.proofs{display:flex;flex-direction:column;gap:16px}.proofs .proof{padding:20px 34px 22px}.proofs .proof .row{margin-top:14px}.poster .proofs .jiti{margin-top:0;padding-top:16px;padding-bottom:16px;border:0}.proofs .face{width:120px;height:120px;background-size:279px;background-position:-89px -74px}
.tall .proofs{gap:26px}.tall .proofs .proof{padding:34px 40px 36px}.tall .proofs .proof .row{margin-top:26px}.poster.tall .proofs .jiti{padding-top:28px;padding-bottom:28px}
.poster:not(.words) .fee strong{font-size:116px}.poster.tall:not(.words) .fee strong{font-size:130px}.poster .fee .btn{padding:22px 36px 27px}.words .foot p{font-size:36px}.words.tall .foot p{font-size:38px}
.poster:not(.words) .line2{display:flex;gap:28px;margin-top:0}.poster:not(.words) .line2 p:last-child{font-size:34px;line-height:1.25;font-weight:700;margin:0}.poster.tall:not(.words) .line2 p:last-child{font-size:35px}.poster.tall:not(.words):not(.chat) .with{font-size:55px;padding:12px 24px 19px}.poster:not(.words) .fee p{font-size:32px;margin-top:4px}.poster.tall:not(.words) .fee p{font-size:33px}
.names{display:flex;justify-content:space-between}.poster.lime{background:#C8F23A}.lime .btn em{color:#C8F23A}.lime .face{border-color:#C8F23A}
.poster.lavender{background:#CDBBFF;color:#1D0F47}.lavender .with,.poster.lavender .btn{background:#1D0F47}.lavender .btn em{color:#CDBBFF}.lavender .face{border-color:#CDBBFF}
.top{display:flex;flex:1;min-height:0}.txt{flex:1;padding:40px 0 20px 60px}.name{font-size:34px;font-weight:700}.who{display:inline-block;margin-top:10px;font-size:32px;font-weight:700;color:#FFC527}
h1{font-size:90px;line-height:1.02;margin-top:20px;letter-spacing:-.035em}h1 u{color:#FFC527}
.photo{width:430px;background-size:cover;background-position:46% 18%}
.job{background:#FFC527;color:#0F0F0F;font-size:72px;font-weight:800;letter-spacing:-.03em;padding:8px 60px 16px;line-height:1.1}
h3{font-size:34px}
.logos{display:grid;grid-template-columns:repeat(3,1fr);row-gap:20px;column-gap:56px;align-items:center;margin:18px 0 14px}.logos span{display:flex;align-items:center}.logos img{max-width:100%;object-fit:contain}.logos b{font-weight:800}
.small{font-size:22px;font-weight:500;color:#4A4A4A}
.fee{display:flex;justify-content:space-between;align-items:center}.fee p{font-size:32px;font-weight:700;text-wrap:balance}.fee strong{display:block;font-size:124px;line-height:1.02;letter-spacing:-.055em}.fee .btn{font-size:42px;line-height:1.25;text-align:center;padding:30px 40px 34px}
.btn{background:#0F0F0F;color:#fff;font-size:36px;font-weight:800;padding:26px 34px;border-radius:14px;white-space:nowrap;display:inline-block}.btn em{color:#FFC527}
.card{width:1080px;height:1080px;padding:80px 76px;display:flex;flex-direction:column}.dark{background:#0F0F0F;color:#fff}.light{background:#fff}.gold{background:#FFC527}
.offer{padding:0}.offer .txt{padding-left:60px}.offer .txt h1{font-size:104px;margin-top:44px}.offer .photo{width:415px}.feeline{display:flex;justify-content:space-between;align-items:center;padding:34px 60px 44px;font-size:36px;font-weight:700;line-height:1.3}.feeline .r{text-align:right;color:#FFC527;font-size:30px;line-height:1.1}.feeline strong{display:block;font-size:92px;letter-spacing:-.045em;line-height:1.05}
h2{font-size:84px;line-height:1.05;letter-spacing:-.035em}ul{list-style:none;margin-top:50px;flex:1;display:flex;flex-direction:column;justify-content:space-between}li{display:flex;justify-content:space-between;align-items:center;font-size:44px;line-height:1.2;border-top:3px solid #ddd;padding-top:28px;padding-bottom:20px}.dark li{border-color:#3a3a3a}li b{font-weight:700}li i{display:flex;gap:16px}li i img{background:#fff;border-radius:12px;padding:9px;width:62px;object-fit:contain}
.light .small{margin-top:auto;font-size:26px;padding-top:24px}.light>.logos{grid-template-columns:repeat(2,1fr);row-gap:80px;margin:84px 0 76px}.note{font-size:40px;font-weight:600;line-height:1.35}
.gold{justify-content:space-between}.lab{font-size:52px;font-weight:700}.big{font-size:226px;line-height:.95;letter-spacing:-.06em;margin-left:-8px}.or{font-size:56px;font-weight:800;letter-spacing:-.02em}.line{font-size:38px;font-weight:600;border-top:3px solid #0F0F0F;padding-top:34px;margin-top:20px}.gold .btn{font-size:62px;padding:36px;text-align:center;border-radius:18px}.gold .when{font-size:33px;font-weight:600;line-height:1.4}
.teacher{padding:0;display:grid;grid-template-columns:450px 1fr;grid-template-rows:1fr auto}.teacher .photo{width:auto}.teacher .t{padding:70px 50px 40px}.teacher h2{font-size:72px}.teacher p{font-size:36px;font-weight:600;line-height:1.5;margin-top:36px}.run{grid-column:1/3;background:#fff;color:#0F0F0F;padding:40px 60px 34px}.run .logos{row-gap:36px;margin-top:34px}
.custom{height:100vh;display:flex;flex-direction:column;justify-content:space-between;padding:36px 60px 40px}.custom.tall{padding:240px 64px 480px}.custom .name{font-size:29px}.custom h1{font-size:70px;line-height:1.04;margin:0;letter-spacing:-.04em}.custom.tall h1{font-size:80px}
.menu{background:#0F0F0F;color:#fff}.mine{background:#FFC527}.menu:not(.tall) .sheet h3{display:none}.menu:not(.tall) .skills{margin-top:0}.menu:not(.tall) .sheet{padding:26px 34px}.tall .sheet{padding:30px 34px 36px}.tall .skills{gap:18px 20px;margin-top:22px}
.sheet{background:#fff;color:#0F0F0F;border-radius:26px;padding:20px 34px 24px}.sheet h3{font-size:34px}.skills{display:grid;grid-template-columns:1fr 1fr;gap:10px 20px;margin-top:14px}.skills span{display:flex;align-items:center;gap:16px;font-size:34px;font-weight:600;letter-spacing:-.02em;white-space:nowrap}.skills i{flex:none;width:38px;height:38px;border:3px solid #9A9A9A;border-radius:9px}.skills .on{font-weight:800}.skills .on i{background:#FFC527;border-color:#FFC527}.skills svg{display:block;width:32px;height:32px}
.paper{background:repeating-linear-gradient(#fff 0 78px,#C9D8EA 78px 81px);border-radius:8px;padding:0 50px 0 56px;margin:0 14px;transform:rotate(-1.6deg);box-shadow:0 14px 34px rgba(80,55,0,.28);border-left:0}.paper h3{font-size:40px;line-height:81px}.paper ol{list-style:none}.paper li,.dark .paper li{display:block;border:0;padding:0;font:700 60px/81px Kalam,cursive;color:#1B3F9C}
.teach{display:flex;align-items:center;gap:26px;background:#fff;color:#0F0F0F;border-radius:26px;padding:14px 30px 14px 24px}.teach>div:last-child{flex:1}.teach h3{font-size:30px;white-space:nowrap}.teach .row{margin-top:10px}.tall .teach .row{margin-top:12px}.for{font-size:30px;font-weight:600;line-height:1.25;text-align:right}.tall .teach{padding:20px 30px 20px 24px}.teach .face{width:98px;height:98px;background-size:228px;background-position:-73px -60px}.teach .face{border-color:#FFC527}.teach p{font-size:32px;line-height:1.3;font-weight:600}.teach b{display:block;font-size:38px;line-height:1.2}
.custom .fee p{font-size:30px}.custom .fee strong{font-size:108px;line-height:1.2;margin-top:-14px}.custom .fee small{font-size:36px;letter-spacing:-.01em;margin-right:16px}
.custom:not(.tall){padding:52px 60px 54px}.custom:not(.tall) h1{font-size:67px;line-height:1.03}.custom .for,.custom .name{font-size:30px;line-height:1.2}.custom .names{margin-bottom:-6px}
.custom .skills span{font-size:32px}.custom .skills i{width:34px;height:34px}.custom .skills svg{width:28px;height:28px}.menu:not(.tall) .sheet{padding:26px 36px}.custom.tall .skills{gap:16px 20px}
.custom:not(.tall) .paper{background:repeating-linear-gradient(#fff 0 67px,#C9D8EA 67px 70px);margin:8px 14px}.custom:not(.tall) .paper h3{font-size:36px;line-height:70px}.custom:not(.tall) .paper li{font-size:52px;line-height:70px}.tall .paper{margin:10px 14px}.custom.tall h1{font-size:77px}.ai{display:flex;gap:16px;margin-top:22px}.ai b{display:flex;align-items:center;gap:14px;background:#fff;color:#0F0F0F;border-radius:18px;padding:10px 26px 10px 16px;font-size:36px;letter-spacing:-.02em}.ai img{height:50px!important;width:50px}.tall .ai{margin-top:30px}.tall .ai b{font-size:40px;padding:13px 30px 13px 20px}.tall .ai img{height:56px!important;width:56px}
.custom .teach{padding:16px 36px 16px 26px}.custom .teach .face{width:88px;height:88px;background-size:205px;background-position:-65px -54px;border-width:4px}.custom .teach h3{font-size:28px}.custom .teach .row{margin-top:8px}.custom .teach .row img{zoom:.94}
.custom .fee strong{font-size:104px;line-height:1;margin-top:0}.custom .fee p{font-size:29px;margin-top:12px}.custom .fee .btn{font-size:40px;padding:20px 40px 25px}.menu .fee strong{color:#FFC527}.custom .fee .btn{font-size:42px;padding:20px 42px 26px}.menu .btn{background:#FFC527;color:#0F0F0F}.menu .btn em{color:#0F0F0F}
.menu .ai{margin-top:34px}.mine .ai{margin-top:27px}.tall .ai{margin-top:38px}.custom .for,.custom .name{font-size:27px}.custom:not(.tall) h1{font-size:60px}.custom.tall h1{font-size:72px}
.custom:not(.tall) .skills{gap:8px 20px}.custom:not(.tall) .skills span{font-size:29px}.custom:not(.tall) .skills i{width:30px;height:30px}.custom:not(.tall) .skills svg{width:24px;height:24px}.menu:not(.tall) .sheet{padding:22px 34px}.custom.tall .skills{gap:12px 20px}.custom.tall .skills span{font-size:31px}.tall .sheet h3{font-size:31px}.custom.tall .sheet{padding:24px 34px 28px}
.custom:not(.tall) .paper{background:repeating-linear-gradient(#fff 0 55px,#C9D8EA 55px 58px)}.custom:not(.tall) .paper h3{font-size:31px;line-height:58px}.custom:not(.tall) .paper li{font-size:43px;line-height:58px}
.custom.tall .paper{background:repeating-linear-gradient(#fff 0 67px,#C9D8EA 67px 70px)}.custom.tall .paper h3{font-size:36px;line-height:70px}.custom.tall .paper li{font-size:52px;line-height:70px}
.custom:not(.tall) .teach{padding-top:13px;padding-bottom:13px}.custom .teach .face{width:80px;height:80px;background-size:186px;background-position:-59px -49px}.custom .teach h3{font-size:27px}
.custom .fee strong{font-size:88px}.custom .fee small{font-size:33px}.custom .fee p{font-size:27px;margin-top:10px}.custom .fee .btn{font-size:36px;padding:17px 36px 22px}
.offer3{background:#FFC527;color:#0F0F0F}.offer3.lime{background:#C8F23A}.offer3.lavender{background:#CDBBFF;color:#1D0F47}.custom.offer3:not(.tall) h1{font-size:84px;line-height:1}.custom.offer3.tall h1{font-size:96px;line-height:1}
.offer3 .line2,.offer3.tall .line2{display:flex;align-items:center;gap:26px;margin:0}.offer3 .with{font-size:44px;padding:6px 20px 12px}.offer3 .line2 p:last-child,.offer3.tall .line2 p:last-child{font-size:29px;line-height:1.25;font-weight:700;margin:0}.offer3.tall .with{font-size:47px}
.offer3 .proof{padding:18px 34px 18px}.offer3 .proof h3{font-size:27px}.offer3 .proof .row{margin-top:8px}.offer3 .proof .row img{zoom:.9}.offer3 .names,.offer3.tall .names{margin:0}
.offer3 .fee em{color:#FFC527}.offer3.lime .fee em{color:#C8F23A}.offer3.lavender .fee em{color:#CDBBFF}.offer3 .btn{background:#0F0F0F;color:#fff}.offer3.lavender .btn{background:#1D0F47}.offer3.lime .teach .face{border-color:#C8F23A}.offer3.lavender .teach .face{border-color:#CDBBFF}.offer3:not(.tall) .ai{margin-top:28px}`;

(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  for (const [name, a] of Object.entries(ads).filter(([n]) => n.startsWith(process.argv[2] || ''))) { // node make.js career-offer: only those
    await p.setViewportSize({ width: a.w, height: a.h });
    await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Kalam:wght@700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet"><style>${css}</style>${a.html}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    // Fails instead of saving a picture with text cut off or the wrong font.
    const bad = await p.evaluate(() => [document.fonts.check('800 40px "Plus Jakarta Sans"') && document.fonts.size > 0 ? '' : 'font missing',
      document.documentElement.scrollHeight > innerHeight || document.documentElement.scrollWidth > innerWidth ? 'too big for the page' : '',
      ...[...document.querySelectorAll('.top .txt,.poster,.custom,.t,.card,.btn')].filter(e => e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2).map(e => 'cut off: ' + e.className),
      ...[...document.querySelectorAll('.poster *,.custom *')].filter(e => e.getBoundingClientRect().right > innerWidth - 44).map(e => 'past the margin: ' + (e.className || e.tagName))].filter(Boolean));
    if (bad.length) { console.error(name, bad); process.exitCode = 1; }
    await p.screenshot({ path: path.join(__dirname, name + '.png') });
  }
  await b.close();
})();
