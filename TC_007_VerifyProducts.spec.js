
const { test, expect } = require('@playwright/test');

const ProductsPage = require('../Pages/ProductsPage');

test.describe('Verify Product Images', () => {

    let productsPage;

    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');

        await page.locator('#password').fill('secret_sauce');

        await page.locator('#login-button').click();

        productsPage = new ProductsPage(page);

    });

    test('Verify All Product Images', async () => {

        const result = await productsPage.verifyProductImages();

        expect(result).toBe(true);

    });

});
