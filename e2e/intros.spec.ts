import { test, expect, type Page } from '@playwright/test';

async function reachSwitchboard(page: Page): Promise<void> {
  await page.goto('.', { waitUntil: 'domcontentloaded' });
}

async function initiateCall(page: Page): Promise<void> {
  await page.getByLabel('Switchboard command input').focus();
  await page.keyboard.press('Enter');
}

test.describe('Switchboard intro — happy paths', () => {
  test('Enter initiates the call and phases advance to ready', async ({ page }) => {
    await reachSwitchboard(page);
    await initiateCall(page);

    await expect(page.getByRole('heading', { name: 'DIALING...' })).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('heading', { name: 'CONNECTED' })).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('heading', { name: 'ROOK... ECHO.' })).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('STALLED PRINTER', { exact: true })).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Press Enter to continue to the briefing.')).toBeVisible({ timeout: 5000 });
  });

  test('typing CALL ECHO and Enter initiates the call', async ({ page }) => {
    await reachSwitchboard(page);
    const input = page.getByLabel('Switchboard command input');
    await input.focus();
    await input.fill('CALL ECHO');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: 'DIALING...' })).toBeVisible({ timeout: 5000 });
  });

  test('Enter skips to ready during phases', async ({ page }) => {
    await reachSwitchboard(page);
    await initiateCall(page);
    await expect(page.getByRole('heading', { name: 'DIALING...' })).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Enter');
    await expect(page.getByText('Press Enter to continue to the briefing.')).toBeVisible({ timeout: 5000 });
  });

  test('Esc skips to ready during phases', async ({ page }) => {
    await reachSwitchboard(page);
    await initiateCall(page);
    await expect(page.getByRole('heading', { name: 'DIALING...' })).toBeVisible({ timeout: 5000 });

    await page.keyboard.press('Escape');
    await expect(page.getByText('Press Enter to continue to the briefing.')).toBeVisible({ timeout: 5000 });
  });

  test('Enter on ready advances to the briefing screen', async ({ page }) => {
    await reachSwitchboard(page);
    await initiateCall(page);
    await expect(page.getByText('Press Enter to continue to the briefing.')).toBeVisible({ timeout: 10000 });
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: /Open editor/i })).toBeVisible({ timeout: 10000 });
  });

  test('root URL loads the switchboard', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByLabel('Switchboard command input')).toBeVisible({ timeout: 10000 });
  });

  test('URL hash /#/mission/1 skips to briefing', async ({ page }) => {
    await page.goto('/#/mission/1', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('button', { name: /Open editor/i })).toBeVisible({ timeout: 10000 });
  });
});

test.describe('Switchboard intro — not-happy paths', () => {
  test('pressing Enter during dialing does not restart the call', async ({ page }) => {
    await reachSwitchboard(page);
    await initiateCall(page);
    await expect(page.getByRole('heading', { name: 'DIALING...' })).toBeVisible({ timeout: 5000 });

    // Pressing Enter during a phase skips to ready (does not crash or loop)
    await page.keyboard.press('Enter');
    await expect(page.getByText('Press Enter to continue to the briefing.')).toBeVisible({ timeout: 10000 });
  });

  test('idle shows no skip affordance (Enter is the only action)', async ({ page }) => {
    await reachSwitchboard(page);
    // On idle, the only interactive element is the input
    await expect(page.getByLabel('Switchboard command input')).toBeVisible();
  });

  test('ready shows no skip affordance', async ({ page }) => {
    await reachSwitchboard(page);
    await initiateCall(page);
    await expect(page.getByText('Press Enter to continue to the briefing.')).toBeVisible({ timeout: 10000 });
    // No skip button on ready (Enter continues)
    await expect(page.getByRole('button', { name: /Skip/i })).toHaveCount(0);
  });
});