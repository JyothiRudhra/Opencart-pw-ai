/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account -> Register
 * 3) Verify the registration page is displayed
 * 4) Generate unique customer data
 * 5) Complete the registration form and accept the Privacy Policy
 * 6) Verify registration succeeds with account-created confirmation
 * 7) Verify the new account is available through My Account navigation
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User registration flow @master @sanity @regression @web', async ({ homePage, registerPage, myAccountPage }) => {
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = `${Date.now()}_${RandomDataUtil.getEmail()}`;
    const password = RandomDataUtil.getPassword(10);

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Navigate to My Account -> Register', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
    });

    await test.step('3) Verify the registration page is displayed', async () => {
        expect(await registerPage.isRegisterPageExists()).toBeTruthy();
    });

    await test.step('4) Complete registration with generated customer data', async () => {
        await registerPage.completeRegistration(firstName, lastName, email, password);
    });

    await test.step('5) Verify registration succeeds', async () => {
        expect(await registerPage.isAccountCreated()).toBeTruthy();
    });

    await test.step('6) Verify the new account is available through My Account navigation', async () => {
        await registerPage.clickMyAccount();
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log('✅ ✔️ User registration completed successfully!');
});
