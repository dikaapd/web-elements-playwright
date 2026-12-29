// Sortable Data Tables (/tables) dan Hovers (/hovers)
const { test, expect } = require('@playwright/test');

test('TI-22 tabel diurutkan berdasarkan Last Name (A-Z)', async ({ page }) => {
  await page.goto('/tables');
  const table = page.locator('#table2');

  await table.locator('th .last-name').click();
  const lastNames = await table.locator('tbody td.last-name').allTextContents();
  const expected = [...lastNames].sort((a, b) => a.localeCompare(b));
  expect(lastNames).toEqual(expected);
});

test('TI-23 tabel diurutkan berdasarkan Due dari besar ke kecil', async ({ page }) => {
  await page.goto('/tables');
  const table = page.locator('#table2');

  // Klik pertama = naik (asc), klik kedua = turun (desc).
  await table.locator('th .dues').click();
  await table.locator('th .dues').click();

  const dues = (await table.locator('tbody td.dues').allTextContents())
    .map((text) => Number(text.replace('$', '')));
  const expected = [...dues].sort((a, b) => b - a);
  expect(dues).toEqual(expected);
  expect(dues[0]).toBe(100);
});

test('TI-24 caption profil muncul saat kursor di atas gambar', async ({ page }) => {
  await page.goto('/hovers');
  const figures = page.locator('.figure');

  for (let i = 0; i < 3; i++) {
    const caption = figures.nth(i).locator('.figcaption');
    await expect(caption).toBeHidden();
    await figures.nth(i).hover();
    await expect(caption).toBeVisible();
    await expect(caption.getByRole('heading')).toHaveText(`name: user${i + 1}`);
  }
});
