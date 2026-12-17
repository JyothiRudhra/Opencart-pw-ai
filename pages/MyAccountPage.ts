import { Page, Locator } from '@playwright/test';
import { LogoutPage } from './LogoutPage';

export class MyAccountPage {
    private readonly page: Page;

    // Locators
    private readonly accountHeading: Locator;
    private readonly editAccountInfoLink: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.accountHeading = page.locator('main').getByRole('heading', { name: 'My Account', exact: true }).first();
        this.editAccountInfoLink = page.getByRole('link', { name: 'Edit your account information' });
        this.logoutLink = page.locator('main').getByRole('link', { name: 'Logout', exact: true }).first();
    }

    /**
     * Verifies the My Account page is displayed
     * @returns Promise<boolean> - true if the My Account page is visible
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            return await this.accountHeading.isVisible();
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies the authenticated account navigation is visible
     * @returns Promise<boolean> - true if account navigation options are visible
     */
    async isAccountNavigationVisible(): Promise<boolean> {
        try {
            return await this.editAccountInfoLink.isVisible();
        } catch (error) {
            console.log(`Error checking account navigation: ${error}`);
            return false;
        }
    }

    /**
     * Logs out from the My Account page
     * @returns Promise<LogoutPage> - Instance of the logout page
     */
    async clickLogout(): Promise<LogoutPage> {
        try {
            await Promise.all([
                this.page.waitForURL(/route=account\/logout/),
                this.logoutLink.click(),
            ]);
            return new LogoutPage(this.page);
        } catch (error) {
            console.log(`Error logging out: ${error}`);
            throw error;
        }
    }
}
