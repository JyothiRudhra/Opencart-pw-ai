/**
 * Test Case: Add Product to Cart
 *
 * Tags: @master @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Search for a known product and open its details page
 * 3) Verify the product details are displayed
 * 4) Set the required quantity and add the product to the cart
 * 5) Verify the product-added confirmation message
 * 6) Open the shopping cart and verify product and quantity
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Add product to cart @master @regression @web', async ({ homePage, searchPage, productPage, cartPage }) => {
    const { productName, productQuantity } = Helper.getProductDetails();
    const quantity = Number(productQuantity);

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Search for the product and open its details page', async () => {
        await homePage.searchProduct(productName);
        expect(await searchPage.isSearchResultsPageExists()).toBeTruthy();
        await searchPage.clickProduct(productName);
    });

    await test.step('3) Verify the product details are displayed', async () => {
        expect(await productPage.isProductPageExists()).toBeTruthy();
        expect(await productPage.getProductName()).toBe(productName);
    });

    await test.step('4) Set the quantity and add the product to the cart', async () => {
        await productPage.setQuantity(quantity);
        await productPage.addToCart();
    });

    await test.step('5) Verify the product-added confirmation message', async () => {
        const confirmation = await productPage.getAddToCartConfirmation();
        expect(confirmation).toContain(`Success: You have added ${productName} to your shopping cart!`);
    });

    await test.step('6) Open the shopping cart and verify the product and quantity', async () => {
        await productPage.clickShoppingCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
        expect(await cartPage.getProductNames()).toContain(productName);
        expect(await cartPage.getProductQuantity(productName)).toBe(String(quantity));
    });

    console.log('✅ ✔️ Product added to cart successfully!');
});
