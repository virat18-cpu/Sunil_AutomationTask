
const { test, expect } = require('@playwright/test');

const LoginPage = require('../page/Login');

test('Login with invalid credentials', async ({ page }) => {

    const login = new LoginPage(page);

    await page.goto('https://www.saucedemo.com/');

    await login.enterUserName('standard_user1');

    await login.enterPassword('secret_sauce1');

    await login.clickLoginButton();

    await expect(page.locator('[data-test="error"]')).toBeVisible();

});
