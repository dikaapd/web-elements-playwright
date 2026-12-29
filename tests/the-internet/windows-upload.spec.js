// Multiple Windows (/windows) dan File Upload (/upload)
const path = require('path');
const { test, expect } = require('@playwright/test');

test('TI-20 link membuka tab baru dan tab lama tetap ada', async ({ page, context }) => {
  await page.goto('/windows');

  // Tab baru muncul sebagai event "page" di context. Kita tunggu event itu
  // bersamaan dengan klik, supaya tidak ketinggalan.
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);
  await newPage.waitForLoadState();

  await expect(newPage).toHaveTitle('New Window');
  await expect(newPage.getByRole('heading', { name: 'New Window' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Opening a new window' })).toBeVisible();
});

test('TI-21 upload file lewat input file', async ({ page }) => {
  await page.goto('/upload');
  const file = path.join(__dirname, '..', '..', 'test-data', 'sample-upload.txt');

  // setInputFiles mengisi <input type="file"> tanpa membuka dialog file OS.
  await page.locator('#file-upload').setInputFiles(file);
  await page.locator('#file-submit').click();

  await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
  await expect(page.locator('#uploaded-files')).toContainText('sample-upload.txt');
});
