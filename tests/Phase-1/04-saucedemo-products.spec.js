const {test , expect}= require('@playwright/test');

test('Verify products page and add product to cart' , async({page}) => {
    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verify products page
    page.locator('.title').waitFor();
    await expect(page.locator('.title')).toHaveText('Products');

    //product count
    page.locator('.inventory_list').waitFor();
    const productCount = await page.locator('.inventory_item').count();
    console.log(`Total products: ${productCount}`);

    // Add first product to cart
    page.locator('.inventory_list').waitFor();
    await page.locator('.inventory_item').first().locator('#add-to-cart-sauce-labs-backpack').click();

    // Verify cart count
    page.locator('.shopping_cart_badge').waitFor();
    const cartcount = await page.locator('.shopping_cart_badge').textContent();
    console.log(`Cart count: ${cartcount}`);

})