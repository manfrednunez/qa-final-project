import { test, expect } from '@playwright/test';
import { TestYardPage } from '../../pages/TestYardPage.js';

test.describe('Suite UI - TestYard', () => {
  test('PW-UI-TY-01: Abrir página principal y verificar que la página sea visible', async ({ page }) => {
    const testYard = new TestYardPage(page);
    await testYard.gotoHome();

    await expect(page.getByRole('heading', { name: /Free QA practice website/i })).toBeVisible();
  });

  test('PW-UI-TY-02: Completar formulario y verificar que los datos queden ingresados correctamente', async ({ page }) => {
    const testYard = new TestYardPage(page);
    await testYard.gotoInputs();

    await testYard.fillForm({
      firstName: 'Manfred',
      lastName: 'Nunez',
      email: 'manfred.test@example.com',
      phone: '8888777700',
      password: 'Password123!',
      age: 32,
      address: 'San Rafael, Alajuela',
      gender: 'Male',
      hobbies: ['Cycling'],
      country: 'Colombia',
    });

    await expect(testYard.firstNameInput).toHaveValue('Manfred');
    await expect(testYard.emailInput).toHaveValue('manfred.test@example.com');

    await testYard.submitForm();
    await expect(testYard.successMessage).toBeVisible();
  });

  test('PW-UI-TY-03: Enviar formulario vacío y verificar que aparezcan los mensajes de validación', async ({ page }) => {
    const testYard = new TestYardPage(page);
    await testYard.gotoInputs();

    await testYard.submitForm();
    await expect(testYard.emptyFormErrorMessage).toBeVisible();
  });

  test('PW-UI-TY-04: Interactuar con dropdown y verificar que la opción quede seleccionada', async ({ page }) => {
    const testYard = new TestYardPage(page);
    await testYard.gotoInputs();

    await testYard.selectCountry('Colombia');
    await expect(testYard.countrySelect).toHaveValue('Colombia');
  });

  test('PW-UI-TY-05: Validar contenido dinámico y verificar que el elemento sea visible después de cargar', async ({ page }) => {
    const testYard = new TestYardPage(page);
    await testYard.gotoDynamic();

    await testYard.triggerHiddenElement();
    const hiddenBlock = page.getByTestId('start-hidden').locator('..').locator('..');
    await expect(hiddenBlock.locator('p, span, div').filter({ hasText: /\S+/ }).last()).toBeVisible({ timeout: 10000 });
  });
});