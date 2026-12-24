const {test, expect} = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const Users = require('../../test-data/users');
test('Login using POM', async ({ page }) => {

await page.goto('https://www.saucedemo.com/');

const loginpage = new LoginPage(page);
await loginpage.login(
Users.validUser.username, Users.validUser.password
);
await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');

});