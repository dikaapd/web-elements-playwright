// Droppable (/droppable): drag and drop jQuery UI
const { test, expect } = require('../../fixtures/demoqa');

test('DQ-16 kotak "Drag Me" dijatuhkan ke "Drop Here"', async ({ page }) => {
  await page.goto('/droppable');
  // Ada 4 tab dan setiap tab punya kotak "Drop Here" sendiri.
  // Batasi pencarian ke panel tab "Simple" supaya tidak salah kotak.
  const panel = page.getByRole('tabpanel', { name: 'Simple' });
  const source = panel.locator('#draggable');
  const target = panel.locator('#droppable');

  // Kotak ini baru bisa di-drag setelah jQuery UI selesai dipasang, yang
  // ditandai dengan class "ui-draggable" dan "ui-droppable". Tanpa menunggu ini,
  // tes men-drag terlalu cepat: mouse bergerak, tapi belum ada kode yang
  // mendengarkan, jadi tidak ada yang terjadi (penyebab gagal di CI).
  await expect(source).toHaveClass(/ui-draggable/);
  await expect(target).toHaveClass(/ui-droppable/);

  await source.dragTo(target);
  await expect(target).toHaveText('Dropped!');
});
