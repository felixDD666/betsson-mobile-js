class CartPage {
    get checkoutButton() {
        return $('~test-CHECKOUT');
    }

    get continueShoppingButton() {
        return $('~test-CONTINUE SHOPPING');
    }

    async goToCheckout() {
        await this.checkoutButton.click();
    }

    get productPrice() {
        return $('~test-Price').$('android.widget.TextView');
    }

    async verifyProductInCart(productName) {
        const productInCart = $(`android=new UiSelector().text("${productName}")`);
        await productInCart.waitForDisplayed({timeout:10000});
    }

    async goBackToProducts() {
        await this.continueShoppingButton.waitForDisplayed();
        await this.continueShoppingButton.click();
    }

}

module.exports = CartPage;