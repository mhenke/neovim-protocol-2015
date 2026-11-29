import { test, expect, type Page } from '@playwright/test';

// Mission 1 "The stalled printer": print.queue has a failed test-page.prn on
// line 2; remove it with dd, keep parcel-slip-41.prn + shift-roster.prn, read
// Rook's note (:help rook) and close it (:helpc/:q), then :w to submit.
// Help (help:rook) is the first task; :w is rejected until every task is done.

async function reachMission1Editor(page: Page): Promise<void> {
  await page.goto('.', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Initiate contact/i }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: /Continue to briefing/i })).toBeVisible({ timeout: 10000 });
  await page.getByRole('button', { name: /Continue to briefing/i }).focus();
  await page.keyboard.press('Enter'); // switchboard -> briefing
  await page.getByRole('button', { name: /Open editor/i }).focus();
  await page.keyboard.press('Enter'); // briefing -> editor
  await expect(page.locator('.cm-editor')).toBeVisible();
  await page.locator('.cm-content').first().focus();
}

async function readRookNote(page: Page, close: ':q' | ':helpc' = ':q'): Promise<void> {
  await page.keyboard.type(':help rook');
  await page.keyboard.press('Enter');
  await expect(page.locator('.cm-editor')).toHaveCount(2); // help split opened
  await page.keyboard.type(close);
  await page.keyboard.press('Enter');
  await expect(page.locator('.cm-editor')).toHaveCount(1); // help closed
  await page.locator('.cm-content').first().focus();
}

async function removeFailedJob(page: Page): Promise<void> {
  await page.keyboard.press('j'); // move to test-page.prn
  await page.keyboard.press('d');
  await page.keyboard.press('d'); // dd removes the failed line
}

async function save(page: Page): Promise<void> {
  await page.keyboard.type(':w');
  await page.keyboard.press('Enter');
}

const progress = (page: Page) => page.getByText(/\d+ of \d+/).first();

test.describe('Briefing and editor presentation', () => {
  test('chapter artwork carries the briefing; command reference lives in the editor', async ({ page }) => {
    await page.goto('.', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Initiate contact/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: /Continue to briefing/i })).toBeVisible({ timeout: 10000 });

    await expect(page.locator('main img').first()).toBeVisible();
    await expect(page.getByText('Command reference')).toHaveCount(0);

    await page.getByRole('button', { name: /Continue to briefing/i }).focus();
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: /Open editor/i }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.cm-editor')).toBeVisible({ timeout: 10000 });

    const reference = page.getByText('Command reference');
    await expect(reference).toBeVisible();
    await reference.click();
    await expect(page.getByText(/The editor starts in Normal mode/)).toBeVisible();
  });
});

test.describe('Mission 1 happy paths', () => {
  test('help is the first task, then dd + :w passes the mission', async ({ page }) => {
    await reachMission1Editor(page);

    await expect(progress(page)).toHaveText('0 of 4');
    // help-first ordering: Rook's note task precedes the edit tasks
    const body = await page.locator('body').innerText();
    const helpIdx = body.indexOf('Type :help rook');
    const ddIdx = body.indexOf('Remove the failed test page with dd');
    expect(helpIdx).toBeGreaterThanOrEqual(0);
    expect(ddIdx).toBeGreaterThan(helpIdx);

    await readRookNote(page);
    await expect(progress(page)).toHaveText('1 of 4');

    await removeFailedJob(page);
    await expect(progress(page)).toHaveText('3 of 4');

    await save(page);
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toBeVisible();
    await expect(page.getByText(/The printer starts up/i)).toBeVisible();
  });

  test('a submitted mission is filed in the case file and survives refresh', async ({ page }) => {
    await reachMission1Editor(page);
    await readRookNote(page);
    await removeFailedJob(page);
    await save(page);

    const caseFile = page.getByRole('region', { name: 'Case file' });
    await expect(caseFile).toContainText('MISSION 1');
    await expect(caseFile).toContainText('Clear the stalled print queue');
    await expect(caseFile).toContainText('Rook’s field note');

    await page.reload();
    await expect(page.getByRole('region', { name: 'Case file' })).toContainText('MISSION 1');
  });

  test('case file opens from the editor without leaving the attempt', async ({ page }) => {
    await reachMission1Editor(page);
    await page.getByRole('button', { name: 'Case file' }).click();
    const dialog = page.getByRole('dialog', { name: 'Case file' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('MISSION 1 / 15');
    await expect(dialog).toContainText('No evidence recovered yet.');
    await page.getByRole('button', { name: /Close/i }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('.cm-editor')).toBeVisible();
  });

  test('closing help with :helpc instead of :q also passes', async ({ page }) => {
    await reachMission1Editor(page);
    await readRookNote(page, ':helpc');
    await expect(progress(page)).toHaveText('1 of 4');
    await removeFailedJob(page);
    await save(page);
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toBeVisible();
  });
});

test.describe('Mission 1 not-happy paths', () => {
  test(':w before any edit is rejected', async ({ page }) => {
    await reachMission1Editor(page);
    await save(page);
    await expect(page.locator('.cm-editor')).toBeVisible();
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toHaveCount(0);
    await expect(progress(page)).toHaveText('0 of 4');
  });

  test(':w is rejected until Rook’s note is read first', async ({ page }) => {
    await reachMission1Editor(page);
    await removeFailedJob(page); // edit done, but help task not completed
    await expect(progress(page)).toHaveText('2 of 4');
    await save(page);
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toHaveCount(0);
    await expect(page.locator('.cm-editor')).toBeVisible();
  });

  test('removing a real job instead of the failed test page is rejected', async ({ page }) => {
    await reachMission1Editor(page);
    await readRookNote(page);
    // dd on line 1 (comment) removes nothing real; then dd on a real job
    await page.keyboard.press('j');
    await page.keyboard.press('j'); // now on parcel-slip-41.prn
    await page.keyboard.press('d');
    await page.keyboard.press('d'); // remove a real job -> invalid
    await save(page);
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toHaveCount(0);
    await expect(page.locator('.cm-editor')).toBeVisible();
  });

  test('undo after removing the failed job reopens the task and :w is rejected', async ({ page }) => {
    await reachMission1Editor(page);
    await readRookNote(page);
    await removeFailedJob(page);
    await expect(progress(page)).toHaveText('3 of 4');
    await page.keyboard.press('u'); // undo restores test-page.prn
    await expect(progress(page)).not.toHaveText('3 of 4');
    await save(page);
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toHaveCount(0);
    await expect(page.locator('.cm-editor')).toBeVisible();
  });

  test('Insert mode is locked; inserting text is rejected', async ({ page }) => {
    await reachMission1Editor(page);
    await readRookNote(page);
    await page.keyboard.press('i'); // try to enter Insert
    await page.keyboard.type('X'); // try to insert text
    await page.keyboard.press('Escape');
    await save(page);
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toHaveCount(0);
    await expect(page.locator('.cm-editor')).toBeVisible();
    // failed job still present; nothing inserted
    const body = await page.locator('body').innerText();
    expect(body).toContain('test-page.prn');
  });

  test('plain :help does not satisfy the help-first task', async ({ page }) => {
    await reachMission1Editor(page);
    await page.keyboard.type(':help'); // main contents, not :help rook
    await page.keyboard.press('Enter');
    await page.keyboard.type(':q');
    await page.keyboard.press('Enter');
    await page.locator('.cm-content').first().focus();
    await removeFailedJob(page);
    await save(page);
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toHaveCount(0);
    await expect(page.locator('.cm-editor')).toBeVisible();
  });

  test('retry after a rejected :w succeeds once the draft is fixed', async ({ page }) => {
    await reachMission1Editor(page);
    await readRookNote(page);
    await save(page); // rejected: failed job still present
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toHaveCount(0);
    await removeFailedJob(page); // fix
    await save(page); // retry
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toBeVisible();
  });

  test('incomplete draft (failed job still present) does not pass', async ({ page }) => {
    await reachMission1Editor(page);
    await readRookNote(page);
    await save(page); // nothing removed
    await expect(page.getByRole('button', { name: /NEXT MISSION/i })).toHaveCount(0);
    await expect(page.locator('.cm-editor')).toBeVisible();
  });
});
