import { Page, Locator } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly cartHeading: Locator;
    private readonly productRows: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.cartHeading = page.locator('main').getByRole('heading', { name: /Shopping Cart/ }).first();
        this.productRows = page.locator('main table tbody tr');
    }

    /**
     * Verifies the shopping cart page is displayed
     * @returns Promise<boolean> - true if the cart page is visible
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            return await this.cartHeading.isVisible();
        } catch (error) {
            console.log(`Error checking shopping cart page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product names in the shopping cart
     * @returns Promise<string[]> - List of product names
     */
    async getProductNames(): Promise<string[]> {
        const rows = await this.productRows.all();
        const names: string[] = [];
        for (const row of rows) {
            const name = await row.locator('td').nth(1).locator('a').first().innerText();
            names.push(name.trim());
        }
        return names;
    }

    /**
     * Gets the displayed quantity for a product in the cart
     * @param productName - Product name
     * @returns Promise<string> - Quantity value
     */
    async getProductQuantity(productName: string): Promise<string> {
        const row = this.productRows.filter({ hasText: productName }).first();
        return await row.locator('input[name="quantity"]').inputValue();
    }

    /**
     * Gets the unit price displayed for a product in the cart
     * @param productName - Product name
     * @returns Promise<string> - Unit price text
     */
    async getProductUnitPrice(productName: string): Promise<string> {
        const row = this.productRows.filter({ hasText: productName }).first();
        return (await row.locator('td').nth(4).innerText()).trim();
    }

    /**
     * Gets the applicable cart total
     * @returns Promise<string> - Cart total text
     */
    async getCartTotal(): Promise<string> {
        const totalRow = this.page
            .locator('main table tfoot tr')
            .filter({ has: this.page.getByRole('cell', { name: 'Total', exact: true }) });
        return (await totalRow.locator('td').nth(1).innerText()).trim();
    }
}
