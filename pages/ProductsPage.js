class ProductsPage {
    constructor(page) {
        this.page = page;
        this.products = page.locator('.inventory_item');
        this.sortDropdown = page.locator('.product_sort_container');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async addProduct(productName) {
        const product = this.products.filter({ hasText: productName });
        await product.locator('button').click();
    }

    async removeProduct(productName) {
        const product = this.products.filter({ hasText: productName });
        await product.locator('button').click();
    }

    async sortProducts(option) {
        await this.sortDropdown.selectOption(option);
    }

    async openProduct(productName) {
        const product = this.products.filter({ hasText: productName });
        await product.locator('.inventory_item_name').click();
    }

    async openCart() {
        await this.page.locator('.shopping_cart_link').click();
    }
}

module.exports = ProductsPage;