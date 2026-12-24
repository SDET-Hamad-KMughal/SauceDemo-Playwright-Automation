
const { test, expect } = require('@playwright/test');

test('Practice recommended Playwright locators', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Locate username and password
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    // Locate login button by role
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify Products heading using text
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // Verify product using test ID
    await expect(page.getByTestId('inventory-list')).toBeVisible();

});
