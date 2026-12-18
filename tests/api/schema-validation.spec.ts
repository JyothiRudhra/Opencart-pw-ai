import * as path from 'path';
import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

test.describe('FakeStore JSON Schema Validation API Tests', () => {
    // ---------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------

    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID || 1);
    const USER_ID = Number(process.env.USER_ID || 1);
    const CART_ID = Number(process.env.CART_ID || 1);
    const ajv = new Ajv({ allErrors: true });

    // ---------------------------------------------------------
    // Schema - Product Response
    // ---------------------------------------------------------

    test('Schema - Product Response @master @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'GET product by ID should return status 200').toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/product_api_schema.json'));
        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `Product response failed schema validation: ${ajv.errorsText(validate.errors)}`).toBeTruthy();
    });

    // ---------------------------------------------------------
    // Schema - User Response
    // ---------------------------------------------------------

    test('Schema - User Response @master @regression @api', async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'GET user by ID should return status 200').toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/user_api_schema.json'));
        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `User response failed schema validation: ${ajv.errorsText(validate.errors)}`).toBeTruthy();
    });

    // ---------------------------------------------------------
    // Schema - Cart Response
    // ---------------------------------------------------------

    test('Schema - Cart Response @master @regression @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'GET cart by ID should return status 200').toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson(path.resolve(__dirname, '../../api/schemas/cart_api_schema.json'));
        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `Cart response failed schema validation: ${ajv.errorsText(validate.errors)}`).toBeTruthy();
    });
});
