import { Page, Locator } from '@playwright/test';
import { MyAccountPage } from './MyAccountPage';
import { LogoutPage } from './LogoutPage';

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly registerHeading: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;
    private readonly successHeading: Locator;
    private readonly myAccountLink: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.registerHeading = page.getByRole('heading', { name: 'Register Account' });
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.emailInput = page.getByRole('textbox', { name: 'E-Mail' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.privacyPolicyCheckbox = page.locator('input[type="checkbox"]').last();
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.successHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!' });
        this.myAccountLink = page.locator('main').getByRole('link', { name: 'My Account', exact: true }).first();
        this.logoutLink = page.locator('main').getByRole('link', { name: 'Logout', exact: true }).first();
    }

    /**
     * Verifies the registration page is displayed
     * @returns Promise<boolean> - true if the registration page is visible
     */
    async isRegisterPageExists(): Promise<boolean> {
        try {
            return await this.registerHeading.isVisible();
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Completes the registration form and submits it
     * @param firstName - Customer first name
     * @param lastName - Customer last name
     * @param email - Customer email address
     * @param password - Customer password
     */
    async completeRegistration(firstName: string, lastName: string, email: string, password: string): Promise<void> {
        try {
            await this.firstNameInput.fill(firstName);
            await this.lastNameInput.fill(lastName);
            await this.emailInput.fill(email);
            await this.passwordInput.fill(password);
            await this.privacyPolicyCheckbox.check();
            await Promise.all([
                this.page.waitForURL(/route=account\/success/),
                this.continueButton.click(),
            ]);
        } catch (error) {
            console.log(`Error completing registration: ${error}`);
            throw error;
        }
    }

    /**
     * Verifies the account-created confirmation is displayed
     * @returns Promise<boolean> - true if the account creation confirmation is visible
     */
    async isAccountCreated(): Promise<boolean> {
        try {
            return await this.successHeading.isVisible();
        } catch (error) {
            console.log(`Error checking account creation confirmation: ${error}`);
            return false;
        }
    }

    /**
     * Navigates to the My Account page from the confirmation page
     * @returns Promise<MyAccountPage> - Instance of the My Account page
     */
    async clickMyAccount(): Promise<MyAccountPage> {
        try {
            await Promise.all([
                this.page.waitForURL(/route=account\/account/),
                this.myAccountLink.click(),
            ]);
            return new MyAccountPage(this.page);
        } catch (error) {
            console.log(`Error navigating to My Account page: ${error}`);
            throw error;
        }
    }

    /**
     * Logs out from the registration confirmation page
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
