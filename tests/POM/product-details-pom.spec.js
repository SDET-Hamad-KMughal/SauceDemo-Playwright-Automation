const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');
const ProductDetailsPage = require('../../pages/ProductDetailsPage');

test('Verify product details using POM', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');

    const productsPage = new ProductsPage(page);
    await productsPage.openProduct('Sauce Labs Backpack');

    const productDetailsPage = new ProductDetailsPage(page);

    await expect(productDetailsPage.productName)
        .toHaveText('Sauce Labs Backpack');

    await expect(productDetailsPage.productPrice).toBeVisible();

    await productDetailsPage.addToCart();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});