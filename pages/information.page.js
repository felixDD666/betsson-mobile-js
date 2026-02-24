class InformationPage {
    get firstNameField() {
        return $('~test-First Name');   
    }
    get lastNameField() {
        return $('~test-Last Name');   
    }
    get zipCodeField() {
        return $('~test-Zip/Postal Code');   
    }
    get continueButton() {
        return $('~test-CONTINUE');
    }
    get cancelButton() {
        return $('~test-CANCEL');
    }
    get errorMessage() {
        return $('~test-Error message').$('android.widget.TextView');
    }
    
    async fillInInformationAndContinue(firstName, lastName, zipCode) {
        await this.firstNameField.setValue(firstName);
        await this.lastNameField.setValue(lastName);
        await this.zipCodeField.setValue(zipCode);
        await this.continueButton.click();
    }

    async cancelCheckout() {
        await this.cancelButton.click();    
    }

}
module.exports = InformationPage;