import { expect, test } from '@playwright/test';

test('native keyboard activation reorders cues, announces the move and restores focus', async ({ page }) => {
  await page.goto('/');
  const down = page.getByRole('button', { name: 'Move Doors open down' });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Move Doors open up' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(down).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.getByRole('listitem').nth(1)).toContainText('Doors open');
  await expect(page.getByRole('status')).toHaveText('Doors open moved to position 2 of 5.');
  await expect(down).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('listitem').nth(2)).toContainText('Doors open');
  await expect(down).toBeFocused();
});

test('pointer movement, boundaries, and reset', async ({ page }) => {
  await page.goto('/');
  const up = page.getByRole('button', { name: 'Move Sound check up' });
  await up.click();
  await expect(up).toBeFocused();
  await expect(up).toBeDisabled();
  await page.keyboard.press('Space');
  await expect(page.getByRole('status')).toHaveText('Sound check moved to position 1 of 5.');
  await page.getByRole('button', { name: 'Reset order' }).click();
  await expect(page.getByRole('listitem').first()).toContainText('Doors open');
  await expect(page.getByRole('status')).toHaveText('Original order restored.');
});


test('undo restores only the last move, announces it and focuses the moved cue', async ({ page }) => {
  await page.goto('/');
  const down = page.getByRole('button', { name: 'Move Doors open down' });
  const undo = page.getByRole('button', { name: 'Undo move' });
  await expect(undo).toBeDisabled();
  await down.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('listitem').nth(2)).toContainText('Doors open');
  await undo.focus();
  await page.keyboard.press('Space');
  await expect(page.getByRole('listitem').nth(1)).toContainText('Doors open');
  await expect(page.getByRole('status')).toHaveText('Undid move. Doors open is back at position 2 of 5.');
  await expect(down).toBeFocused();
  await expect(undo).toBeDisabled();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Reset order' }).click();
  await expect(undo).toBeDisabled();
});
