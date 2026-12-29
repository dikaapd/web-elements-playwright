// Drag and Drop HTML5 (/drag_and_drop)
const { test, expect } = require('@playwright/test');

test('TI-15 kotak A dan B bertukar posisi setelah di-drag', async ({ page }) => {
  await page.goto('/drag_and_drop');
  const columnA = page.locator('#column-a');
  const columnB = page.locator('#column-b');

  await expect(columnA.locator('header')).toHaveText('A');
  await columnA.dragTo(columnB);

  // Halaman ini menukar isi kotak, bukan memindahkan elemennya.
  // Jadi #column-a sekarang berisi "B".
  await expect(columnA.locator('header')).toHaveText('B');
  await expect(columnB.locator('header')).toHaveText('A');
});
