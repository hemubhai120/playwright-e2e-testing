
const { test, expect } = require('@playwright/test');
test('Verify the home page title', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
    await expect(page.locator('[class*="text-lg md:text-2xl font-bold "]')).toBeVisible();
});
test('Verify the veg lunch image', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
    await expect(page.getByRole('image', { name: "Veg Lunch 1PM" })).toBeVisible();
});
test('Verify the veg lunch text', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
    await expect(page.getByText('Veg Lunch 1PM')).toBeVisible();
});
test('Verify the veg lunch price', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
    await page.locator('[class="text-lg font-semibold text-teal-700"]').nth(0).click();
});
test.only('Verify the veg lunch price up button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
    await page.locator('[class*="w-8 h-8 flex items-center text-xl justify-center "]').nth(0).click();
});
test('Verify the veg lunch price down button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
    await page.locator('[class*="w-8 h-8 flex items-center justify-center "]').nth(0).click();
});
test('Verify the veg lunch price button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Non - veg lunch image', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Non - veg lunch text', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Non - veg lunch price', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Non -veg lunch price up button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Non -veg lunch price down button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Non -veg lunch price button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the snacks 4pm image', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the snacks 4pm price ', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the snacks 4pm price up button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the snacks 4pm price down button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the snacks 4pm price button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the my orders button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Place New Order', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Contact Us', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the My Cart', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the my orders buttons', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Contact Usk', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the settings ', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the settings name field ,gmail field,password,newpassword password field ,', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('verify the settings new password field eye button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('verify the settings confirm password field eye button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Corporate Meals', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Delivering high-quality corporate catering solutions tailored to your business needs', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Quick Links', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Home button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the my orders buttono', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Cart button', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Contact Us button ', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('verify the Support text ', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the FAQ', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Manage Addresses', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Account Settings', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Policies', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Shipping Policy button ', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Terms & Conditions', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Cancellation & Refunds', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Privacy Policy', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Terms & Conditions', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Cancellation & Refund', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
    await page.locator('[type="submit"]').click();
});
test('Verify the Privacy Policys', async ({ page }) => {
    await page.goto("https://app.caterorange.com/");
    const emailField = page.getByPlaceholder('Email');
    await emailField.fill('thotaprasannak@gmail.com');
    const passwordField = page.getByPlaceholder('Password');
    await passwordField.fill('Prasanna@6');
});
