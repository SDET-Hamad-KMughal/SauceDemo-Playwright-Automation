
const { test, expect } = require('@playwright/test');

test('Find product using parent and child relationship', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Find parent product containing the Backpack name
    const backpack = page.locator('.inventory_item').filter({
        has: page.locator('.inventory_item_name')
            .filter({ hasText: 'Sauce Labs Backpack' })
    });

    // Click button inside the matching parent
    await backpack.locator('button').click();

    // Verify cart
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});
