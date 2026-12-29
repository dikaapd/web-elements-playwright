// Form Authentication (/login) dan Basic Auth (/basic_auth)
const { test, expect } = require('@playwright/test');

test.describe('Form Authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('TI-01 login berhasil dengan kredensial valid lalu logout', async ({ page }) => {
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();

    // Setelah login, server me-redirect ke /secure dan menampilkan pesan sukses.
    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');

    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
  });

  test('TI-02 login gagal dengan username salah', async ({ page }) => {
    await page.getByLabel('Username').fill('userpalsu');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');
  });

  test('TI-03 login gagal dengan password salah', async ({ page }) => {
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('salah123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });

  test('TI-04 halaman /secure tidak bisa dibuka tanpa login', async ({ page }) => {
    await page.goto('/secure');
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toContainText('You must login to view the secure area!');
  });
});

test.describe('Basic Auth', () => {
  test('TI-05 basic auth berhasil dengan kredensial yang benar', async ({ browser, baseURL }) => {
    // Basic auth memakai popup bawaan browser, bukan form HTML.
    // Playwright mengirim kredensial lewat httpCredentials di context.
    const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'admin' } });
    const page = await context.newPage();
    await page.goto(`${baseURL}/basic_auth`);
    await expect(page.getByText('Congratulations! You must have the proper credentials.')).toBeVisible();
    await context.close();
  });

  test('TI-06 basic auth ditolak dengan kredensial salah (HTTP 401)', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'salah' } });
    const page = await context.newPage();
    const response = await page.goto(`${baseURL}/basic_auth`);
    expect(response.status()).toBe(401);
    await context.close();
  });
});
