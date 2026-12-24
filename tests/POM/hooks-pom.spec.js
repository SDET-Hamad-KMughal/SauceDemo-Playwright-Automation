
const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');

let loginPage;
let productsPage;

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');

    productsPage = new ProductsPage(page);
});

test('Verify products page', async ({ page }) => {
    await expect(page.locator('.title')).toHaveText('Products');
});

test('Verify products are visible', async ({ page }) => {
    await expect(page.locator('.inventory_item').first()).toBeVisible();
});

test('Add backpack to cart', async ({ page }) => {
    await productsPage.addProduct('Sauce Labs Backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
test.afterEach(async ({ page }) => {
    console.log('Test completed:', page.url());
});