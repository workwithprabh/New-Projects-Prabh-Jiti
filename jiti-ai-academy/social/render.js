const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1702, height: 1720 } });
  await p.goto(`file://${__dirname}/social.html`);
  if (!await p.evaluate(async () => (await document.fonts.load('800 62px "Plus Jakarta Sans"')).length)) throw new Error('brand font did not load');
  await p.evaluate(() => document.fonts.ready);
  await p.locator('#cover').screenshot({ path: `${__dirname}/facebook-cover.png` });
  await p.locator('#profile').screenshot({ path: `${__dirname}/profile-facebook-instagram.png` });
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
