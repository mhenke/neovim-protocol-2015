const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ headless: true });
  const page = await b.newPage();
  page.on('console', m => console.log("CONSOLE:", m.text().slice(0,120)));
  page.on('pageerror', e => console.log("PAGEERROR:", String(e).slice(0,200)));
  await page.goto('http://localhost:3000/neovim-protocol-2015/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1200);
  const btn = page.getByRole('button', { name: /CALL ECHO/i });
  // approach 1: keyboard
  await btn.focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(800);
  let body = (await page.locator('body').innerText()).replace(/\n/g,' | ');
  console.log("AFTER ENTER:", body.slice(0,200));
  // approach 2: force click
  await page.goto('http://localhost:3000/neovim-protocol-2015/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1200);
  await page.getByRole('button', { name: /CALL ECHO/i }).click({ force: true });
  await page.waitForTimeout(800);
  body = (await page.locator('body').innerText()).replace(/\n/g,' | ');
  console.log("AFTER FORCE CLICK:", body.slice(0,200));
  await b.close();
})();
