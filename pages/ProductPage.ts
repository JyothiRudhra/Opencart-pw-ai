import { Page, Locator } from '@playwright/test';
import { CartPage } from './CartPage';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly productHeading: Locator;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;
    private readonly shoppingCartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productHeading = page.locator('main h1').first();
        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
        this.successAlert = page.locator('.alert-success').first();
        this.shoppingCartLink = page.getByRole('link', { name: /Shopping Cart/ }).first();
    }

    /**
     * Verifies the product details page is displayed
     * @returns Promise<boolean> - true if the product page is visible
     */
    async isProductPageExists(): Promise<boolean> {
        try {
            return await this.productHeading.isVisible();
        } catch (error) {
            console.log(`Error checking product page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the displayed product name
     * @returns Promise<string> - Product name text
     */
    async getProductName(): Promise<string> {
        return (await this.productHeading.innerText()).trim();
    }

    /**
     * Sets the product quantity
     * @param quantity - Quantity to set
     */
    async setQuantity(quantity: number): Promise<void> {
        await this.quantityInput.fill(String(quantity));
    }

    /**
     * Adds the product to the shopping cart
     */
    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    /**
     * Gets the product-added success message
     * @returns Promise<string> - Success message text
     */
    async getAddToCartConfirmation(): Promise<string> {
        return (await this.successAlert.innerText()).trim();
    }

    /**
     * Opens the shopping cart page
     * @returns Promise<CartPage> - Instance of the cart page
     */
    async clickShoppingCart(): Promise<CartPage> {
        try {
            await Promise.all([
                this.page.waitForURL(/route=checkout\/cart/),
                this.shoppingCartLink.click(),
            ]);
            return new CartPage(this.page);
        } catch (error) {
            console.log(`Error opening shopping cart: ${error}`);
            throw error;
        }
    }
}
