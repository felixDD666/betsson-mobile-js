class LoginPage {
    get usernameField() { return $('android=new UiSelector().text("Username")'); }
    get invalidCredentialsMessage() { return $('android=new UiSelector().text("Username and password do not match any user in this service.")'); }
    get lockedOutUserMessage() { return $('android=new UiSelector().text("Sorry, this user has been locked out.")'); }
    get usernameEmptyMessage() { return $('android=new UiSelector().text("Username is required")'); }
    get passwordEmptyMessage() { return $('android=new UiSelector().text("Password is required")'); }
    get passwordField() { return $('android=new UiSelector().text("Password")'); }
    get loginButton()   { return $('android=new UiSelector().text("LOGIN")'); }

    async login(username, password) {
        await this.usernameField.waitForDisplayed();
        await this.usernameField.setValue(username);
        await this.passwordField.setValue(password);
        await this.loginButton.click();
    }
}

module.exports = LoginPage;