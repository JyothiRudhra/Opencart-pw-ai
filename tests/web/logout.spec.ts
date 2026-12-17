/**
 * Test Case: Customer Logout Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application and log in with valid credentials
 * 2) Verify authentication succeeds
 * 3) Navigate to the logout option and click Logout
 * 4) Verify the logout confirmation page is displayed
 * 5) Click Continue and verify the homepage redirect
 * 6) Verify authenticated account options are no longer available
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Customer logout flow @master @sanity @regression @web', async ({ homePage, loginPage, myAccountPage, logoutPage }) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Open the application and log in with valid credentials', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
        await loginPage.login(email, password);
    });

    await test.step('2) Verify authentication succeeds', async () => {
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('3) Navigate to the logout option and click Logout', async () => {
        await myAccountPage.clickLogout();
    });

    await test.step('4) Verify the logout confirmation page is displayed', async () => {
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    });

    await test.step('5) Click Continue and verify the homepage redirect', async () => {
        await logoutPage.clickContinue();
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('6) Verify authenticated account options are no longer available', async () => {
        expect(await homePage.isLogoutOptionVisible()).toBeFalsy();
        expect(await myAccountPage.isMyAccountPageExists()).toBeFalsy();
    });

    console.log('✅ ✔️ Customer logout completed successfully!');
});
