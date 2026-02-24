class LoginPage {
    get usernameField() { return $('~test-Username'); }
    get errorMessage() { return $('~test-Error message').$('android.widget.TextView'); }
    get passwordField() { return $('~test-Password'); }
    get loginButton()   { return $('~test-LOGIN'); }

    async login(username, password) {
        await this.usernameField.waitForDisplayed();
        await this.usernameField.setValue(username);
        await this.passwordField.setValue(password);
        await this.loginButton.click();
    }
}

module.exports = LoginPage;