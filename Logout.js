
class Logout {

    constructor(page) {

        this.page = page;

        this.menuButton = page.locator('#react-burger-menu-btn');

        this.logoutButton = page.locator('#logout_sidebar_link');

        this.loginButton = page.locator('#login-button');

    }

    async clickMenuButton() {

        await this.menuButton.click();

    }

    async clickLogoutButton() {

        await this.logoutButton.click();

    }

    async verifyLogout() {

        return await this.loginButton.isVisible();

    }
}

module.exports = LogoutPage;
