import { Page, Locator, expect } from '@playwright/test';

const slugify = (name: string) => name.toLowerCase().replace(/\s+/g, '-');

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly items: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.items = page.locator('.inventory_item');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async addToCart(productName: string) {
    await this.page.locator(`#add-to-cart-${slugify(productName)}`).click();
  }

  async removeFromCart(productName: string) {
    await this.page.locator(`#remove-${slugify(productName)}`).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  async expectTitle(text: string) {
    await expect(this.title).toHaveText(text);
  }

  async expectCartCount(count: number) {
    await expect(this.cartBadge).toHaveText(String(count));
  }
}
