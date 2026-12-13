import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL_TESTYARD || 'https://testyard.onrender.com';
const SANDBOX_ID =
  process.env.TESTYARD_SANDBOX_ID ||
  process.env.SANDBOX_ID ||
  'uohvpd6mw';

test.describe('TestYard API - Matriz PW-API-TY', () => {
  const headers = {
    'X-Sandbox': SANDBOX_ID,
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  test('PW-API-TY-01: GET /api/products - Validar esquema y estructura del listado de productos (200)', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/api/products`, { headers });
    expect(response.status()).toBe(200);

    const body = await response.json();
    const products = Array.isArray(body) ? body : body.data;
    expect(Array.isArray(products)).toBeTruthy();

    if (products.length > 0) {
      expect(products[0]).toHaveProperty('id');
      expect(products[0]).toHaveProperty('name');
    }
  });

  test('PW-API-TY-02: GET /api/products/{id} - Consultar producto existente (200)', async ({ request }) => {
    const listRes = await request.get(`${BASE_URL}/api/products`, { headers });
    expect(listRes.status()).toBe(200);

    const listBody = await listRes.json();
    const products = Array.isArray(listBody) ? listBody : listBody.data ?? listBody.products;
    const firstId = products[0].id;

    const itemRes = await request.get(`${BASE_URL}/api/products/${firstId}`, { headers });
    expect(itemRes.status()).toBe(200);

    const itemBody = await itemRes.json();
    const product = itemBody.data ?? itemBody.product ?? itemBody;
    expect(product.id).toBe(firstId);
  });

  test('PW-API-TY-03: POST /api/orders + GET /api/orders/{id} - Crear y consultar orden', async ({ request }) => {
    const listRes = await request.get(`${BASE_URL}/api/products`, { headers });
    const listBody = await listRes.json();
    const products = Array.isArray(listBody) ? listBody : listBody.data ?? listBody.products;
    const productId = products.find(product => product.stock > 0).id;

    const stamp = Date.now();
    const orderRes = await request.post(`${BASE_URL}/api/orders`, {
      headers,
      data: {
        items: [{ productId, qty: 1 }],
        customer: {
          name: `QA Customer ${stamp}`,
          email: `qa.order.${stamp}@example.test`,
          address: 'Calle Principal 123, San Jose',
        },
      },
    });

    expect([200, 201]).toContain(orderRes.status());
    const orderBody = await orderRes.json();
    const order = orderBody.data ?? orderBody.order ?? orderBody;
    const orderId = order.id ?? order.orderId;

    if (orderId) {
      const getOrderRes = await request.get(`${BASE_URL}/api/orders/${orderId}`, { headers });
      expect(getOrderRes.status()).toBe(200);
    }
  });

  test('PW-API-TY-04: PUT /api/users/{id} - Actualizar usuario con ID inexistente (404)', async ({ request }) => {
    const response = await request.put(`${BASE_URL}/api/users/999999999`, {
      headers,
      data: { name: 'Non Existent User' },
    });

    expect(response.status()).toBe(404);
  });

  test('PW-API-TY-05: POST /api/orders - Cuerpo inválido retorna 400 o 422 (Negativo)', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/api/orders`, {
      headers,
      data: {},
    });

    expect([400, 422]).toContain(response.status());
    
    
  });
});