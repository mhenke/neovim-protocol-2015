const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ headless: true });
  const page = await b.newPage();
  await page.goto('http://localhost:3000/neovim-protocol-2015/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1200);
  await page.getByRole('button', { name: /CALL ECHO/i }).click();
  await page.waitForTimeout(2000);
  const body = (await page.locator('body').innerText()).replace(/\n/g, ' | ');
  console.log("BODY:", body.slice(0, 1500));
  // check for CodeMirror editor
  console.log("CM COUNT:", await page.locator('.cm-editor').count());
  await b.close();
})();
