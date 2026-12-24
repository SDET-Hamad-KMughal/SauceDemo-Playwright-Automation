const {test , expect} =require('@playwright/test');

test('Login with valid creds' , async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page.locator('h3:has-text("Epic sadface: Username and password do not match any user in this service")')).toBeHidden();


})

test('Login with invalid creds' , async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce1');
    await page.locator('#login-button').click();
    await expect(page.locator('h3:has-text("Epic sadface: Username and password do not match any user in this service")')).toBeVisible();
    await page.pause();

})