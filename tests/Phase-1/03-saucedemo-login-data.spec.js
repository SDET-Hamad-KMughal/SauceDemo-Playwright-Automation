const { test, expect } = require('@playwright/test');

const Users = [
    { 
        username: 'standard_user',
        password: 'secret_sauce',
        expected: 'success'
    },
    {
        username: 'locked_out_user',
        password: 'secret_sauce',
        expected: 'failure'
    },
    {
        username: 'wrong_user',
        password: 'wrong_password',
        expected: 'failure'
    }
];

for (const user of Users) {
    test(`Login test for ${user.username}`, async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await expect(page).toHaveTitle('Swag Labs');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await page.locator('#user-name').fill(user.username);
        await page.locator('#password').fill(user.password);
        await page.locator('#login-button').click();
         if (user.expected === 'success') {

            await expect(page).toHaveURL(/inventory.html/);
            await expect(page.locator('.title')).toHaveText('Products');

        } else {

            await expect(page.locator('[data-test="error"]')).toBeVisible();

        }

        


    });
}