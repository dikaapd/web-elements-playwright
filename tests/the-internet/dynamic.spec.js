// Dynamic Loading (/dynamic_loading/1 dan /2) dan Dynamic Controls (/dynamic_controls)
const { test, expect } = require('@playwright/test');

test.describe('Dynamic Loading', () => {
  test('TI-16 elemen yang tersembunyi muncul setelah loading', async ({ page }) => {
    await page.goto('/dynamic_loading/1');
    // Contoh 1: "Hello World!" sudah ada di DOM tapi disembunyikan (display:none).
    const finish = page.locator('#finish');
    await expect(finish).toBeHidden();

    await page.getByRole('button', { name: 'Start' }).click();
    // Loading butuh 5 detik. expect() Playwright menunggu otomatis sampai
    // timeout (10 detik di config), jadi tidak perlu sleep manual.
    await expect(finish).toBeVisible();
    await expect(finish).toHaveText('Hello World!');
  });

  test('TI-17 elemen yang baru dibuat setelah loading', async ({ page }) => {
    await page.goto('/dynamic_loading/2');
    // Contoh 2: "Hello World!" belum ada di DOM sama sekali sebelum Start diklik.
    await expect(page.locator('#finish')).toHaveCount(0);

    await page.getByRole('button', { name: 'Start' }).click();
    await expect(page.locator('#finish')).toHaveText('Hello World!');
  });
});

test.describe('Dynamic Controls', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/dynamic_controls');
  });

  test('TI-18 checkbox dihapus lalu ditambahkan kembali', async ({ page }) => {
    const form = page.locator('#checkbox-example');
    await expect(form.locator('#checkbox')).toBeVisible();

    await form.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('#message')).toHaveText("It's gone!");
    await expect(form.locator('#checkbox')).toHaveCount(0);

    await form.getByRole('button', { name: 'Add' }).click();
    await expect(page.locator('#message')).toHaveText("It's back!");
    await expect(form.locator('#checkbox')).toBeVisible();
  });

  test('TI-19 input yang disabled bisa diaktifkan lalu diisi', async ({ page }) => {
    const input = page.locator('#input-example input');
    await expect(input).toBeDisabled();

    await page.locator('#input-example').getByRole('button', { name: 'Enable' }).click();
    await expect(input).toBeEnabled();
    await expect(page.locator('#message')).toHaveText("It's enabled!");

    await input.fill('Sekarang bisa diketik');
    await expect(input).toHaveValue('Sekarang bisa diketik');
  });
});
