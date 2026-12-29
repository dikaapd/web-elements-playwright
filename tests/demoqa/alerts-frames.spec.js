// Alerts (/alerts) dan Frames (/frames)
const { test, expect } = require('../../fixtures/demoqa');

test.describe('Alerts', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/alerts');
  });

  // Halaman ini punya 4 tombol dengan nama yang sama: "Click me".
  // Urutannya: 0 alert biasa, 1 alert tertunda 5 detik, 2 confirm, 3 prompt.
  const clickMe = (page, index) => page.getByRole('button', { name: 'Click me' }).nth(index);

  test('DQ-12 alert yang muncul setelah 5 detik', async ({ page }) => {
    const dialogPromise = page.waitForEvent('dialog', { timeout: 10_000 });
    await clickMe(page, 1).click();
    const dialog = await dialogPromise;
    expect(dialog.type()).toBe('alert');
    await dialog.accept();
  });

  test('DQ-13 confirm dibatalkan', async ({ page }) => {
    page.once('dialog', (dialog) => dialog.dismiss());
    await clickMe(page, 2).click();
    await expect(page.getByText('You selected Cancel')).toBeVisible();
  });

  test('DQ-14 prompt diisi nama', async ({ page }) => {
    page.once('dialog', (dialog) => dialog.accept('Tuan QA'));
    await clickMe(page, 3).click();
    await expect(page.getByText('You entered Tuan QA')).toBeVisible();
  });
});

test('DQ-15 membaca judul di dalam iframe', async ({ page }) => {
  await page.goto('/frames');
  const firstFrame = page.frameLocator('iframe').first();
  await expect(firstFrame.getByRole('heading', { name: 'This is a sample page' })).toBeVisible();
});
