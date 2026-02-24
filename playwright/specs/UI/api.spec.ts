import { test, expect } from '@playwright/test';
import APIClient from '@helpers/api/apiClient';
import { Products, ErrorResponse } from '@interfaces/data.interfaces';

test.describe('API', () => {
  test('API 1: Get All Products List', async ({ page }) => {
    const apiClient = new APIClient(page);
    const response = await apiClient.getProductsList();
    expect(response.status()).toBe(200);
    const products = (await apiClient.parseResponse(response, 'products')) as Products[];
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
    products.forEach((product, index) => {
      expect(product, `Product at index ${index}`).toMatchObject({
        id: expect.any(Number),
        name: expect.any(String),
        price: expect.anything(),
        brand: expect.any(String),
        category: expect.any(Object)
      });
    });
  });
  test('API 2: POST To All Products List', async ({ page }) => {
    const apiClient = new APIClient(page);
    const response = await apiClient.postProductsList({});
    expect(response.status()).toBe(200);
    const responseBody = (await apiClient.parseResponse(response)) as ErrorResponse;
    expect(responseBody.responseCode).toBe(405);
    expect(responseBody.message).toBe('This request method is not supported.');
  });
});
