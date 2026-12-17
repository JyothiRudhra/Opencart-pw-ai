import { Page, Locator } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class SearchPage {
    private readonly page: Page;

    // Locators
    private readonly searchHeading: Locator;
    private readonly productLinks: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.searchHeading = page.locator('main h1').first();
        this.productLinks = page.locator('main h4 a');
    }

    /**
     * Verifies the search results page is displayed
     * @returns Promise<boolean> - true if the search results page is visible
     */
    async isSearchResultsPageExists(): Promise<boolean> {
        try {
            return await this.searchHeading.isVisible();
        } catch (error) {
            console.log(`Error checking search results page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product names displayed in the search results
     * @returns Promise<string[]> - List of product names
     */
    async getProductNames(): Promise<string[]> {
        const names = await this.productLinks.allInnerTexts();
        return names.map((name) => name.trim());
    }

    /**
     * Opens the product details page for the specified product
     * @param productName - Product name to open
     * @returns Promise<ProductPage> - Instance of the product page
     */
    async clickProduct(productName: string): Promise<ProductPage> {
        try {
            const productLink = this.page.locator('main h4').getByRole('link', { name: productName, exact: true }).first();
            await Promise.all([
                this.page.waitForURL(/route=product\/product|\/product\//),
                productLink.click(),
            ]);
            return new ProductPage(this.page);
        } catch (error) {
            console.log(`Error opening product page: ${error}`);
            throw error;
        }
    }
}
