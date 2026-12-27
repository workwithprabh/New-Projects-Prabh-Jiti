// Makes the three freebie covers: node make.js [output folder]  (needs ImageMagick for WebP)
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), path = require('path'), fs = require('fs');
const out = process.argv[2] || __dirname;
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
// Same lavender, lime and gold as the ad images.
const covers = {
  'why-people-buy': `<body class="lav"><div class="card c3"></div><div class="card sample"><s>₹1,000</s><b>₹999</b><p>Why does it feel much cheaper?</p></div>
    <div class="card title"><h1>Why<br>People<br>Buy</h1><p>40 marketing psychology cards</p></div></body>`,
  'ai-marketing-team': `<body class="lime"><i class="strap"></i><div class="badge"><i class="slot"></i><h1>My AI<br>Marketing Team</h1><ul>${[
      ['Ad writer', '<path d="M4 20l1-5L16 4l4 4L9 19z"/>'], ['Reel script writer', '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/>'],
      ['Competitor researcher', '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'], ['Report maker', '<path d="M5 20v-7M12 20V5M19 20v-10"/>'],
      ['Interview coach', '<path d="M4 5h16v11H11l-4 4v-4H4z"/>']].map(([n, d]) => `<li><span>${ic(d)}</span>${n}</li>`).join('')}</ul></div></body>`,
  'how-big-brands-grew': `<body class="gold"><div class="book"><h1>How Big<br>Brands Grew</h1><p>15 marketing stories</p><div class="lands">
    <div style="background:#F26B21"><svg viewBox="0 0 100 100"><path d="M24 30h52l-9 56H33z" fill="#A9431B"/><ellipse cx="50" cy="30" rx="26" ry="8" fill="#7A2C10"/><ellipse cx="50" cy="31" rx="21" ry="5" fill="#E2A567"/><path d="M29 52h42M31 62h38" stroke="#7A2C10" stroke-width="3"/></svg>India</div>
    <div style="background:#fff;color:#0F0F0F"><svg viewBox="0 0 100 100"><path d="M14 40h72c0 28-14 42-28 42H42C28 82 14 68 14 40z" fill="#C8202F"/><ellipse cx="50" cy="40" rx="36" ry="10" fill="#8E1420"/><ellipse cx="50" cy="41" rx="30" ry="7" fill="#9CC24A"/><rect x="38" y="80" width="24" height="7" fill="#8E1420"/></svg>Japan</div>
    <div style="background:#1F3FA8"><svg viewBox="0 0 100 100"><path d="M28 32h44l-6 56H34z" fill="#fff"/><path d="M30.500 48h39l-2.200 20H32.700z" fill="#C98B52"/><path d="M24 24h52v9H24zM29 16h42l3 8H26z" fill="#0F0F0F"/></svg>America</div></div></div></body>`,
};
const css = `*{box-sizing:border-box;margin:0;padding:0}body{width:720px;height:640px;position:relative;overflow:hidden;font-family:"Plus Jakarta Sans";color:#0F0F0F}
h1{font-weight:800;letter-spacing:-.04em;line-height:1.02}.lav{background:#CDBBFF}.lime{background:#C8F23A}.gold{background:#FFC527}
.card{position:absolute;width:340px;height:460px;border-radius:30px;box-shadow:0 22px 40px -14px rgba(29,15,71,.45)}
.title{left:50px;top:92px;background:#1D0F47;color:#fff;padding:40px 36px;transform:rotate(-6deg);display:flex;flex-direction:column;justify-content:space-between}.title h1{font-size:80px}.title p{font-size:31px;font-weight:600;line-height:1.25;color:#CDBBFF}
.sample{left:326px;top:96px;background:#fff;padding:52px 14px 0 82px;transform:rotate(7deg)}.sample s{font-size:38px;font-weight:600;color:#6B6480}.sample b{display:block;font-size:88px;font-weight:800;letter-spacing:-.05em;line-height:1.1}.sample p{margin-top:104px;font-size:29px;font-weight:600;line-height:1.25;padding-left:26px}
.c3{left:338px;top:110px;background:#8B6BE8;transform:rotate(14deg)}
.strap{position:absolute;left:328px;top:-10px;width:64px;height:110px;background:#0F0F0F}.badge{position:absolute;left:122px;top:58px;width:476px;height:536px;background:#fff;border-radius:34px;box-shadow:0 24px 44px -16px rgba(40,55,0,.5);overflow:hidden}
.slot{position:absolute;left:193px;top:20px;width:90px;height:16px;border-radius:9px;background:#C8F23A}.badge h1{background:#0F0F0F;color:#fff;font-size:53px;padding:56px 38px 28px}
ul{list-style:none;padding:24px 34px;display:grid;gap:13px}li{display:flex;align-items:center;gap:20px;font-size:31px;font-weight:700;letter-spacing:-.025em;white-space:nowrap}li span{width:46px;height:46px;border-radius:13px;background:#C8F23A;display:grid;place-items:center}li svg{width:28px}
.book{position:absolute;left:142px;top:46px;width:436px;height:548px;background:#0F0F0F;color:#fff;border-radius:6px 16px 16px 6px;padding:42px 0 0 48px;overflow:hidden;box-shadow:10px 8px 0 #fff,12px 10px 0 #C9C2B0,30px 34px 44px -8px rgba(90,60,0,.6)}
.book::before{content:"";position:absolute;left:0;top:0;bottom:0;width:22px;background:#2B2B2B;z-index:1}.book h1{font-size:61px}.book p{font-size:31px;font-weight:600;color:#FFC527;margin-top:14px}
.lands{position:absolute;left:22px;right:0;bottom:0;height:292px;display:grid;grid-template-columns:repeat(3,1fr)}.lands div{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-size:28px;font-weight:800;letter-spacing:-.02em}.lands svg{width:112px}`;
(async () => {
  const b = await chromium.launch();
  await Promise.all(Object.entries(covers).map(async ([n, h]) => {
    const p = await b.newPage({ viewport: { width: 720, height: 640 }, deviceScaleFactor: 2 }), png = path.join(out, n + '.png');
    await p.setContent(`<!DOCTYPE html><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet"><style>${css}</style>${h}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    if (!await p.evaluate(() => [...document.fonts].some(f => f.status === 'loaded'))) throw new Error('Font did not load');
    await p.screenshot({ path: png });
    execFileSync('convert', [png, '-resize', '960x', '-quality', '84', path.join(out, n + '.webp')]); fs.unlinkSync(png);
  }));
  await b.close();
})();
