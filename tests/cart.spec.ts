import { test } from '../fixtures';
import { products } from '../utils/testData';

test.describe('Carrinho', () => {
  test('adicionar produto atualiza o contador do carrinho', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.expectCartCount(1);
  });

  test('produto adicionado aparece no carrinho', async ({ loggedInPage, cartPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.openCart();

    await cartPage.expectItemCount(1);
    await cartPage.expectItemInCart(products.backpack);
  });

  test('remover produto do carrinho', async ({ loggedInPage, cartPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.addToCart(products.bikeLight);
    await loggedInPage.removeFromCart(products.backpack);
    await loggedInPage.openCart();

    await cartPage.expectItemCount(1);
    await cartPage.expectItemInCart(products.bikeLight);
  });
});
