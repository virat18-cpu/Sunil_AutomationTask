
class AddToCart {

    constructor(page) {

        this.page = page;

        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');

        this.cartIcon = page.locator('.shopping_cart_link');

        this.cartBadge = page.locator('.shopping_cart_badge');

        this.cartItem = page.locator('.inventory_item_name');
    }

    async clickAddToCart() {

        await this.addToCartButton.click();

    }

    async getCartCount() {

        return await this.cartBadge.textContent();

    }

    async clickCartIcon() {

        await this.cartIcon.click();

    }

    async getCartItemName() {

        return await this.cartItem.textContent();

    }

}

module.exports = ProductsPage;
