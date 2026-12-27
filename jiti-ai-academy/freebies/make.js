// Makes the five bonus pictures: node make.js [output folder]  (needs ImageMagick for WebP)
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), path = require('path'), fs = require('fs');
const out = process.argv[2] || __dirname;
const face = 'data:image/webp;base64,' + fs.readFileSync(path.join(__dirname, '../../../becarrot-website/academy/assets/jiti-face.webp')).toString('base64');
const book = (cls, spine, front) => `<div class="stage"><div class="book ${cls}"><div class="spine">${spine}</div><div class="front">${front}</div></div></div>`;
const post = (bg, t, s) => `<div class="post" style="background:${bg}"><b>${t}</b><i>${s}</i></div>`;
const pics = {
  'ask-jiti-ai': [920, 1440, `<body class="violet"><div class="phone"><header><img src="${face}"><div><b>Ask Jiti AI</b><span>AI helper</span></div></header>
    <p class="me">Mere ad par clicks aa rahe hain, par leads nahi. Kya karun?</p>
    <div class="ai">Pehle landing page check karo:<ol><li>Page phone par jaldi khulta hai?</li><li>Ad wala offer sabse upar hai?</li><li>Form chhota hai?</li></ol><small>From: Month 1, landing pages</small></div><div class="chips"><i>Meri ad copy check karo</i><i>Interview ke sawaal poochho</i><i>Aaj ki class ka summary do</i></div></div>`],
  'ai-prompts': [720, 620, `<body class="lime">${book('black', '100 AI prompts', `<strong>100</strong><h1>AI prompts for marketing</h1><div class="prompt">Write 5 ad lines for a gym in Delhi<u></u></div>`)}`],
  'canva-templates': [720, 620, `<body class="gold"><div class="sheets">${post('#C8202F', 'Diwali<br>Sale', '20% off')}${post('#1F3FA8', 'Now Hiring', 'Apply today')}${post('#0F6B4F', 'New<br>Menu', '₹149')}</div><div class="label"><strong>50</strong><h1>Canva<br>templates</h1></div>`],
  'psychology-cards': [720, 620, `<body class="lav"><div class="card c3"></div><div class="card sample"><s>₹1,000</s><b>₹999</b><p>Why does it feel cheaper?</p></div><div class="card title"><strong>40</strong><h1>marketing psychology cards</h1></div>`],
  'brand-case-studies': [720, 620, `<body class="sky">${book('white', '15 case studies', `<strong>15</strong><h1>brand case studies</h1><div class="lands">
    <div style="background:#F26B21"><svg viewBox="0 0 100 100"><path d="M24 30h52l-9 56H33z" fill="#A9431B"/><ellipse cx="50" cy="30" rx="26" ry="8" fill="#7A2C10"/><ellipse cx="50" cy="31" rx="21" ry="5" fill="#E2A567"/><path d="M29 52h42M31 62h38" stroke="#7A2C10" stroke-width="3"/></svg>India</div>
    <div style="background:#C8202F"><svg viewBox="0 0 100 100"><path d="M14 40h72c0 28-14 42-28 42H42C28 82 14 68 14 40z" fill="#fff"/><ellipse cx="50" cy="40" rx="36" ry="10" fill="#E9DFD2"/><ellipse cx="50" cy="41" rx="30" ry="7" fill="#9CC24A"/><rect x="38" y="80" width="24" height="7" fill="#E9DFD2"/></svg>Japan</div>
    <div style="background:#1F3FA8"><svg viewBox="0 0 100 100"><path d="M28 32h44l-6 56H34z" fill="#fff"/><path d="M30.500 48h39l-2.200 20H32.700z" fill="#C98B52"/><path d="M24 24h52v9H24zM29 16h42l3 8H26z" fill="#0F0F0F"/></svg>America</div></div>`)}`],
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
.lands{position:absolute;left:0;right:0;bottom:0;height:188px;display:grid;grid-template-columns:repeat(3,1fr);color:#fff}.lands div{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:27px;font-weight:800;letter-spacing:-.02em}.lands svg{width:92px}
.post{position:absolute;width:296px;height:370px;border-radius:20px;color:#fff;padding:36px 28px;box-shadow:0 18px 34px -12px rgba(80,50,0,.6)}.post b{display:block;font-size:50px;font-weight:800;line-height:1;letter-spacing:-.04em}.post i{display:inline-block;margin-top:20px;background:#fff;color:#0F0F0F;border-radius:99px;padding:8px 20px;font-style:normal;font-size:26px;font-weight:700;white-space:nowrap}
.post:nth-child(1){left:26px;top:58px;transform:rotate(-9deg)}.post:nth-child(3){left:398px;top:58px;transform:rotate(9deg);padding-left:112px}.post:nth-child(2){left:212px;top:32px;z-index:1}
.label{position:absolute;z-index:2;left:118px;top:322px;width:484px;height:236px;background:#0F0F0F;color:#fff;border-radius:28px;display:flex;align-items:center;justify-content:center;gap:24px;box-shadow:0 22px 36px -14px rgba(80,50,0,.7)}.label strong{font-size:150px;color:#FFC527}.label h1{font-size:48px}
.card{position:absolute;width:330px;height:460px;border-radius:30px;box-shadow:0 22px 40px -14px rgba(29,15,71,.45)}.title{left:54px;top:82px;background:#1D0F47;color:#fff;padding:46px 34px;transform:rotate(-6deg)}.title strong{font-size:170px;color:#CDBBFF}.title h1{font-size:49px;margin-top:40px}
.sample{left:328px;top:84px;background:#fff;padding:48px 10px 0 78px;transform:rotate(7deg)}.sample s{font-size:38px;font-weight:600;color:#6B6480}.sample b{display:block;font-size:86px;font-weight:800;letter-spacing:-.05em;line-height:1.1}.sample p{margin-top:104px;font-size:30px;font-weight:700;line-height:1.25;padding-left:26px}.c3{left:340px;top:98px;background:#8B6BE8;transform:rotate(14deg)}`;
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
