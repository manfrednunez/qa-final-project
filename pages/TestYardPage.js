export class TestYardPage {
  constructor(page) {
    this.page = page;
    this.homeUrl = 'https://testyard.onrender.com';
    this.inputsUrl = 'https://testyard.onrender.com/practice/inputs';
    this.dynamicUrl = 'https://testyard.onrender.com/practice/dynamic-loading';

    // Formulario y dropdown (/practice/inputs)
    this.firstNameInput = page.getByRole('textbox', { name: /First name/i });
    this.lastNameInput = page.getByRole('textbox', { name: /Last name/i });
    this.emailInput = page.getByRole('textbox', { name: /Email/i });
    this.phoneInput = page.getByRole('textbox', { name: /Phone/i });
    this.passwordInput = page.getByPlaceholder(/min 8 characters/i);
    this.ageInput = page.getByRole('spinbutton', { name: /Age/i });
    this.addressInput = page.getByRole('textbox', { name: /Address/i });
    this.countrySelect = page.getByTestId('country');
    this.submitButton = page.getByRole('button', { name: /Submit/i });

    // Mensajes de validación y confirmación
    this.successMessage = page.getByText(/Thanks! Your form was submitted successfully\./i);
    this.emptyFormErrorMessage = page.getByText(/Please fix 7 errors and try again\./i);

    // Contenido dinámico (/practice/dynamic-loading) - Tarjeta 1: Hidden element
    this.startHiddenElementButton = page.getByTestId('start-hidden');
  }

  async gotoHome() {
    await this.page.goto(this.homeUrl);
  }

  async gotoInputs() {
    await this.page.goto(this.inputsUrl);
  }

  async gotoDynamic() {
    await this.page.goto(this.dynamicUrl);
  }

  async selectCountry(option) {
    await this.countrySelect.selectOption(option);
  }

  async fillForm({
    firstName,
    lastName,
    email,
    phone,
    password,
    age,
    address,
    gender,
    hobbies = [],
    country,
  }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(phone);
    await this.passwordInput.fill(password);
    await this.ageInput.fill(String(age));
    await this.addressInput.fill(address);

    if (gender) {
      await this.page.getByText(gender, { exact: true }).click();
    }

    for (const hobby of hobbies) {
      await this.page.getByText(hobby, { exact: true }).click();
    }

    if (country) {
      await this.selectCountry(country);
    }
  }

  async submitForm() {
    await this.submitButton.click();
  }

  async triggerHiddenElement() {
    await this.startHiddenElementButton.click();
  }
}