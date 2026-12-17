import { Page, Locator } from '@playwright/test';
import { HomePage } from './HomePage';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly logoutHeading: Locator;
    private readonly continueLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.logoutHeading = page.getByRole('heading', { name: 'Account Logout' });
        this.continueLink = page.getByRole('link', { name: 'Continue', exact: true });
    }

    /**
     * Verifies the logout confirmation page is displayed
     * @returns Promise<boolean> - true if the logout page is visible
     */
    async isLogoutPageExists(): Promise<boolean> {
        try {
            return await this.logoutHeading.isVisible();
        } catch (error) {
            console.log(`Error checking logout page: ${error}`);
            return false;
        }
    }

    /**
     * Continues from the logout confirmation page to the home page
     * @returns Promise<HomePage> - Instance of the home page
     */
    async clickContinue(): Promise<HomePage> {
        try {
            await Promise.all([
                this.page.waitForURL(/route=common\/home/),
                this.continueLink.click(),
            ]);
            return new HomePage(this.page);
        } catch (error) {
            console.log(`Error continuing from logout page: ${error}`);
            throw error;
        }
    }
}
