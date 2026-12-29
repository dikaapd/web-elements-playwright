// Nested Frames (/nested_frames): frame di dalam frame
const { test, expect } = require('@playwright/test');

test('TI-14 membaca teks di setiap nested frame', async ({ page }) => {
  await page.goto('/nested_frames');

  // Frame punya dokumen HTML sendiri. Locator dari halaman utama tidak bisa
  // "melihat" isinya, jadi kita masuk lewat frameLocator, lapis demi lapis.
  const top = page.frameLocator('frame[name="frame-top"]');
  await expect(top.frameLocator('frame[name="frame-left"]').locator('body')).toHaveText('LEFT');
  await expect(top.frameLocator('frame[name="frame-middle"]').locator('#content')).toHaveText('MIDDLE');
  await expect(top.frameLocator('frame[name="frame-right"]').locator('body')).toHaveText('RIGHT');
  await expect(page.frameLocator('frame[name="frame-bottom"]').locator('body')).toHaveText('BOTTOM');
});
