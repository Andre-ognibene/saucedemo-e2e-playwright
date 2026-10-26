import { test, expect } from '../fixtures';

test.describe('Catálogo de produtos', () => {
  test('exibe 6 produtos após login', async ({ loggedInPage }) => {
    await expect(loggedInPage.items).toHaveCount(6);
  });

  test('ordena por preço do menor para o maior', async ({ loggedInPage, page }) => {
    await loggedInPage.sortBy('lohi');

    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numbers = prices.map((p) => parseFloat(p.replace('$', '')));
    const sorted = [...numbers].sort((a, b) => a - b);

    expect(numbers).toEqual(sorted);
  });
});
