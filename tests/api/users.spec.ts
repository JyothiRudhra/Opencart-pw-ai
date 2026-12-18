import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import { Routes } from "../../api/endpoints/routes";
import { RandomDataUtil } from "../../utils/dataGenerator";

dotenv.config();

test.describe("FakeStore Users API Tests", () => {
  // ---------------------------------------------------------
  // Configuration
  // ---------------------------------------------------------

  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const USER_ID = Number(process.env.USER_ID || 1);
  const LIMIT = Number(process.env.LIMIT || 3);

  // ---------------------------------------------------------
  // GET - All Users
  // ---------------------------------------------------------

  test("GET - All Users @master @sanity @api", async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

    expect(response.status(), "GET all users should return status 200").toBe(
      200,
    );

    const responseBody = await response.json();

    expect(
      Array.isArray(responseBody),
      "Users response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Users array should not be empty",
    ).toBeGreaterThan(0);

    responseBody.forEach((user: any) => {
      expect(typeof user.id, "User id should be a number").toBe("number");
      expect(typeof user.username, "User username should be a string").toBe(
        "string",
      );
      expect(typeof user.email, "User email should be a string").toBe("string");
    });
  });

  // ---------------------------------------------------------
  // GET - User by ID
  // ---------------------------------------------------------

  test("GET - User by ID @master @regression @api", async ({ request }) => {
    const route = Routes.GET_USER_BY_ID.replace("{id}", String(USER_ID));

    const response = await request.get(`${BASE_URL}${route}`);

    expect(response.status(), "GET user by ID should return status 200").toBe(
      200,
    );

    const user = await response.json();

    expect(user.id, "Returned user id should match requested id").toBe(USER_ID);
    expect(typeof user.email, "User email should be a string").toBe("string");
    expect(typeof user.username, "User username should be a string").toBe(
      "string",
    );
  });

  // ---------------------------------------------------------
  // GET - Users with Limit
  // ---------------------------------------------------------

  test("GET - Users with Limit @master @regression @api", async ({
    request,
  }) => {
    const route = Routes.GET_USERS_WITH_LIMIT.replace("{limit}", String(LIMIT));

    const response = await request.get(`${BASE_URL}${route}`);

    expect(
      response.status(),
      "GET users with limit should return status 200",
    ).toBe(200);

    const responseBody = await response.json();

    expect(
      Array.isArray(responseBody),
      "Users response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Returned user count should match requested limit",
    ).toBe(LIMIT);
  });

  // ---------------------------------------------------------
  // GET - Sort Users Ascending
  // ---------------------------------------------------------

  test("GET - Sort Users Ascending @master @regression @api", async ({
    request,
  }) => {
    const route = Routes.GET_USERS_SORTED.replace("{order}", "asc");

    const response = await request.get(`${BASE_URL}${route}`);

    expect(
      response.status(),
      "GET users sorted ascending should return status 200",
    ).toBe(200);

    const responseBody = await response.json();
    expect(
      Array.isArray(responseBody),
      "Sorted users response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Sorted users array should not be empty",
    ).toBeGreaterThan(0);

    const userIds = responseBody.map((user: any) => user.id);
    const sortedAscending = [...userIds].sort((a, b) => a - b);

    expect(userIds, "User IDs should be in ascending order").toEqual(
      sortedAscending,
    );
  });

  // ---------------------------------------------------------
  // GET - Sort Users Descending
  // ---------------------------------------------------------

  test("GET - Sort Users Descending @master @regression @api", async ({
    request,
  }) => {
    const route = Routes.GET_USERS_SORTED.replace("{order}", "desc");

    const response = await request.get(`${BASE_URL}${route}`);

    expect(
      response.status(),
      "GET users sorted descending should return status 200",
    ).toBe(200);

    const responseBody = await response.json();
    expect(
      Array.isArray(responseBody),
      "Sorted users response should be an array",
    ).toBeTruthy();
    expect(
      responseBody.length,
      "Sorted users array should not be empty",
    ).toBeGreaterThan(0);

    const userIds = responseBody.map((user: any) => user.id);
    const sortedDescending = [...userIds].sort((a, b) => b - a);

    expect(userIds, "User IDs should be in descending order").toEqual(
      sortedDescending,
    );
  });

  // ---------------------------------------------------------
  // POST - Create User
  // ---------------------------------------------------------

  test("POST - Create User @master @regression @api", async ({ request }) => {
    const payload = RandomDataUtil.generateUserPayload();

    const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, {
      data: payload,
    });

    expect(response.status(), "Create user should return status 201").toBe(201);

    const createdUser = await response.json();

    expect(
      typeof createdUser.id,
      "Created user should return a numeric id",
    ).toBe("number");
    expect(
      createdUser.id,
      "Created user id should be greater than 0",
    ).toBeGreaterThan(0);

    const cleanupResponse = await request.delete(
      `${BASE_URL}${Routes.DELETE_USER.replace("{id}", String(createdUser.id))}`,
    );
    expect(
      cleanupResponse.status(),
      "Cleanup delete should return status 200",
    ).toBe(200);
  });

  // ---------------------------------------------------------
  // PUT - Update User
  // ---------------------------------------------------------

  test("PUT - Update User @master @regression @api", async ({ request }) => {
    const payload = RandomDataUtil.generateUserUpdatePayload();
    const route = Routes.UPDATE_USER.replace("{id}", String(USER_ID));

    const response = await request.put(`${BASE_URL}${route}`, {
      data: payload,
    });

    expect(response.status(), "Update user should return status 200").toBe(200);

    const updatedUser = await response.json();

    expect(
      updatedUser.username,
      "Updated username should match submitted data",
    ).toBe(payload.username);
    expect(
      updatedUser.username.startsWith("updated-"),
      "Updated username should start with updated-",
    ).toBeTruthy();
    expect(updatedUser.email, "Updated email should match submitted data").toBe(
      payload.email,
    );
    expect(
      updatedUser.name.firstname,
      "Updated first name should match submitted data",
    ).toBe(payload.name.firstname);
    expect(
      updatedUser.name.lastname,
      "Updated last name should match submitted data",
    ).toBe(payload.name.lastname);
    expect(updatedUser.phone, "Updated phone should match submitted data").toBe(
      payload.phone,
    );
  });

  // ---------------------------------------------------------
  // DELETE - User
  // ---------------------------------------------------------

  test("DELETE - User @master @regression @api", async ({ request }) => {
    const route = Routes.DELETE_USER.replace("{id}", String(USER_ID));

    const response = await request.delete(`${BASE_URL}${route}`);

    expect(response.status(), "Delete user should return status 200").toBe(200);

    const deletedUser = await response.json();

    expect(
      deletedUser.id,
      "Deleted user response id should match requested id",
    ).toBe(USER_ID);
    expect(
      typeof deletedUser.email,
      "Deleted user email should be a string",
    ).toBe("string");
    expect(
      typeof deletedUser.username,
      "Deleted user username should be a string",
    ).toBe("string");
  });
});
