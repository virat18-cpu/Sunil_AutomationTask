
class ProductsPage {

    constructor(page) {
        this.page = page;

        this.productTitle = page.locator('.title');
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.productImages = page.locator('.inventory_item_img img');
        this.addToCartButtons = page.locator('.btn_inventory');
    }

    async verifyProductsPageTitle() {
        return await this.productTitle.textContent();
    }

    async getProductCount() {
        return await this.productItems.count();
    }

    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    async getProductPrices() {
        return await this.productPrices.allTextContents();
    }

    async verifyProductImages() {
        const count = await this.productImages.count();

        for (let i = 0; i < count; i++) {
            const image = this.productImages.nth(i);
            await image.waitFor({ state: 'visible' });

            const isVisible = await image.isVisible();

            if (!isVisible) {
                return false;
            }
        }

        return true;
    }

    async verifyAddToCartButtons() {
        const count = await this.addToCartButtons.count();

        for (let i = 0; i < count; i++) {
            const button = this.addToCartButtons.nth(i);

            if (!(await button.isVisible())) {
                return false;
            }
        }

        return true;
    }
}

module.exports = ProductsPage;
