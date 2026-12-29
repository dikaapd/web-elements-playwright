// Checkboxes (/checkboxes) dan Dropdown (/dropdown)
const { test, expect } = require('@playwright/test');

test('TI-07 checkbox bisa dicentang dan dilepas', async ({ page }) => {
  await page.goto('/checkboxes');
  const boxes = page.locator('#checkboxes input[type="checkbox"]');

  // Kondisi awal: kotak 1 kosong, kotak 2 tercentang.
  await expect(boxes.nth(0)).not.toBeChecked();
  await expect(boxes.nth(1)).toBeChecked();

  await boxes.nth(0).check();
  await boxes.nth(1).uncheck();

  await expect(boxes.nth(0)).toBeChecked();
  await expect(boxes.nth(1)).not.toBeChecked();
});

test('TI-08 dropdown memilih Option 2', async ({ page }) => {
  await page.goto('/dropdown');
  const dropdown = page.locator('#dropdown');

  // Pilihan awal "Please select an option" bernilai kosong dan disabled.
  await expect(dropdown).toHaveValue('');
  await dropdown.selectOption({ label: 'Option 2' });
  await expect(dropdown).toHaveValue('2');
  await expect(dropdown.locator('option:checked')).toHaveText('Option 2');
});
