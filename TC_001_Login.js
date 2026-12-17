const { test, expect } = require('@playwright/test');
const LoginPage = require('../page/Login');

test('Login with valid credentials', async ({ page }) => {

    const login = new LoginPage(page);

    await page.goto('https://www.saucedemo.com/');

    await login.enterUserName('standard_user');

    await login.enterPassword('secret_sauce');

    await login.clickLoginButton();

    await expect(page).toHaveURL(/inventory.html/);

    await expect(page.locator('.app_logo')).toBeVisible();

});