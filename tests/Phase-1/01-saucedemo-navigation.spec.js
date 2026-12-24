const {test , expect} =require('@playwright/test');

test('Open SauceDemo and verify page' , async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page).toHaveURL('https://www.saucedemo.com/');

})