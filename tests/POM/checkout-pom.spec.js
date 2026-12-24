const {test, expect} = require('@playwright/test');

const LoginPage = require('../../pages/LoginPage');
const ProductsPage= require('../../pages/ProductsPage');
const CheckoutPage = require('../../pages/CheckoutPage');    
const CartPage = require('../../pages/CartPage');
const ProductDetailsPage = require('../../pages/ProductDetailsPage');

test('Complete purchase using POM', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    //Login
    const loginpage = new LoginPage(page);
    await loginpage.login('standard_user', 'secret_sauce');

    // add product to cart
    const productspage = new ProductsPage(page);
    await productspage.addProduct('Sauce Labs Backpack');

    // open cart
    await productspage.openCart();  

    // proceed to checkout
    const cartPage = new CartPage(page);
    await cartPage.checkout();

    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.enterCustomerDetails('Hammad', 'Mughal', '54000');
    await checkoutPage.continueCheckout();

    await expect(page.locator('.summary_info')).toBeVisible();

    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeMessage)
        .toHaveText('Thank you for your order!');  


});