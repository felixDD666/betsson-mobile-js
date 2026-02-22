class ProductsPage {
    get productsTitle() {
        return $('android=new UiSelector().text("PRODUCTS")');
    }
}

module.exports = ProductsPage;