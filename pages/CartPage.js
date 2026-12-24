class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
        this.continueShoppingButton = page.locator('#continue-shopping');
    }

    async verifyProduct(productName) {
        return await this.cartItems.filter({ hasText: productName }).isVisible();
    }

    async removeProduct(productName) {
        const product = this.cartItems.filter({ hasText: productName });
        await product.locator('button').click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

module.exports = CartPage;