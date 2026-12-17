
class ProductsPage {

    constructor(page) {

        this.page = page;

        this.sortDropdown = page.locator('.product_sort_container');

        this.productPrices = page.locator('.inventory_item_price');

        this.productNames = page.locator('.inventory_item_name');
    }

    async selectPriceLowToHigh() {

        await this.sortDropdown.selectOption('lohi');

    }

    async getProductPrices() {

        return await this.productPrices.allTextContents();

    }

}

module.exports = ProductsPage;
