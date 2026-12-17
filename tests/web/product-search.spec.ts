/**
 * Test Case: Product Search Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Locate the main product search field and search for a known product
 * 3) Verify the search results page is displayed
 * 4) Verify the expected product appears in the results
 * 5) Verify the displayed product name matches the search criteria
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Product search flow @master @sanity @regression @web', async ({ homePage, searchPage }) => {
    const { productName } = Helper.getProductDetails();

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Search for a known product from the header search field', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('3) Verify the search results page is displayed', async () => {
        expect(await searchPage.isSearchResultsPageExists()).toBeTruthy();
    });

    await test.step('4) Verify the expected product appears in the results', async () => {
        const productNames = await searchPage.getProductNames();
        expect(productNames).toContain(productName);
    });

    await test.step('5) Verify the displayed product name matches the search criteria', async () => {
        const productNames = await searchPage.getProductNames();
        const matchingProduct = productNames.find((name) => name === productName);
        expect(matchingProduct).toBe(productName);
    });

    console.log('✅ ✔️ Product search completed successfully!');
});
