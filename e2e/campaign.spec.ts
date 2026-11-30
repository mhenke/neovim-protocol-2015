import { test, expect, type Page } from '@playwright/test';

const SESSION_KEY = 'neovim-protocol-2015-session-v1';

async function seedBriefing(page: Page, index: number, status: 'BRIEFING' | 'SUCCESS'): Promise<void> {
  const session = {
    version: 1,
    gameState: {
      attemptId: 1,
      currentMissionIndex: index,
      mode: 'NORMAL',
      cursor: { x: 0, y: 0 },
      message: '',
      status,
      timeLeft: null,
      keystrokeCount: 0,
    },
    mission: { id: index + 1, tasks: [], observed: [] },
    editor: null,
  };
  await page.addInitScript(({ key, value }) => {
    localStorage.setItem(key, value);
  }, { key: SESSION_KEY, value: JSON.stringify(session) });
  // Cache-bust the search string: a hash-only change is a same-document
  // navigation, so the init script would never re-run for the next mission.
  await page.goto(`/?seed=${index}#/mission/${index + 1}`, { waitUntil: 'domcontentloaded' });
}

async function openMissionOneEditor(page: Page): Promise<void> {
  await page.goto('.', { waitUntil: 'domcontentloaded' });
  await page.getByLabel('Switchboard command input').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Press Enter to continue to the briefing.')).toBeVisible({ timeout: 10000 });
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: /Open editor/i }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.cm-editor')).toBeVisible();
  await page.locator('.cm-content').first().focus();
}

test.describe('Campaign flow', () => {
  test('every mission opens from a seeded briefing', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    for (let index = 0; index < 15; index += 1) {
      await seedBriefing(page, index, 'BRIEFING');
      await expect(page.getByRole('button', { name: /Open editor/i })).toBeVisible();
      await page.getByRole('button', { name: /Open editor/i }).focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('.cm-editor')).toBeVisible();
      expect(await page.locator('body').innerText()).toContain(`Mission ${index + 1}`);
    }
    expect(errors).toEqual([]);
  });

  test('mission 5 hands off to the chapter 2 briefing', async ({ page }) => {
    await seedBriefing(page, 4, 'SUCCESS');
    await expect(page.getByText('MISSION 5 COMPLETE').first()).toBeVisible();
    await page.getByRole('button', { name: /Next mission/i }).focus();
    await page.keyboard.press('Enter');

    await expect(page.getByText('CHAPTER 1 COMPLETE').first()).toBeVisible();
    await page.getByRole('button', { name: /Enter the R&D stairwell/i }).focus();
    await page.keyboard.press('Enter');

    await expect(page.getByText(/THE TRACE/).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Open editor/i })).toBeVisible();
  });

  test('refresh restores the attempt and a fixed draft can then be submitted', async ({ page }) => {
    await openMissionOneEditor(page);
    await page.keyboard.type(':help rook');
    await page.keyboard.press('Enter');
    await expect(page.locator('.cm-editor')).toHaveCount(2);
    await page.keyboard.type(':q');
    await page.keyboard.press('Enter');
    await page.locator('.cm-content').first().focus();
    await page.keyboard.press('j');
    await page.keyboard.press('d');
    await page.keyboard.press('d');
    await expect(page.getByText('3 of 4')).toBeVisible();

    await expect.poll(() => page.evaluate(() => {
      const raw = localStorage.getItem('neovim-protocol-2015-session-v1');
      return raw ? JSON.parse(raw).editor.mainText.includes('test-page.prn') : true;
    })).toBe(false);

    await page.reload();
    await expect(page.locator('.cm-editor')).toBeVisible();
    await expect(page.getByText('3 of 4')).toBeVisible();
    expect(await page.locator('.cm-content').first().innerText()).not.toContain('test-page.prn');

    await page.locator('.cm-content').first().focus();
    await page.keyboard.type(':w');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toBeVisible();
  });

  test('chapter banner stays visible and 16:9 at tall and short viewports', async ({ page }) => {
    await page.goto('.', { waitUntil: 'domcontentloaded' });
    await page.getByLabel('Switchboard command input').focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText('Press Enter to continue to the briefing.')).toBeVisible({ timeout: 10000 });

    for (const viewport of [{ width: 778, height: 860 }, { width: 1280, height: 720 }]) {
      await page.setViewportSize(viewport);
      const image = page.locator('main img').first();
      await expect(image).toBeVisible();
      const box = await image.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeGreaterThan(200);
      expect(Math.abs(box!.width / box!.height - 16 / 9)).toBeLessThan(0.05);
    }
  });
});
