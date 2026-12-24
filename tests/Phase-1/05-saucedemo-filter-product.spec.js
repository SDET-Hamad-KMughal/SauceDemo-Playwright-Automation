
const { test, expect } = require('@playwright/test');

test('Find product by name and add to cart', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Find product by name
    const backpack = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    // Add product to cart
    await backpack.locator('button').click();

    // Verify product added
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});

