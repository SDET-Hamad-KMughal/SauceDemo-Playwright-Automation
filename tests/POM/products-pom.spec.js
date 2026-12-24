const { test, expect } = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');

test('Add product to cart using POM', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    const loginpage = new LoginPage(page);
    await loginpage.login('standard_user', 'secret_sauce');

    const productsPage = new ProductsPage(page);

    await productsPage.addProduct('Sauce Labs Backpack');

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});