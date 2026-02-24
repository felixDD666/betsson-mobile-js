const LoginPage = require('../../pages/login.page');
const ProductsPage = require('../../pages/products.page');
const CartPage = require('../../pages/cart.page');
const InformationPage = require('../../pages/information.page');
const CheckoutOverviewPage = require('../../pages/overview.page');
const CheckoutCompletePage = require('../../pages/completeCheckout.page');

describe('Checkout Tests', () => {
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
        cartPage = new CartPage();
        checkoutInfoPage = new InformationPage();
        checkoutOverviewPage = new CheckoutOverviewPage();
        checkoutCompletePage = new CheckoutCompletePage();
        
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(productsPage.productsTitle).toBeDisplayed();
    });

    describe('Happy Path', () => {
        it('should finish checkout successfully', async () => {
            await expect(productsPage.productsTitle).toBeDisplayed();
            await productsPage.addProductToCartByName('Sauce Labs Backpack');
            await productsPage.goToCart();
            await cartPage.verifyProductInCart('Sauce Labs Backpack');
            await cartPage.goToCheckout();
            await checkoutInfoPage.fillInInformationAndContinue('John', 'Doe', '12345');
            await checkoutOverviewPage.finishCheckout();
            await checkoutCompletePage.completeCheckoutMessage.getText().then((text) => {
                expect(text).toContain('THANK YOU FOR YOU ORDER');
            });
            
            await expect(checkoutCompletePage.title).toBeDisplayed();
            await expect(checkoutCompletePage.message).toBeDisplayed();
            await expect(checkoutCompletePage.image).toBeDisplayed();
            await expect(checkoutCompletePage.backHomeButton).toBeDisplayed();
        });
    });

    describe('Edge case - missing information - First name', () => {
        it('should show error message', async () => {
            await expect(productsPage.productsTitle).toBeDisplayed();
            await productsPage.goToCart();
            await cartPage.goToCheckout();
            await checkoutInfoPage.fillInInformationAndContinue('', 'Doe', '12345');
            await expect(checkoutInfoPage.errorMessage).toBeDisplayed();
            const errorText = await checkoutInfoPage.errorMessage.getText();
            expect(errorText).toContain('First Name is required');
        });
    });

    describe('Edge case - missing information - Last name', () => {
        it('should show error message', async () => {
            await expect(productsPage.productsTitle).toBeDisplayed();
            await productsPage.goToCart();
            await cartPage.goToCheckout();
            await checkoutInfoPage.fillInInformationAndContinue('John', '', '12345');
            await expect(checkoutInfoPage.errorMessage).toBeDisplayed();
            const errorText = await checkoutInfoPage.errorMessage.getText();
            expect(errorText).toContain('Last Name is required');
        });
    });

    describe('Edge case - missing information - Zip code', () => {
        it('should show error message', async () => {
            await expect(productsPage.productsTitle).toBeDisplayed();
            await productsPage.goToCart();
            await cartPage.goToCheckout();
            await checkoutInfoPage.fillInInformationAndContinue('John', 'Doe', '');
            await expect(checkoutInfoPage.errorMessage).toBeDisplayed();
            const errorText = await checkoutInfoPage.errorMessage.getText();
            expect(errorText).toContain('Postal Code is required');
        });
    });
});