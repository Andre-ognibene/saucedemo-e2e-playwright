import { test, expect } from '../fixtures';
import { users, messages } from '../utils/testData';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('usuário padrão consegue fazer login', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await inventoryPage.expectTitle('Products');
  });

  test('usuário bloqueado vê mensagem de erro', async ({ loginPage }) => {
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectError(messages.lockedOut);
  });

  test('senha incorreta exibe erro de credenciais', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, 'senha_errada');
    await loginPage.expectError(messages.invalidCredentials);
  });

  test('campo usuário é obrigatório', async ({ loginPage }) => {
    await loginPage.login('', users.standard.password);
    await loginPage.expectError(messages.usernameRequired);
  });

  test('campo senha é obrigatório', async ({ loginPage }) => {
    await loginPage.login(users.standard.username, '');
    await loginPage.expectError(messages.passwordRequired);
  });
});
