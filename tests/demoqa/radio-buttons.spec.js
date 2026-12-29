// Radio Button (/radio-button)
const { test, expect } = require('../../fixtures/demoqa');

test.describe('Radio Button', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/radio-button');
  });

  test('DQ-03 memilih "Impressive" menampilkan pesan yang sesuai', async ({ page }) => {
    await page.getByText('Impressive', { exact: true }).click();
    await expect(page.getByRole('radio', { name: 'Impressive' })).toBeChecked();
    await expect(page.getByText('You have selected Impressive')).toBeVisible();
  });

  test('DQ-04 pilihan "No" tidak bisa dipilih (disabled)', async ({ page }) => {
    await expect(page.getByRole('radio', { name: 'No' })).toBeDisabled();
  });
});
