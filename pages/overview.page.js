class OverviewPage {
    get overviewTitle() {
        return $('~test-CHECKOUT: OVERVIEW');
    }

    get finishButton() {
        return $('~test-FINISH');
    }

    async scrollToFinishButton() {
    if (!await this.finishButton.isDisplayed()) {
        await $('android=new UiScrollable(new UiSelector().scrollable(true))' +
                '.scrollIntoView(new UiSelector().description("test-FINISH"))');
    }
    await this.finishButton.click();
}

    async finishCheckout() {
        await this.overviewTitle.waitForDisplayed();
        await this.scrollToFinishButton();
    }
}

module.exports = OverviewPage;