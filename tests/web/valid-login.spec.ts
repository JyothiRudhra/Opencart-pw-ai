/**
 * Test Case: Valid Customer Login
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account -> Login
 * 3) Verify the login page is displayed
 * 4) Enter valid credentials and submit the login form
 * 5) Verify successful authentication
 * 6) Verify the My Account dashboard and navigation are visible
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Valid customer login @master @sanity @regression @web', async ({ homePage, loginPage, myAccountPage }) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Navigate to My Account -> Login', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
    });

    await test.step('3) Verify the login page is displayed', async () => {
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('4) Enter valid credentials and submit', async () => {
        await loginPage.login(email, password);
    });

    await test.step('5) Verify successful authentication', async () => {
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('6) Verify the My Account dashboard navigation is visible', async () => {
        expect(await myAccountPage.isAccountNavigationVisible()).toBeTruthy();
    });

    console.log('✅ ✔️ Valid customer login completed successfully!');
});
