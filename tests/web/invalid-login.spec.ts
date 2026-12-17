/**
 * Test Case: Invalid Customer Login
 *
 * Tags: @master @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account -> Login
 * 3) Enter invalid credentials and submit
 * 4) Verify authentication fails with the expected warning
 * 5) Verify the customer is not authenticated
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Invalid customer login @master @regression @web', async ({ homePage, loginPage, myAccountPage }) => {
    const invalidEmail = RandomDataUtil.getEmail();
    const invalidPassword = RandomDataUtil.getPassword();
    const expectedWarning = 'Warning: No match for E-Mail Address and/or Password.';

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Navigate to My Account -> Login', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('3) Enter invalid credentials and submit', async () => {
        await loginPage.login(invalidEmail, invalidPassword);
    });

    await test.step('4) Verify authentication fails with the expected warning', async () => {
        expect(await loginPage.getWarningMessage()).toBe(expectedWarning);
    });

    await test.step('5) Verify the customer is not authenticated', async () => {
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
        expect(await myAccountPage.isMyAccountPageExists()).toBeFalsy();
    });

    console.log('✅ ✔️ Invalid customer login rejected as expected!');
});
