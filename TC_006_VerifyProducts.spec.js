
const { test, expect } = require('@playwright/test');
const ProductsPage = require('../Pages/ProductsPage');

test.describe('Verify Products Functionality', () => {

    let productsPage;

    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');

        await page.locator('#login-button').click();

        productsPage = new ProductsPage(page);
    });

    test('Verify Products Page Title', async () => {

        const title = await productsPage.verifyProductsPageTitle();

        expect(title).toBe('Products');
    });

    test('Verify Total Product Count', async () => {

        const count = await productsPage.getProductCount();

        expect(count).toBe(6);
    });

    test('Verify Product Names', async () => {

        const names = await productsPage.getProductNames();

        expect(names.length).toBe(6);
        expect(names).toContain('Sauce Labs Backpack');
    });

    test('Verify Product Prices', async () => {

        const prices = await productsPage.getProductPrices();

        expect(prices.length).toBe(6);

        for (const price of prices) {
            expect(price).toMatch(/^\$\d+\.\d{2}$/);
        }
    });

    test('Verify Product Images', async () => {

        const result = await productsPage.verifyProductImages();

        expect(result).toBe(true);
    });

    test('Verify Add To Cart Buttons', async () => {

        const result = await productsPage.verifyAddToCartButtons();

        expect(result).toBe(true);
    });

});
