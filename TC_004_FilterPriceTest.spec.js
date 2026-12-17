
const { test, expect } = require('@playwright/test');

const LoginPage = require('../page/Login');

const ProductsPage = require('../page/ProductsPage');

test('Verify price low to high filter', async ({ page }) => {

    const login = new LoginPage(page);

    const products = new ProductsPage(page);


    await page.goto('https://www.saucedemo.com/');

    
    await login.enterUserName('standard_user');

    await login.enterPassword('secret_sauce');

    await login.clickLoginButton();


    await expect(page).toHaveURL(/inventory.html/);


    await products.selectPriceLowToHigh();


    const prices = await products.getProductPrices();

    const actualPrices = prices.map(price =>
        Number(price.replace('$', ''))
    );

    
    const expectedPrices = [...actualPrices].sort((a, b) => a - b);


    expect(actualPrices).toEqual(expectedPrices);

});
