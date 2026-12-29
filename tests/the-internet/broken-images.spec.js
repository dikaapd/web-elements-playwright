// Broken Images (/broken_images)
const { test, expect } = require('@playwright/test');

// Halaman ini SENGAJA berisi gambar rusak. Tes ini menulis harapan yang benar
// (semua gambar harus tampil), lalu ditandai test.fail() karena bug-nya sudah
// tercatat di docs/bug-reports.md (BUG-01). Kalau suatu saat bug diperbaiki,
// Playwright akan memberi tahu bahwa tes ini "tidak gagal seperti yang diharapkan".
test('TI-25 semua gambar di halaman harus berhasil dimuat', async ({ page }) => {
  test.fail(true, 'BUG-01: 2 dari 3 gambar mengarah ke file yang tidak ada (404)');

  await page.goto('/broken_images');
  const images = page.locator('.example img');
  await expect(images).toHaveCount(3);

  // naturalWidth = 0 berarti browser gagal memuat gambar.
  const widths = await images.evaluateAll((imgs) => imgs.map((img) => img.naturalWidth));
  const broken = widths.filter((w) => w === 0).length;
  expect(broken, `jumlah gambar rusak: ${broken}`).toBe(0);
});
