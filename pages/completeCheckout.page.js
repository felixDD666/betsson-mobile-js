class CompleteCheckoutPage {
    get title() {
        return $('android=new UiSelector().text("THANK YOU FOR YOU ORDER")');
    }

    get message() {
        return $('android=new UiSelector().textContains("Your order has been dispatched")');
    }

    get image() {
        return $('android.widget.ImageView');
    }

    get backHomeButton() {
        return $('~test-BACK HOME');
    }

    // locate the thank-you message by its text since the container has a different content-desc
    get completeCheckoutMessage() {
        return $('android=new UiSelector().textContains("THANK YOU FOR")');
    }

    async completeCheckout() {
        await this.backHomeButton.waitForDisplayed();
        await this.backHomeButton.click();
    }
    
}

module.exports = CompleteCheckoutPage;