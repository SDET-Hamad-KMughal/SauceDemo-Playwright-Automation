class ProductDetailsPage {
    constructor(page) {
        this.page = page;
        this.productName = page.locator('.inventory_details_name');
        this.productPrice = page.locator('.inventory_details_price');
        this.addToCartButton = page.locator('button:has-text("Add to cart")');
        this.backButton = page.locator('#back-to-products');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async getProductName() {
        return await this.productName.textContent();
    }

    async getProductPrice() {
        return await this.productPrice.textContent();
    }

    async goBackToProducts() {
        await this.backButton.click();
    }
}

module.exports = ProductDetailsPage;