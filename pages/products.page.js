class ProductsPage {
    get productsTitle() {
        return $('~test-Cart drop zone');
    }
    get cartBadge() {
        return $('~test-Cart'); 
    }

    async goToCart() {
        await this.cartBadge.waitForDisplayed();
        await this.cartBadge.click();
    }

    async addProductToCartByName(productName) {
        const item = $(`//*[@content-desc="test-Item"]//*[@content-desc="test-Item title" and @text="${productName}"]/..`);
        const addToCartButton = item.$('~test-ADD TO CART');
        await addToCartButton.waitForDisplayed();
        await addToCartButton.click();
    }
}

module.exports = ProductsPage;