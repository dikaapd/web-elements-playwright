// Droppable (/droppable): drag and drop jQuery UI
const { test, expect } = require('../../fixtures/demoqa');

test('DQ-16 kotak "Drag Me" dijatuhkan ke "Drop Here"', async ({ page }) => {
  await page.goto('/droppable');
  // Ada 4 tab dan setiap tab punya kotak "Drop Here" sendiri.
  // Batasi pencarian ke panel tab "Simple" supaya tidak salah kotak.
  const panel = page.getByRole('tabpanel', { name: 'Simple' });
  const source = panel.getByText('Drag Me', { exact: true });
  const target = panel.getByText('Drop Here', { exact: true });

  await source.dragTo(target);
  await expect(panel.getByText('Dropped!', { exact: true })).toBeVisible();
});
