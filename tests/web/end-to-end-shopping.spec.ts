/**
 * Test Case: End-to-End Shopping Flow
 *
 * Tags: @master @end-to-end @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Register a new customer with dynamically generated data
 * 3) Verify successful registration and log out
 * 4) Log in again with the newly created credentials
 * 5) Search for a product, add it to cart, and validate the cart
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-end shopping flow @master @end-to-end @regression @web', async ({ page, homePage, registerPage, loginPage, myAccountPage, logoutPage, searchPage, productPage, cartPage }) => {
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = `${Date.now()}_${RandomDataUtil.getEmail()}`;
    const password = RandomDataUtil.getPassword(10);
    const { productName, productQuantity, totalPrice } = Helper.getProductDetails();
    const quantity = Number(productQuantity);

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Register a new customer with dynamically generated data', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        expect(await registerPage.isRegisterPageExists()).toBeTruthy();
        await registerPage.completeRegistration(firstName, lastName, email, password);
    });

    await test.step('3) Verify registration succeeds and log out', async () => {
        expect(await registerPage.isAccountCreated()).toBeTruthy();
        await registerPage.clickLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        await logoutPage.clickContinue();
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('4) Log in again with the newly created credentials', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
        await loginPage.login(email, password);
    });

    await test.step('5) Verify successful authentication', async () => {
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('6) Search for a known product and open its details page', async () => {
        await homePage.searchProduct(productName);
        expect(await searchPage.isSearchResultsPageExists()).toBeTruthy();
        expect(await searchPage.getProductNames()).toContain(productName);
        await searchPage.clickProduct(productName);
        expect(await productPage.isProductPageExists()).toBeTruthy();
        expect(await productPage.getProductName()).toBe(productName);
    });

    await test.step('7) Add the product to the cart', async () => {
        await productPage.setQuantity(quantity);
        await productPage.addToCart();
        expect(await productPage.getAddToCartConfirmation()).toContain(`Success: You have added ${productName} to your shopping cart!`);
    });

    await test.step('8) Open the shopping cart and verify product, quantity, price, and total', async () => {
        await productPage.clickShoppingCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
        expect(await cartPage.getProductNames()).toContain(productName);
        expect(await cartPage.getProductQuantity(productName)).toBe(productQuantity);
        expect(await cartPage.getProductUnitPrice(productName)).toBe(totalPrice);
        expect(await cartPage.getCartTotal()).toBe(totalPrice);
    });

    await test.step('9) Verify the journey finishes without errors', async () => {
        expect(await cartPage.isCartPageExists()).toBeTruthy();
        await expect(page.locator('.alert-danger').filter({ hasText: /error|warning/i })).toHaveCount(0);
    });

    console.log('✅ ✔️ End-to-end shopping journey completed successfully!');
});
