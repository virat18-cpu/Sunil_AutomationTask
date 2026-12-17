
class ProductImage {

    constructor(page) {

        this.page = page;

        this.productImages = page.locator('.inventory_item_img img');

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

            const imageLoaded = await image.evaluate(img => {
                return img.complete && img.naturalWidth > 0;
            });

            if (!imageLoaded) {
                return false;
            }
        }

        return count === 6;
    }
}

module.exports = ProductsPage;
