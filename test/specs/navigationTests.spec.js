const LoginPage = require('../../pages/login.page');
const ProductsPage = require('../../pages/products.page');
const CartPage  = require('../../pages/cart.page');
const InformationPage  = require('../../pages/information.page');
const CheckoutOverviewPage  = require('../../pages/overview.page');
const CheckoutCompletePage  = require('../../pages/completeCheckout.page');

describe('Navigation Tests', () => {
    let loginPage;
    let productsPage;
    let cartPage;
    let checkoutInfoPage;
    let checkoutOverviewPage;
    let checkoutCompletePage;

    beforeEach(async () => {
        await driver.execute('mobile: terminateApp', { appId: 'com.swaglabsmobileapp' });
        await driver.execute('mobile: activateApp', { appId: 'com.swaglabsmobileapp' });
        loginPage = new LoginPage();
        productsPage = new ProductsPage();
        cartPage = new CartPage(driver);
        checkoutInfoPage = new InformationPage(driver);
        checkoutOverviewPage = new CheckoutOverviewPage(driver);
        checkoutCompletePage = new CheckoutCompletePage(driver);
    });

    describe('Full path', () => {
        it('should login and navigate to complete checkout', async () => {
            // Log in
            await loginPage.login('standard_user','secret_sauce');
            await expect(productsPage.productsTitle).toBeDisplayed();
 
            //Go To Cart
            await productsPage.goToCart();
            await cartPage.goToCheckout();

            //Start checkout and fill in information
            await checkoutInfoPage.fillInInformationAndContinue('John', 'Doe', '12345');

            //Go through overview and complete checkout
            await checkoutOverviewPage.finishCheckout();
            await checkoutCompletePage.completeCheckout();
            await expect(productsPage.productsTitle).toBeDisplayed();
        });

    });

    describe('Continue Shopping from cart', () => {
        it('should go to cart and go back to products', async () => {
            const loginPage = new LoginPage();
            const productsPage = new ProductsPage();
            const cartPage = new CartPage();

            // Log in
            await loginPage.login('standard_user','secret_sauce');
            await expect(productsPage.productsTitle).toBeDisplayed();
 
            //Go To Cart and go back
            await productsPage.goToCart();
            await cartPage.goBackToProducts();
            await expect(productsPage.productsTitle).toBeDisplayed();
        });
    });

    describe('Cancel Checkout', () => {
        it('should go to checkout and cancel checkout', async () => {
            const loginPage = new LoginPage();
            const productsPage = new ProductsPage();
            const cartPage = new CartPage();
            const informationPage = new InformationPage();

            // Log in
            await loginPage.login('standard_user','secret_sauce');
            await expect(productsPage.productsTitle).toBeDisplayed();
 
            //Go To Cart and start checkout
            await productsPage.goToCart();
            await cartPage.goToCheckout();

            //Cancel checkout
            await informationPage.cancelCheckout();
            await expect(productsPage.productsTitle).toBeDisplayed();
        });
    });
});