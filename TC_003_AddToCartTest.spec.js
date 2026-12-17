
const { test, expect } = require('@playwright/test');

const LoginPage = require('../page/Login');

const ProductsPage = require('../page/AddToCart');

test('Verify Add To Cart functionality', async ({ page }) => {

    const login = new LoginPage(page);

    const products = new ProductsPage(page);

    // Open application
    await page.goto('https://www.saucedemo.com/');

    // Login
    await login.enterUserName('standard_user');

    await login.enterPassword('secret_sauce');

    await login.clickLoginButton();

    // Verify Products page
    await expect(page).toHaveURL(/inventory.html/);
s
    // Add product to cart
    await products.clickAddToCart();

    // Verify cart count
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Open cart
    await products.clickCartIcon();

    // Verify added product
    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

});
