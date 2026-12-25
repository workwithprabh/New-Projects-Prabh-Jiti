const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1702, height: 1720 } });
  await p.goto(`file://${__dirname}/social.html`);
  if (!await p.evaluate(async () => (await document.fonts.load('800 62px "Plus Jakarta Sans"')).length)) throw new Error('brand font did not load');
  await p.evaluate(() => document.fonts.ready);
  // WhatsApp's cover is 16:9: the part of the Facebook cover that phones show. First, before other shots scroll the page.
  await p.screenshot({ path: `${__dirname}/whatsapp-cover.png`, clip: { x: 291, y: 0, width: 1120, height: 630 } });
  for (const [id, file] of [['cover', 'facebook-cover'], ['profile', 'profile-facebook-instagram'], ['demo', 'whatsapp-catalogue-1-demo'], ['course', 'whatsapp-catalogue-2-course'], ['custom', 'whatsapp-catalogue-3-custom']])
    await p.locator('#' + id).screenshot({ path: `${__dirname}/${file}.png` });
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
