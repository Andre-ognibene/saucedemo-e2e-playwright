import { test } from '../fixtures';
import { products, checkoutInfo, messages } from '../utils/testData';

test.describe('Checkout', () => {
  test('fluxo completo de compra', async ({ loggedInPage, cartPage, checkoutPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.zip);
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete(messages.orderComplete);
  });

  test('não avança sem preencher o nome', async ({ loggedInPage, cartPage, checkoutPage }) => {
    await loggedInPage.addToCart(products.backpack);
    await loggedInPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation('', checkoutInfo.lastName, checkoutInfo.zip);
    await checkoutPage.expectError('First Name is required');
  });
});
