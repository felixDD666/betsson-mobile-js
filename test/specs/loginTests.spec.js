const LoginPage = require('../../pages/login.page');
const ProductsPage = require('../../pages/products.page');

describe('Login Tests', () => {
    let loginPage;
    let productsPage;

    beforeEach(async () => {
        loginPage = new LoginPage(driver);
        productsPage = new ProductsPage(driver);
        await driver.execute('mobile: terminateApp', { appId: 'com.swaglabsmobileapp' });
        await driver.execute('mobile: activateApp', { appId: 'com.swaglabsmobileapp' });
    });

    describe('Happy Path', () => {
        it('should login successfully and display products page', async () => {

            await loginPage.login('standard_user','secret_sauce');
            
            await expect(productsPage.productsTitle).toBeDisplayed();
        });

    });

    describe('Edge Cases - Invalid Credentials', () => {
        it('should show error message for invalid credentials', async () => {

            await loginPage.login('invalid_user','invalid_password');
            
            const errorText = await loginPage.errorMessage.getText();
            expect(errorText).toContain('Username and password do not match any user in this service.');
            await expect(productsPage.productsTitle).not.toBeDisplayed();
        });

    });

    describe('Edge Cases - Locked Out User', () => {
        it('should show error message for locked out user', async () => {

            await loginPage.login('locked_out_user','secret_sauce');
            
            const errorText = await loginPage.errorMessage.getText();
            expect(errorText).toContain('Sorry, this user has been locked out.');
            await expect(productsPage.productsTitle).not.toBeDisplayed();
        });

    });

    describe('Edge Cases - Empty Credentials - Username', () => {
        it('should show error message for empty username', async () => {

            await loginPage.login('','secret_sauce');
            
            const errorText = await loginPage.errorMessage.getText();
            expect(errorText).toContain('Username is required');
            await expect(productsPage.productsTitle).not.toBeDisplayed();
        });

    });

    describe('Edge Cases - Empty Credentials - Password', () => {
        it('should show error message for empty password', async () => {

            await loginPage.login('standard_user','');
            
            const errorText = await loginPage.errorMessage.getText();
            expect(errorText).toContain('Password is required');
            await expect(productsPage.productsTitle).not.toBeDisplayed();
        });

    });

});