
const { test, expect } = require('@playwright/test');

const LogoutPage = require('../Pages/LogoutPage');

test.describe('Logout Functionality', () => {

    let logoutPage;

    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');

        await page.locator('#password').fill('secret_sauce');

        await page.locator('#login-button').click();

        logoutPage = new LogoutPage(page);

    });

    test('Verify Logout Functionality', async () => {

        await logoutPage.clickMenuButton();

        await logoutPage.clickLogoutButton();

        const result = await logoutPage.verifyLogout();

        expect(result).toBe(true);

    });

});
