import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('FakeStore Products API Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const CATEGORY = 'electronics';

    // ---------------------------------------------------------
    // GET - All Products
    // ---------------------------------------------------------

    test('GET - All Products @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

        expect(response.status(), 'GET all products should return status 200').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Products response should be an array').toBeTruthy();
        expect(responseBody.length, 'Products array should not be empty').toBeGreaterThan(0);

        responseBody.forEach((product: any) => {
            expect(typeof product.id, 'Product id should be a number').toBe('number');
            expect(typeof product.title, 'Product title should be a string').toBe('string');
            expect(product.title.length, 'Product title should not be empty').toBeGreaterThan(0);
            expect(typeof product.price, 'Product price should be a number').toBe('number');
            expect(product.price, 'Product price should be greater than 0').toBeGreaterThan(0);
            expect(typeof product.category, 'Product category should be a string').toBe('string');
            expect(typeof product.image, 'Product image should be a string').toBe('string');
            expect(product.image.length, 'Product image should not be empty').toBeGreaterThan(0);
        });
    });

    // ---------------------------------------------------------
    // GET - Product by ID
    // ---------------------------------------------------------

    test('GET - Product by ID @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'GET product by ID should return status 200').toBe(200);

        const product = await response.json();

        expect(product.id, 'Returned product id should match requested id').toBe(PRODUCT_ID);
        expect(typeof product.title, 'Product title should be a string').toBe('string');
        expect(product.title.length, 'Product title should not be empty').toBeGreaterThan(0);
        expect(typeof product.price, 'Product price should be a number').toBe('number');
        expect(product.price, 'Product price should be greater than 0').toBeGreaterThan(0);
        expect(typeof product.description, 'Product description should be a string').toBe('string');
        expect(typeof product.category, 'Product category should be a string').toBe('string');
        expect(typeof product.image, 'Product image should be a string').toBe('string');
        expect(typeof product.rating.rate, 'Product rating rate should be a number').toBe('number');
        expect(typeof product.rating.count, 'Product rating count should be a number').toBe('number');
    });

    // ---------------------------------------------------------
    // GET - Products with Limit
    // ---------------------------------------------------------

    test('GET - Products with Limit @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'GET products with limit should return status 200').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Products response should be an array').toBeTruthy();
        expect(responseBody.length, 'Returned product count should match requested limit').toBe(LIMIT);
    });

    // ---------------------------------------------------------
    // GET - Sort Products Ascending
    // ---------------------------------------------------------

    test('GET - Sort Products Ascending @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'GET products sorted ascending should return status 200').toBe(200);

        const responseBody = await response.json();
        expect(Array.isArray(responseBody), 'Sorted products response should be an array').toBeTruthy();
        expect(responseBody.length, 'Sorted products array should not be empty').toBeGreaterThan(0);

        const productIds = responseBody.map((product: any) => product.id);
        const sortedAscending = [...productIds].sort((a, b) => a - b);

        expect(productIds, 'Product IDs should be in ascending order').toEqual(sortedAscending);
    });

    // ---------------------------------------------------------
    // GET - Sort Products Descending
    // ---------------------------------------------------------

    test('GET - Sort Products Descending @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'GET products sorted descending should return status 200').toBe(200);

        const responseBody = await response.json();
        expect(Array.isArray(responseBody), 'Sorted products response should be an array').toBeTruthy();
        expect(responseBody.length, 'Sorted products array should not be empty').toBeGreaterThan(0);

        const productIds = responseBody.map((product: any) => product.id);
        const sortedDescending = [...productIds].sort((a, b) => b - a);

        expect(productIds, 'Product IDs should be in descending order').toEqual(sortedDescending);
    });

    // ---------------------------------------------------------
    // GET - All Product Categories
    // ---------------------------------------------------------

    test('GET - All Product Categories @master @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);

        expect(response.status(), 'GET all product categories should return status 200').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Categories response should be an array').toBeTruthy();
        expect(responseBody.length, 'Categories array should not be empty').toBeGreaterThan(0);

        responseBody.forEach((category: any) => {
            expect(typeof category, 'Category should be a string').toBe('string');
            expect(category.length, 'Category should not be empty').toBeGreaterThan(0);
        });
    });

    // ---------------------------------------------------------
    // GET - Products by Category
    // ---------------------------------------------------------

    test('GET - Products by Category @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', CATEGORY);

        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'GET products by category should return status 200').toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody), 'Category products response should be an array').toBeTruthy();
        expect(responseBody.length, 'Category products array should not be empty').toBeGreaterThan(0);

        responseBody.forEach((product: any) => {
            expect(product.category, 'Every returned product should match the requested category').toBe(CATEGORY);
        });
    });

    // ---------------------------------------------------------
    // POST - Create Product
    // ---------------------------------------------------------

    test('POST - Create Product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();

        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: payload,
        });

        expect(response.status(), 'Create product should return status 201').toBe(201);

        const createdProduct = await response.json();

        expect(typeof createdProduct.id, 'Created product should return a numeric id').toBe('number');
        expect(createdProduct.id, 'Created product id should be greater than 0').toBeGreaterThan(0);
        expect(createdProduct.title, 'Created product title should match submitted data').toBe(payload.title);
        expect(createdProduct.price, 'Created product price should match submitted data').toBe(payload.price);
        expect(createdProduct.description, 'Created product description should match submitted data').toBe(payload.description);
        expect(createdProduct.image, 'Created product image should match submitted data').toBe(payload.image);
        expect(createdProduct.category, 'Created product category should match submitted data').toBe(payload.category);

        const cleanupResponse = await request.delete(`${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(createdProduct.id))}`);
        expect(cleanupResponse.status(), 'Cleanup delete should return status 200').toBe(200);
    });

    // ---------------------------------------------------------
    // PUT - Update Product
    // ---------------------------------------------------------

    test('PUT - Update Product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const route = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));

        const response = await request.put(`${BASE_URL}${route}`, {
            data: payload,
        });

        expect(response.status(), 'Update product should return status 200').toBe(200);

        const updatedProduct = await response.json();

        expect(updatedProduct.id, 'Returned product id should match requested id').toBe(PRODUCT_ID);
        expect(updatedProduct.title, 'Updated product title should match submitted data').toBe(payload.title);
        expect(updatedProduct.title.startsWith('Updated '), 'Updated product title should start with Updated').toBeTruthy();
        expect(updatedProduct.price, 'Updated product price should match submitted data').toBe(payload.price);
        expect(updatedProduct.description, 'Updated product description should match submitted data').toBe(payload.description);
        expect(updatedProduct.image, 'Updated product image should match submitted data').toBe(payload.image);
        expect(updatedProduct.category, 'Updated product category should match submitted data').toBe(payload.category);
    });

    // ---------------------------------------------------------
    // DELETE - Product
    // ---------------------------------------------------------

    test('DELETE - Product @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));

        const response = await request.delete(`${BASE_URL}${route}`);

        expect(response.status(), 'Delete product should return status 200').toBe(200);

        const deletedProduct = await response.json();

        expect(deletedProduct.id, 'Deleted product response id should match requested id').toBe(PRODUCT_ID);
        expect(typeof deletedProduct.title, 'Deleted product title should be a string').toBe('string');
        expect(typeof deletedProduct.price, 'Deleted product price should be a number').toBe('number');
    });
});
