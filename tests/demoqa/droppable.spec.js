// Droppable (/droppable): drag and drop jQuery UI
const { test, expect } = require('../../fixtures/demoqa');

test('DQ-16 kotak "Drag Me" dijatuhkan ke "Drop Here"', async ({ page }) => {
  await page.goto('/droppable');
  // Ada 4 tab dan setiap tab punya kotak "Drop Here" sendiri.
  // Batasi pencarian ke panel tab "Simple" supaya tidak salah kotak.
  const panel = page.getByRole('tabpanel', { name: 'Simple' });
  const source = panel.getByText('Drag Me', { exact: true });
  const target = panel.getByText('Drop Here', { exact: true });

  // jQuery UI tidak memakai drag HTML5 seperti The Internet. Ia mengikuti
  // gerakan mouse (mousedown, beberapa mousemove, mouseup). dragTo() hanya
  // mengirim satu gerakan, dan di CI drop-nya tidak terdaftar. Jadi mouse
  // digerakkan manual dalam 20 langkah kecil, seperti tangan sungguhan.
  await source.scrollIntoViewIfNeeded();
  const from = await source.boundingBox();
  const to = await target.boundingBox();
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 20 });
  await page.mouse.up();

  await expect(panel.getByText('Dropped!', { exact: true })).toBeVisible();
});
