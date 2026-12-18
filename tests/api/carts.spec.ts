import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { RandomDataUtil } from "../../utils/dataGenerator";

dotenv.config();

test.describe("FakeStore Carts API Tests", () => {
  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const CART_ID = Number(process.env.CART_ID || 1);
  const USER_ID = Number(process.env.USER_ID || 1);
  const LIMIT = Number(process.env.LIMIT || 3);
  const START_DATE = process.env.START_DATE || "2019-12-10";
  const END_DATE = process.env.END_DATE || "2020-10-10";

  // ---------------------------------------------------------
  // GET - All Carts
  // ---------------------------------------------------------

  test("GET - All Carts @master @sanity @api", async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

    expect(response.status(), "GET all carts should return status 200").toBe(
      200,
    );

    const responseBody = await response.json();

    expect(
      Array.isArray(responseBody),
      "Carts response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Carts array should not be empty",
    ).toBeGreaterThan(0);

    responseBody.forEach((cart: any) => {
      expect(typeof cart.id, "Cart id should be a number").toBe("number");
      expect(typeof cart.userId, "Cart userId should be a number").toBe(
        "number",
      );
      expect(
        Array.isArray(cart.products),
        "Cart products should be an array",
      ).toBeTruthy();
    });
  });

  // ---------------------------------------------------------
  // GET - Cart by ID
  // ---------------------------------------------------------

  test("GET - Cart by ID @master @regression @api", async ({ request }) => {
    const route = Routes.GET_CART_BY_ID.replace("{id}", String(CART_ID));

    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), "GET cart by ID should return status 200").toBe(
      200,
    );

    const cart = await response.json();

    expect(cart.id, "Returned cart id should match requested id").toBe(CART_ID);
    expect(typeof cart.userId, "Cart userId should be a number").toBe("number");
    expect(
      Array.isArray(cart.products),
      "Cart products should be an array",
    ).toBeTruthy();
  });

  // ---------------------------------------------------------
  // GET - Carts by Date Range
  // ---------------------------------------------------------

  test("GET - Carts by Date Range @master @regression @api", async ({
    request,
  }) => {
    const route = Routes.GET_CARTS_BY_DATE_RANGE.replace(
      "{startdate}",
      START_DATE,
    ).replace("{enddate}", END_DATE);

    const response = await request.get(`${BASE_URL}${route}`);

    expect(
      response.status(),
      "GET carts by date range should return status 200",
    ).toBe(200);

    const responseBody = await response.json();

    expect(
      Array.isArray(responseBody),
      "Carts response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Carts array for the date range should not be empty",
    ).toBeGreaterThan(0);

    const startTime = new Date(`${START_DATE}T00:00:00.000Z`).getTime();
    const endTime = new Date(`${END_DATE}T23:59:59.999Z`).getTime();

    responseBody.forEach((cart: any) => {
      const cartTime = new Date(cart.date).getTime();
      expect(
        Number.isNaN(cartTime),
        `Cart date should be valid: ${cart.date}`,
      ).toBeFalsy();
      expect(
        cartTime,
        `Cart date ${cart.date} should be on or after start date`,
      ).toBeGreaterThanOrEqual(startTime);
      expect(
        cartTime,
        `Cart date ${cart.date} should be on or before end date`,
      ).toBeLessThanOrEqual(endTime);
    });
  });

  // ---------------------------------------------------------
  // GET - User Cart
  // ---------------------------------------------------------

  test("GET - User Cart @master @regression @api", async ({ request }) => {
    const route = Routes.GET_USER_CART.replace("{userId}", String(USER_ID));

    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), "GET user cart should return status 200").toBe(
      200,
    );

    const responseBody = await response.json();

    expect(
      Array.isArray(responseBody),
      "User carts response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "User carts array should not be empty",
    ).toBeGreaterThan(0);

    responseBody.forEach((cart: any) => {
      expect(
        cart.userId,
        "Every returned cart should belong to the requested user",
      ).toBe(USER_ID);
    });
  });

  // ---------------------------------------------------------
  // GET - Carts with Limit
  // ---------------------------------------------------------

  test("GET - Carts with Limit @master @regression @api", async ({
    request,
  }) => {
    const route = Routes.GET_CARTS_WITH_LIMIT.replace("{limit}", String(LIMIT));

    const response = await request.get(`${BASE_URL}${route}`);

    expect(
      response.status(),
      "GET carts with limit should return status 200",
    ).toBe(200);

    const responseBody = await response.json();

    expect(
      Array.isArray(responseBody),
      "Carts response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Returned cart count should match requested limit",
    ).toBe(LIMIT);
  });

  // ---------------------------------------------------------
  // GET - Sort Carts Ascending
  // ---------------------------------------------------------

  test("GET - Sort Carts Ascending @master @regression @api", async ({
    request,
  }) => {
    const route = Routes.GET_CARTS_SORTED.replace("{order}", "asc");

    const response = await request.get(`${BASE_URL}${route}`);

    expect(
      response.status(),
      "GET carts sorted ascending should return status 200",
    ).toBe(200);

    const responseBody = await response.json();
    expect(
      Array.isArray(responseBody),
      "Sorted carts response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Sorted carts array should not be empty",
    ).toBeGreaterThan(0);

    const cartIds = responseBody.map((cart: any) => cart.id);
    const sortedAscending = [...cartIds].sort((a, b) => a - b);

    expect(cartIds, "Cart IDs should be in ascending order").toEqual(
      sortedAscending,
    );
  });

  // ---------------------------------------------------------
  // GET - Sort Carts Descending
  // ---------------------------------------------------------

  test("GET - Sort Carts Descending @master @regression @api", async ({
    request,
  }) => {
    const route = Routes.GET_CARTS_SORTED.replace("{order}", "desc");

    const response = await request.get(`${BASE_URL}${route}`);

    expect(
      response.status(),
      "GET carts sorted descending should return status 200",
    ).toBe(200);

    const responseBody = await response.json();
    expect(
      Array.isArray(responseBody),
      "Sorted carts response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Sorted carts array should not be empty",
    ).toBeGreaterThan(0);

    const cartIds = responseBody.map((cart: any) => cart.id);
    const sortedDescending = [...cartIds].sort((a, b) => b - a);

    expect(cartIds, "Cart IDs should be in descending order").toEqual(
      sortedDescending,
    );
  });

  // ---------------------------------------------------------
  // POST - Create Cart
  // ---------------------------------------------------------

  test("POST - Create Cart @master @regression @api", async ({ request }) => {
    const payload = RandomDataUtil.generateCartPayload(USER_ID);

    const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, {
      data: payload,
    });

    expect(response.status(), "Create cart should return status 201").toBe(201);

    const createdCart = await response.json();

    expect(
      typeof createdCart.id,
      "Created cart should return a numeric id",
    ).toBe("number");
    expect(
      createdCart.id,
      "Created cart id should be greater than 0",
    ).toBeGreaterThan(0);
    expect(
      createdCart.userId,
      "Created cart userId should match submitted data",
    ).toBe(payload.userId);
    expect(
      createdCart.products,
      "Created cart products should match submitted data",
    ).toEqual(payload.products);

    const cleanupResponse = await request.delete(
      `${BASE_URL}${Routes.DELETE_CART.replace("{id}", String(createdCart.id))}`,
    );
    expect(
      cleanupResponse.status(),
      "Cleanup delete should return status 200",
    ).toBe(200);
  });

  // ---------------------------------------------------------
  // PUT - Update Cart
  // ---------------------------------------------------------

  test("PUT - Update Cart @master @regression @api", async ({ request }) => {
    const basePayload = RandomDataUtil.generateCartPayload(USER_ID);
    const updatedProducts = basePayload.products.map(
      (product: any, index: number) =>
        index === 0 ? { ...product, quantity: product.quantity + 1 } : product,
    );
    const updatedPayload = {
      ...basePayload,
      products: updatedProducts,
    };
    const route = Routes.UPDATE_CART.replace("{id}", String(CART_ID));

    const response = await request.put(`${BASE_URL}${route}`, {
      data: updatedPayload,
    });

    expect(response.status(), "Update cart should return status 200").toBe(200);

    const updatedCart = await response.json();

    expect(updatedCart.id, "Returned cart id should match requested id").toBe(
      CART_ID,
    );
    expect(
      updatedCart.userId,
      "Updated cart userId should match submitted data",
    ).toBe(updatedPayload.userId);
    expect(
      updatedCart.products,
      "Updated cart products should reflect the changed quantity",
    ).toEqual(updatedProducts);
    expect(
      updatedCart.products[0].quantity,
      "Updated product quantity should be incremented",
    ).toBe(updatedProducts[0].quantity);
  });

  // ---------------------------------------------------------
  // DELETE - Cart
  // ---------------------------------------------------------

  test("DELETE - Cart @master @regression @api", async ({ request }) => {
    const route = Routes.DELETE_CART.replace("{id}", String(CART_ID));

    const response = await request.delete(`${BASE_URL}${route}`);

    expect(response.status(), "Delete cart should return status 200").toBe(200);

    const deletedCart = await response.json();

    expect(
      deletedCart.id,
      "Deleted cart response id should match requested id",
    ).toBe(CART_ID);
    expect(
      typeof deletedCart.userId,
      "Deleted cart userId should be a number",
    ).toBe("number");
    expect(
      Array.isArray(deletedCart.products),
      "Deleted cart products should be an array",
    ).toBeTruthy();
  });
});
