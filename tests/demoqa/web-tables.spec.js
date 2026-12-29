// Web Tables (/webtables): tambah, cari, edit, hapus baris
const { test, expect } = require('../../fixtures/demoqa');

const newRow = {
  first: 'Siti', last: 'Rahma', email: 'siti@example.com', age: '28', salary: '8000', dept: 'QA',
};

async function addRow(page, data) {
  await page.getByRole('button', { name: 'Add' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByPlaceholder('First Name').fill(data.first);
  await dialog.getByPlaceholder('Last Name').fill(data.last);
  await dialog.getByPlaceholder('name@example.com').fill(data.email);
  await dialog.getByPlaceholder('Age').fill(data.age);
  await dialog.getByPlaceholder('Salary').fill(data.salary);
  await dialog.getByPlaceholder('Department').fill(data.dept);
  await dialog.getByRole('button', { name: 'Submit' }).click();
  await expect(dialog).toBeHidden();
}

// Cari baris tabel berdasarkan email, karena email unik per orang.
const rowByEmail = (page, email) => page.getByRole('row').filter({ hasText: email });

test.describe('Web Tables', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/webtables');
  });

  test('DQ-05 menambah baris baru lewat form Registration', async ({ page }) => {
    await addRow(page, newRow);
    const row = rowByEmail(page, newRow.email);
    await expect(row).toHaveCount(1);
    await expect(row.getByRole('cell').nth(0)).toHaveText(newRow.first);
    await expect(row.getByRole('cell').nth(1)).toHaveText(newRow.last);
    await expect(row.getByRole('cell').nth(5)).toHaveText(newRow.dept);
  });

  test('DQ-06 pencarian hanya menampilkan baris yang cocok', async ({ page }) => {
    await page.getByPlaceholder('Type to search').fill('Cantrell');
    await expect(rowByEmail(page, 'alden@example.com')).toBeVisible();
    await expect(rowByEmail(page, 'cierra@example.com')).toHaveCount(0);
  });

  test('DQ-07 mengubah gaji lewat tombol Edit', async ({ page }) => {
    const row = rowByEmail(page, 'kierra@example.com');
    await row.locator('[title="Edit"], [aria-label="Edit"]').click();
    const salary = page.getByRole('dialog').getByPlaceholder('Salary');
    await salary.fill('5000');
    await page.getByRole('dialog').getByRole('button', { name: 'Submit' }).click();
    await expect(row.getByRole('cell').nth(4)).toHaveText('5000');
  });

  test('DQ-08 menghapus baris lewat tombol Delete', async ({ page }) => {
    await rowByEmail(page, 'cierra@example.com').locator('[title="Delete"], [aria-label="Delete"]').click();
    await expect(rowByEmail(page, 'cierra@example.com')).toHaveCount(0);
  });
});
