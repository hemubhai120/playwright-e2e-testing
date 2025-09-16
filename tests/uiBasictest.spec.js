import { test, expect } from '@playwright/test';
import { promises } from 'dns';

test('function playwright test', async({page}) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    //css and xpath selector
    const username = page.getByRole('textbox', {name : 'Username'});
    await username.click();
    await username.fill('rahulshetty');
    await page.locator('#password').fill('learning');
    const signBtn =  page.locator('#signInBtn');
    await signBtn.click();
    const errorpopup = await page.locator('[style*=block]').textContent();
    await expect(errorpopup).toContain('Incorrect')
    console.log(errorpopup);
    const usertext = await page.locator('//i[normalize-space()="rahulshettyacademy"]').textContent();
    await username.fill('');
    await username.fill(usertext);
    //radio button
    await page.locator('.checkmark').last().click();
    const popup = await page.locator('.modal-body').textContent();
    console.log(popup);
    await page.locator('#okayBtn').click();
   await expect(page.getByRole('radio',{name: "User"})).toBeChecked();
    //blink
    const documenttext = page.locator('[href*=documents-request]');
    await expect(documenttext).toHaveAttribute('class','blinkingText');
    //drop down
    const dropdown =  page.locator('select.form-control');
    await dropdown.selectOption("consult");
    await signBtn.click();
    await expect(username).not.toBeVisible();
    console.log(await page.locator('.card-title').first().textContent());
      console.log(await page.locator('.card-body a').allTextContents());
});



test('windowhandle', async({browser}) => {
    const context = await browser.newContext();
    const page  = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
      const documenttext = page.locator('[href*=documents-request]');
      const [newPage] = await Promise.all(
        [
        context.waitForEvent('page'),
        documenttext.click(),
      ]
    )
    await expect(newPage.locator('.red')).toBeVisible();
    const text = await newPage.locator('.red').textContent();
    const arrayText = text.split("@")
    const domin = arrayText[1].split(" ")[0]
    console.log(domin);
     const username = page.getByRole('textbox', {name : 'Username'});
    await username.fill(domin);
    await page.pause();
})
