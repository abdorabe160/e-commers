// node scripts/covers/capture.cjs <outdir> <name=url> ...
// Captures the first screen of each site: desktop 1440x900 and mobile 390x844 (DPR 2).
const { chromium } = require(process.env.PW || 'playwright');
const [out, ...pairs] = process.argv.slice(2);
const V = [
  { tag: 'desktop', w: 1440, h: 900, dpr: 1.5, mobile: false },
  { tag: 'mobile', w: 390, h: 844, dpr: 3, mobile: true },
];
(async () => {
  const b = await chromium.launch({ executablePath: process.env.BROWSER || undefined, args: ['--no-sandbox'] });
  for (const pair of pairs) {
    const i = pair.indexOf('=');
    const name = pair.slice(0, i), url = pair.slice(i + 1);
    for (const v of V) {
      const ctx = await b.newContext({ viewport: { width: v.w, height: v.h }, deviceScaleFactor: v.dpr, isMobile: v.mobile, hasTouch: v.mobile, locale: 'ar-EG' });
      const p = await ctx.newPage();
      try {
        await p.goto(url, { waitUntil: 'load', timeout: 60000 });
      } catch (e) { console.log('goto-timeout', name, v.tag); }
      // nudge scroll-triggered reveals and lazy images, then return to the top
      for (let y = 0; y <= 1600; y += 400) { await p.evaluate((yy) => window.scrollTo(0, yy), y); await p.waitForTimeout(150); }
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.evaluate(() => Promise.race([
        Promise.all([...document.images].filter((i) => i.getBoundingClientRect().top < innerHeight).map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))),
        new Promise((r) => setTimeout(r, 8000))]));
      // hide cookie strips / bottom tab bars pinned to the bottom of the screen
      await p.evaluate(() => document.querySelectorAll('body *').forEach((e) => { const cs = getComputedStyle(e); if (cs.position === 'fixed' && e.getBoundingClientRect().top > innerHeight * 0.6) e.style.visibility = 'hidden'; }));
      await p.waitForTimeout(3500);
      await p.screenshot({ path: `${out}/${name}-${v.tag}.png` });
      await ctx.close();
      console.log('shot', name, v.tag);
    }
  }
  await b.close();
})();
