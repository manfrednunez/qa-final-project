import { test, expect } from '@playwright/test';
import { ToolshopHomePage } from '../../pages/ToolshopHomePage.js';
import { ToolshopLoginPage } from '../../pages/ToolshopLoginPage.js';

test.describe('Suite UI - Toolshop', () => {
  test('PW-UI-TS-01: Abrir página principal y verificar que el catálogo sea visible', async ({ page }) => {
    const homePage = new ToolshopHomePage(page);
    await homePage.goto();

    await expect(homePage.productTitles.first()).toBeVisible({ timeout: 10000 });
  });

  test('PW-UI-TS-02: Buscar un producto y verificar los resultados correspondientes', async ({ page }) => {
    const homePage = new ToolshopHomePage(page);
    await homePage.goto();

    await homePage.searchProduct('Hammer');
    await expect(homePage.productTitles.first()).toContainText(/Hammer/i, { timeout: 10000 });
  });

  test('PW-UI-TS-03: Filtrar por categoría y verificar que se muestren los productos filtrados', async ({ page }) => {
    const homePage = new ToolshopHomePage(page);
    await homePage.goto();

    await homePage.filterByCategory('Hand Tools');
    await expect(homePage.productTitles.first()).toBeVisible({ timeout: 10000 });
  });

  test('PW-UI-TS-04: Iniciar sesión correctamente y verificar el acceso exitoso', async ({ page }) => {
    const loginPage = new ToolshopLoginPage(page);
    await loginPage.goto();

    await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');
    await expect(page).toHaveURL(/\/account/, { timeout: 10000 });
  });

  test('PW-UI-TS-05: Login inválido muestra mensaje de error', async ({ page }) => {
    const loginPage = new ToolshopLoginPage(page);
    await loginPage.goto();

    await loginPage.login('usuario.invalido@test.com', 'claveIncorrecta123');
    await expect(loginPage.errorMessage.first()).toBeVisible({ timeout: 10000 });
  });
});