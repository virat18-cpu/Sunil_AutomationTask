class LoginPage {

    constructor(page) {
        this.page = page;
        this.userName = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.dashboard = page.locator('.app_logo');
    }

    async enterUserName(uname) {
        await this.userName.fill(uname);
    }

    async enterPassword(pass) {
        await this.password.fill(pass);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async getDashboard() {
        return await this.dashboard.isVisible();
    }
}

module.exports = LoginPage;