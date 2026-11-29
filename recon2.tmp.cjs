const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ headless: true });
  const page = await b.newPage();
  const url = 'http://localhost:3000/neovim-protocol-2015/';
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  console.log("URL:", page.url());
  // find steer overlay
  const steer = await page.evaluate(() => {
    const els = [...document.querySelectorAll('*')].filter(e => e.textContent && e.textContent.includes('Steer') && e.children.length === 0);
    return els.map(e => ({ tag: e.tagName, cls: e.className, text: e.textContent.slice(0,60) }));
  });
  console.log("STEER ELS:", JSON.stringify(steer, null, 1));
  // elementFromPoint at CALL ECHO center
  const info = await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find(x => /CALL ECHO/i.test(x.textContent));
    if (!btn) return { found: false };
    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    const top = document.elementFromPoint(cx, cy);
    return { found: true, rect: {x:r.x,y:r.y,w:r.width,h:r.height}, topTag: top?.tagName, topCls: top?.className, topText: top?.textContent?.slice(0,60), isBtn: top === btn };
  });
  console.log("CALL ECHO INFO:", JSON.stringify(info, null, 1));
  await b.close();
})();
