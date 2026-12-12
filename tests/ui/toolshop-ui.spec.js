import { test, expect } from '@playwright/test';
import { ToolshopHomePage } from '../../pages/ToolshopHomePage.js';
import { ToolshopLoginPage } from '../../pages/ToolshopLoginPage.js';
import { skipIfCloudflareChallenge } from '../utils/cloudflareGuard.js';

test.describe('Suite UI - Toolshop', () => {
  test('PW-UI-TS-01: Abrir página principal y verificar que el catálogo sea visible', async ({ page }) => {
    const homePage = new ToolshopHomePage(page);
    await homePage.goto();
    await skipIfCloudflareChallenge(page);

    await expect(homePage.productTitles.first()).toBeVisible();
  });

  test('PW-UI-TS-02: Buscar un producto y verificar los resultados correspondientes', async ({ page }) => {
    const homePage = new ToolshopHomePage(page);
    await homePage.goto();
    await skipIfCloudflareChallenge(page);

    await homePage.searchProduct('Hammer');
    await expect(homePage.productTitles.first()).toContainText(/Hammer/i);
  });

  test('PW-UI-TS-03: Filtrar por categoría y verificar que se muestren los productos filtrados', async ({ page }) => {
    const homePage = new ToolshopHomePage(page);
    await homePage.goto();
    await skipIfCloudflareChallenge(page);

    await homePage.filterByCategory('Hand Tools');
    await expect(homePage.productTitles.first()).toBeVisible();
  });

  test('PW-UI-TS-04: Iniciar sesión correctamente y verificar el acceso exitoso', async ({ page }) => {
    const loginPage = new ToolshopLoginPage(page);
    await loginPage.goto();
    await skipIfCloudflareChallenge(page);

    await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');
    await expect(page).toHaveURL(/\/account/);
  });

  test('PW-UI-TS-05: Login inválido muestra mensaje de error', async ({ page }) => {
    const loginPage = new ToolshopLoginPage(page);
    await loginPage.goto();
    await skipIfCloudflareChallenge(page);

    await loginPage.login('usuario.invalido@test.com', 'claveIncorrecta123');
    await expect(loginPage.errorMessage.first()).toBeVisible();
  });
});