import { Page, Locator } from '@playwright/test';
import { RegisterPage } from './RegisterPage';
import { LoginPage } from './LoginPage';
import { SearchPage } from './SearchPage';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly logo: Locator;
    private readonly myAccountDropdown: Locator;
    private readonly myAccountToggle: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly searchInput: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.logo = page.getByRole('img', { name: 'Your Store' }).first();
        this.myAccountDropdown = page.locator('.dropdown', { hasText: 'My Account' }).first();
        this.myAccountToggle = this.myAccountDropdown.locator('a.dropdown-toggle');
        this.registerLink = this.myAccountDropdown.getByRole('link', { name: 'Register', exact: true });
        this.loginLink = this.myAccountDropdown.getByRole('link', { name: 'Login', exact: true });
        this.searchInput = page.getByRole('textbox', { name: 'Search' });
        this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
    }

    /**
     * Verifies the home page is displayed
     * @returns Promise<boolean> - true if the home page is visible
     */
    async isHomePageExists(): Promise<boolean> {
        try {
            return await this.logo.isVisible();
        } catch (error) {
            console.log(`Error checking home page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the My Account dropdown menu
     */
    async clickMyAccount(): Promise<void> {
        await this.myAccountToggle.click();
    }

    /**
     * Opens the registration page
     * @returns Promise<RegisterPage> - Instance of the registration page
     */
    async clickRegister(): Promise<RegisterPage> {
        try {
            await Promise.all([
                this.page.waitForURL(/route=account\/register/),
                this.registerLink.click(),
            ]);
            return new RegisterPage(this.page);
        } catch (error) {
            console.log(`Error opening registration page: ${error}`);
            throw error;
        }
    }

    /**
     * Opens the login page
     * @returns Promise<LoginPage> - Instance of the login page
     */
    async clickLogin(): Promise<LoginPage> {
        try {
            await Promise.all([
                this.page.waitForURL(/route=account\/login/),
                this.loginLink.click(),
            ]);
            return new LoginPage(this.page);
        } catch (error) {
            console.log(`Error opening login page: ${error}`);
            throw error;
        }
    }

    /**
     * Searches for a product from the header search field
     * @param productName - Product name to search for
     * @returns Promise<SearchPage> - Instance of the search results page
     */
    async searchProduct(productName: string): Promise<SearchPage> {
        try {
            await this.searchInput.fill(productName);
            await Promise.all([
                this.page.waitForURL(/route=product\/search/),
                this.searchInput.press('Enter'),
            ]);
            return new SearchPage(this.page);
        } catch (error) {
            console.log(`Error searching for product: ${error}`);
            throw error;
        }
    }

    /**
     * Verifies whether the Logout option is displayed
     * @returns Promise<boolean> - true if the Logout link is visible
     */
    async isLogoutOptionVisible(): Promise<boolean> {
        try {
            return await this.logoutLink.isVisible();
        } catch (error) {
            console.log(`Error checking logout option: ${error}`);
            return false;
        }
    }
}
