import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly loginHeading: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly warningMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.loginHeading = page.getByRole('heading', { name: 'Returning Customer' });
        this.emailInput = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.warningMessage = page.locator('.alert-danger');
    }

    /**
     * Verifies the login page is displayed
     * @returns Promise<boolean> - true if the login page is visible
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            return await this.loginHeading.isVisible();
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Logs in with the supplied credentials, leaving blank values empty
     * @param email - Customer email address
     * @param password - Customer password
     */
    async login(email: string, password: string): Promise<void> {
        try {
            if (email.trim() !== '') {
                await this.emailInput.fill(email);
            }
            if (password.trim() !== '') {
                await this.passwordInput.fill(password);
            }
            await this.loginButton.click();
            const success = this.page.waitForURL(/route=account\/account/).then(() => 'success', () => 'error');
            const failure = this.warningMessage.waitFor({ state: 'visible' }).then(() => 'failure', () => 'error');
            await Promise.race([success, failure]);
        } catch (error) {
            console.log(`Error logging in: ${error}`);
            throw error;
        }
    }

    /**
     * Gets the login warning message
     * @returns Promise<string> - Warning message text
     */
    async getWarningMessage(): Promise<string> {
        return (await this.warningMessage.innerText()).trim();
    }
}
