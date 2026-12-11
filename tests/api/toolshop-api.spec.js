import { test, expect } from '@playwright/test';

const TOOLSHOP_URL = process.env.BASE_URL_TOOLSHOP || 'https://api.practicesoftwaretesting.com';

test.describe('Toolshop API - Matriz PW-API-TS', () => {
  test('PW-API-TS-01: GET /products - Paginación, estructura JSON y precios numéricos (200)', async ({ request }) => {
    const response = await request.get(`${TOOLSHOP_URL}/products`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.data)).toBeTruthy();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body).toHaveProperty('current_page');
    expect(body).toHaveProperty('last_page');

    const firstProduct = body.data[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(typeof firstProduct.price).toBe('number');
  });

  test('PW-API-TS-02: GET /products/{productId} - Producto con ID inexistente (404)', async ({ request }) => {
    const response = await request.get(`${TOOLSHOP_URL}/products/non-existent-id-999999`);
    expect(response.status()).toBe(404);
  });

  test('PW-API-TS-03: GET /categories - Estructura de categorías id, name y slug (200)', async ({ request }) => {
    const response = await request.get(`${TOOLSHOP_URL}/categories`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    const categories = Array.isArray(body) ? body : body.data;
    expect(Array.isArray(categories)).toBeTruthy();
    expect(categories.length).toBeGreaterThan(0);

    expect(categories[0]).toHaveProperty('id');
    expect(categories[0]).toHaveProperty('name');
    expect(categories[0]).toHaveProperty('slug');
  });

  test('PW-API-TS-04: GET /brands - Listado de marcas id y name (200)', async ({ request }) => {
    const response = await request.get(`${TOOLSHOP_URL}/brands`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    const brands = Array.isArray(body) ? body : body.data;
    expect(Array.isArray(brands)).toBeTruthy();
    expect(brands.length).toBeGreaterThan(0);

    expect(brands[0]).toHaveProperty('id');
    expect(brands[0]).toHaveProperty('name');
  });

  test('PW-API-TS-05: GET /users - Sin encabezado Authorization retorna 401', async ({ request }) => {
    const response = await request.get(`${TOOLSHOP_URL}/users`);
    expect(response.status()).toBe(401);
  });
});