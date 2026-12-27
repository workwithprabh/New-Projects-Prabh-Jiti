// Makes the five bonus pictures: node make.js [output folder]  (needs ImageMagick for WebP)
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), path = require('path'), fs = require('fs');
const out = process.argv[2] || __dirname;
const face = 'data:image/webp;base64,' + fs.readFileSync(path.join(__dirname, '../../../becarrot-website/academy/assets/jiti-face.webp')).toString('base64');
const book = (cls, spine, front) => `<div class="stage"><div class="book ${cls}"><div class="spine">${spine}</div><div class="front">${front}</div></div></div>`;
const post = (bg, k, t, s) => `<div class="post" style="background:${bg}"><em>${k}</em><b>${t}</b><i>${s}</i></div>`;
const pics = {
  'ask-jiti-ai': [920, 1440, `<body class="violet"><div class="phone"><header><img src="${face}"><div><b>Ask Jiti AI</b><span>AI helper</span></div></header>
    <p class="me">Mere ad par clicks aa rahe hain, par leads nahi. Kya karun?</p>
    <div class="ai">Pehle landing page check karo:<ol><li>Page phone par jaldi khulta hai?</li><li>Ad wala offer sabse upar hai?</li><li>Form chhota hai?</li></ol><small>From: Month 1, landing pages</small></div><div class="chips"><i>Meri ad copy check karo</i><i>Interview ke sawaal poochho</i><i>Aaj ki class ka summary do</i></div></div>`],
  'ai-prompts': [720, 620, `<body class="lime">${book('black', '100 AI prompts', `<strong>100</strong><h1>AI prompts for marketing</h1><div class="prompt">Write 5 ad lines for a gym in Delhi<u></u></div>`)}`],
  'canva-templates': [720, 620, `<body class="gold"><div class="sheets">${post('#C8202F', 'Instagram ad', 'Diwali<br>Sale', '20% off')}${post('#1F3FA8', 'Google ad', 'Gym in<br>Delhi', 'Join now')}${post('#0F6B4F', 'Facebook ad', 'New<br>Menu', '₹149')}</div><div class="label"><strong>50</strong><h1>ad templates<br>for Canva</h1></div>`],
  'psychology-cards': [720, 620, `<body class="lav"><div class="card sample"><s>₹1,000</s><b>₹999</b><p>feels cheaper</p></div><div class="card left2"><b>Only 2 left!</b><p>makes us hurry</p></div><div class="card title"><strong>40</strong><h1>reasons<br>people buy</h1><p>Marketing psychology cards</p></div>`],
  'brand-case-studies': [720, 620, `<body class="sky">${book('white', '15 case studies', `<strong>15</strong><h1>brand case studies</h1><div class="lands">${[['#F26B21','India','Amul','Zomato'],['#C8202F','Japan','KitKat','Muji'],['#1F3FA8','America','Nike','Apple']].map(([c, n, ...b]) => `<div style="background:${c}"><i>${n}</i>${b.map(x => `<b>${x}</b>`).join('')}</div>`).join('')}</div>`)}`],
};
const css = `*{box-sizing:border-box;margin:0;padding:0}body{position:relative;overflow:hidden;font-family:"Plus Jakarta Sans";color:#0F0F0F}
h1{font-weight:800;letter-spacing:-.035em;line-height:1.05}strong{display:block;font-weight:800;letter-spacing:-.06em;line-height:.85}
.violet{background:#2A1566}.lime{background:#C8F23A}.gold{background:#FFC527}.lav{background:#CDBBFF}.sky{background:#A9DDF7}
.phone{position:absolute;left:120px;top:90px;width:680px;height:1500px;background:#fff;border:16px solid #0F0F0F;border-radius:84px;padding:44px 34px}
header{display:flex;align-items:center;gap:22px;padding-bottom:30px;border-bottom:2px solid #E8E4DA}header img{width:104px;height:104px;border-radius:50%;border:5px solid #FFC527}header b{display:block;font-size:42px;font-weight:800;letter-spacing:-.03em}header span{font-size:29px;font-weight:600;color:#5E5E5E}
.me{margin:34px 0 26px auto;width:510px;background:#0F0F0F;color:#fff;border-radius:36px 36px 8px 36px;padding:24px 30px;font-size:33px;font-weight:600;line-height:1.35}
.ai{background:#E9E1FF;border-radius:36px 36px 36px 8px;padding:28px 32px;font-size:33px;font-weight:600;line-height:1.35;width:570px}.ai ol{padding-left:42px;margin:16px 0 0;display:grid;gap:12px}.ai small{display:block;margin-top:24px;padding-top:20px;border-top:2px solid #C3B0F5;font-size:27px;font-weight:700;color:#4B2FA8}
.chips{margin-top:44px;display:grid;gap:18px}.chips i{font-style:normal;width:fit-content;border:3px solid #CFC8BA;border-radius:99px;padding:15px 28px;font-size:29px;font-weight:700}
.stage{position:absolute;inset:0;perspective:1900px}.book{position:absolute;left:192px;top:50px;width:400px;height:510px;transform-style:preserve-3d;transform:rotateY(26deg) rotateX(3deg)}
.front{position:absolute;inset:0;box-shadow:26px 30px 44px -8px rgba(0,0,0,.4);border-radius:0 10px 10px 0;padding:40px 34px;overflow:hidden}.spine{position:absolute;left:-86px;top:0;width:86px;height:510px;transform-origin:right;transform:rotateY(-90deg);display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800;writing-mode:vertical-rl;color:#fff;backface-visibility:visible}
.black .front{background:#0F0F0F;color:#fff}.black .spine{background:#2E2E2E}.black strong{color:#C8F23A}.white .front{background:#fff}.white .spine{background:#0F0F0F}
.front strong{font-size:158px}.front h1{font-size:51px;margin-top:22px}
.prompt{position:absolute;left:34px;right:34px;bottom:36px;background:#fff;color:#0F0F0F;border-radius:20px;padding:20px 22px;font-size:27px;font-weight:600;line-height:1.3}.prompt u{display:inline-block;width:4px;height:28px;background:#6FA000;margin-left:5px;vertical-align:-5px}
.lands{position:absolute;left:0;right:0;bottom:0;height:196px;display:grid;grid-template-columns:repeat(3,1fr);color:#fff}.lands div{padding:24px 0 0 15px}.lands i{display:block;font-style:normal;font-size:24px;font-weight:600;margin-bottom:12px}.lands b{display:block;font-size:30px;font-weight:800;letter-spacing:-.05em;line-height:1.3}
.post{position:absolute;width:296px;height:370px;border-radius:20px;color:#fff;padding:28px 26px;box-shadow:0 18px 34px -12px rgba(80,50,0,.6)}.post em{display:block;font-style:normal;font-size:25px;font-weight:700;margin-bottom:14px;white-space:nowrap}.post b{display:block;font-size:50px;font-weight:800;line-height:1;letter-spacing:-.04em}.post i{display:inline-block;margin-top:16px;background:#fff;color:#0F0F0F;border-radius:99px;padding:8px 20px;font-style:normal;font-size:26px;font-weight:700;white-space:nowrap}
.post:nth-child(1){left:26px;top:58px;transform:rotate(-9deg)}.post:nth-child(3){left:398px;top:58px;transform:rotate(9deg);padding-left:104px}.post:nth-child(2){left:212px;top:32px;z-index:1}
.label{position:absolute;z-index:2;left:118px;top:322px;width:484px;height:236px;background:#0F0F0F;color:#fff;border-radius:28px;display:flex;align-items:center;justify-content:center;gap:24px;box-shadow:0 22px 36px -14px rgba(80,50,0,.7)}.label strong{font-size:150px;color:#FFC527}.label h1{font-size:41px;line-height:1.12}
.card{position:absolute;width:330px;height:460px;border-radius:30px;box-shadow:0 22px 40px -14px rgba(29,15,71,.45)}.title{left:42px;top:66px;width:352px;height:490px;background:#1D0F47;color:#fff;padding:46px 34px;transform:rotate(-5deg)}.title strong{font-size:178px;color:#CDBBFF}.title h1{font-size:54px;margin-top:34px;white-space:nowrap}.title p{position:absolute;left:34px;bottom:34px;font-size:30px;font-weight:700;line-height:1.2;color:#CDBBFF}
.sample{left:372px;top:44px;width:316px;height:262px;background:#fff;padding:36px 0 0 54px;transform:rotate(6deg)}.sample s{font-size:36px;font-weight:600;color:#6B6480}.sample b{display:block;font-size:80px;font-weight:800;letter-spacing:-.05em;line-height:1.05}.card.sample p,.left2 p{margin-top:8px;font-size:30px;font-weight:700}
.left2{left:374px;top:328px;width:310px;height:232px;background:#7A56E8;color:#fff;padding:36px 0 0 62px;transform:rotate(-3deg)}.left2 b{display:block;font-size:56px;font-weight:800;letter-spacing:-.045em;line-height:1.02}`;
(async () => {
  const b = await chromium.launch();
  await Promise.all(Object.entries(pics).map(async ([n, [width, height, h]]) => {
    const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 2 }), png = path.join(out, n + '.png');
    await p.setContent(`<!DOCTYPE html><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet"><style>${css}body{width:${width}px;height:${height}px}</style>${h}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    if (!await p.evaluate(() => [...document.fonts].some(f => f.status === 'loaded'))) throw new Error('Font did not load');
    await p.screenshot({ path: png });
    execFileSync('convert', [png, '-resize', width + 'x', '-quality', '86', path.join(out, n + '.webp')]); fs.unlinkSync(png);
  }));
  await b.close();
})();
