const LoginPage = require('../../pages/login.page');
const ProductsPage = require('../../pages/products.page');

describe('Login Tests', () => {
    beforeEach(async () => {
        // Terminate the app
        await driver.execute('mobile: terminateApp', { appId: 'com.swaglabsmobileapp' });

        // Launch the app
        await driver.execute('mobile: activateApp', { appId: 'com.swaglabsmobileapp' });
    });

    describe('Happy Path', () => {
        it('should login successfully and display products page', async () => {

            const loginPage = new LoginPage();
            const productsPage = new ProductsPage();

            await loginPage.login('standard_user','secret_sauce');
            
            await expect(productsPage.productsTitle).toBeDisplayed();
        });

    });

    describe('Edge Cases - Invalid Credentials', () => {
        it('should show error message for invalid credentials', async () => {

            const loginPage = new LoginPage();
            const productsPage = new ProductsPage();

            await loginPage.login('invalid_user','invalid_password');
            
            await expect(loginPage.invalidCredentialsMessage).toBeDisplayed();
            await expect(productsPage.productsTitle).not.toBeDisplayed();
        });

    });

    describe('Edge Cases - Locked Out User', () => {
        it('should show error message for locked out user', async () => {

            const loginPage = new LoginPage();
            const productsPage = new ProductsPage();

            await loginPage.login('locked_out_user','secret_sauce');
            
            await expect(loginPage.lockedOutUserMessage).toBeDisplayed();
            await expect(productsPage.productsTitle).not.toBeDisplayed();
        });

    });

    describe('Edge Cases - Empty Credentials - Username', () => {
        it('should show error message for empty username', async () => {

            const loginPage = new LoginPage();
            const productsPage = new ProductsPage();

            await loginPage.login('','secret_sauce');
            
            await expect(loginPage.usernameEmptyMessage).toBeDisplayed();
            await expect(productsPage.productsTitle).not.toBeDisplayed();
        });

    });

    describe('Edge Cases - Empty Credentials - Password', () => {
        it('should show error message for empty password', async () => {

            const loginPage = new LoginPage();
            const productsPage = new ProductsPage();

            await loginPage.login('standard_user','');
            
            await expect(loginPage.passwordEmptyMessage).toBeDisplayed();
            await expect(productsPage.productsTitle).not.toBeDisplayed();
        });

    });

});