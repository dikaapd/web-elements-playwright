// Buttons (/buttons): double click, right click, klik biasa
const { test, expect } = require('../../fixtures/demoqa');

test.describe('Buttons', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/buttons');
  });

  test('DQ-09 double click', async ({ page }) => {
    await page.getByRole('button', { name: 'Double Click Me' }).dblclick();
    await expect(page.getByText('You have done a double click')).toBeVisible();
  });

  test('DQ-10 right click', async ({ page }) => {
    await page.getByRole('button', { name: 'Right Click Me' }).click({ button: 'right' });
    await expect(page.getByText('You have done a right click')).toBeVisible();
  });

  test('DQ-11 klik biasa (tombol "Click Me" yang namanya mirip)', async ({ page }) => {
    // exact: true penting. Tanpa itu, "Click Me" juga cocok dengan
    // "Double Click Me" dan "Right Click Me", dan Playwright menolak
    // karena ada 3 elemen (strict mode violation).
    await page.getByRole('button', { name: 'Click Me', exact: true }).click();
    await expect(page.getByText('You have done a dynamic click')).toBeVisible();
  });
});
