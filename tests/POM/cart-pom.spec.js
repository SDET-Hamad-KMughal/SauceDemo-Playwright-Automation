const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');
const CartPage = require('../../pages/CartPage');

test('Verify and remove product using POM', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product
    const productsPage = new ProductsPage(page);
    await productsPage.addProduct('Sauce Labs Backpack');

    // Open cart
    await productsPage.openCart();

    // Verify product
    const cartPage = new CartPage(page);
    expect(await cartPage.verifyProduct('Sauce Labs Backpack')).toBeTruthy();

    // Remove product
    await cartPage.removeProduct('Sauce Labs Backpack');

    await expect(page.locator('.cart_item')).toHaveCount(0);

});