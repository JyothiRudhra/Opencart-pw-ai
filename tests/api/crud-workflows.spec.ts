import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe.serial('FakeStore CRUD Workflow API Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    // ---------------------------------------------------------
    // Workflow - Product Create -> Update -> Delete
    // ---------------------------------------------------------

    test('Workflow - Product Create Update Delete @master @end-to-end @regression @api', async ({ request }) => {
        const productPayload = RandomDataUtil.generateProductPayload();
        const updatedProductPayload = RandomDataUtil.generateUpdatedProductPayload();

        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, {
            data: productPayload,
        });

        expect(createResponse.status(), 'Create product should return status 201').toBe(201);

        const createdProduct = await createResponse.json();
        expect(createdProduct.id, 'Created product should return an id').toBeTruthy();

        const productId = createdProduct.id;

        const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(productId));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
            data: updatedProductPayload,
        });

        expect(updateResponse.status(), 'Update product should return status 200').toBe(200);

        const updatedProduct = await updateResponse.json();
        expect(updatedProduct.id, 'Updated product id should match the created product id').toBe(productId);
        expect(updatedProduct.title, 'Updated product title should match updated values').toBe(updatedProductPayload.title);
        expect(updatedProduct.price, 'Updated product price should match updated values').toBe(updatedProductPayload.price);
        expect(updatedProduct.description, 'Updated product description should match updated values').toBe(updatedProductPayload.description);
        expect(updatedProduct.image, 'Updated product image should match updated values').toBe(updatedProductPayload.image);
        expect(updatedProduct.category, 'Updated product category should match updated values').toBe(updatedProductPayload.category);

        const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(productId));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Delete product should return status 200').toBe(200);
    });

    // ---------------------------------------------------------
    // Workflow - User Create -> Update -> Delete
    // ---------------------------------------------------------

    test('Workflow - User Create Update Delete @master @end-to-end @regression @api', async ({ request }) => {
        const userPayload = RandomDataUtil.generateUserPayload();
        const updatedUserPayload = RandomDataUtil.generateUserUpdatePayload();

        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
            data: userPayload,
        });

        expect(createResponse.status(), 'Create user should return status 201').toBe(201);

        const createdUser = await createResponse.json();
        expect(createdUser.id, 'Created user should return an id').toBeTruthy();

        const userId = createdUser.id;

        const updateRoute = Routes.UPDATE_USER.replace('{id}', String(userId));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
            data: updatedUserPayload,
        });

        expect(updateResponse.status(), 'Update user should return status 200').toBe(200);

        const updatedUser = await updateResponse.json();
        expect(updatedUser.username, 'Updated username should match updated values').toBe(updatedUserPayload.username);
        expect(updatedUser.email, 'Updated email should match updated values').toBe(updatedUserPayload.email);
        expect(updatedUser.name, 'Updated name should match updated values').toEqual(updatedUserPayload.name);
        expect(updatedUser.address, 'Updated address should match updated values').toEqual(updatedUserPayload.address);
        expect(updatedUser.phone, 'Updated phone should match updated values').toBe(updatedUserPayload.phone);

        const deleteRoute = Routes.DELETE_USER.replace('{id}', String(userId));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Delete user should return status 200').toBe(200);
    });

    // ---------------------------------------------------------
    // Workflow - Cart Create -> Update -> Delete
    // ---------------------------------------------------------

    test('Workflow - Cart Create Update Delete @master @end-to-end @regression @api', async ({ request }) => {
        const cartPayload = RandomDataUtil.generateCartPayload(USER_ID);

        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
            data: cartPayload,
        });

        expect(createResponse.status(), 'Create cart should return status 201').toBe(201);

        const createdCart = await createResponse.json();
        expect(createdCart.id, 'Created cart should return an id').toBeTruthy();
        expect(createdCart.userId, 'Created cart userId should match submitted data').toBe(cartPayload.userId);
        expect(createdCart.products, 'Created cart products should match submitted data').toEqual(cartPayload.products);

        const cartId = createdCart.id;
        const updatedProducts = createdCart.products.map((product: any, index: number) =>
            index === 0 ? { ...product, quantity: product.quantity + 1 } : product
        );
        const updatedCartPayload = {
            userId: createdCart.userId,
            date: createdCart.date,
            products: updatedProducts,
        };

        const updateRoute = Routes.UPDATE_CART.replace('{id}', String(cartId));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, {
            data: updatedCartPayload,
        });

        expect(updateResponse.status(), 'Update cart should return status 200').toBe(200);

        const updatedCart = await updateResponse.json();
        expect(updatedCart.id, 'Updated cart id should match the created cart id').toBe(cartId);
        expect(updatedCart.products, 'Updated cart products should reflect the changed quantity').toEqual(updatedProducts);
        expect(updatedCart.products[0].quantity, 'Updated product quantity should be incremented').toBe(updatedProducts[0].quantity);

        const deleteRoute = Routes.DELETE_CART.replace('{id}', String(cartId));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Delete cart should return status 200').toBe(200);
    });
});
