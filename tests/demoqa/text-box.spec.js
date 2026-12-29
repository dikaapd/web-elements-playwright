// Text Box (/text-box)
const { test, expect } = require('../../fixtures/demoqa');

test.describe('Text Box', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/text-box');
  });

  test('DQ-01 data yang dikirim tampil di kotak output', async ({ page }) => {
    await page.getByPlaceholder('Full Name').fill('Budi Santoso');
    await page.getByPlaceholder('name@example.com').fill('budi@example.com');
    await page.getByPlaceholder('Current Address').fill('Jl. Merdeka 1, Bandung');
    await page.getByRole('button', { name: 'Submit' }).click();

    // Kotak output menulis label dan nilai tanpa spasi, mis. "Name:Budi Santoso".
    await expect(page.getByText('Name:Budi Santoso')).toBeVisible();
    await expect(page.getByText('Email:budi@example.com')).toBeVisible();
    await expect(page.getByText(/Current Address\s*:\s*Jl\. Merdeka 1, Bandung/)).toBeVisible();
  });

  test('DQ-02 email tidak valid ditolak dan output tidak muncul', async ({ page }) => {
    const email = page.getByPlaceholder('name@example.com');
    await page.getByPlaceholder('Full Name').fill('Budi Santoso');
    await email.fill('bukan-email');
    await page.getByRole('button', { name: 'Submit' }).click();

    // Situs menandai kolom email dengan class "field-error" (garis merah).
    await expect(email).toHaveClass(/field-error/);
    await expect(page.getByText('Name:Budi Santoso')).toHaveCount(0);
  });
});
