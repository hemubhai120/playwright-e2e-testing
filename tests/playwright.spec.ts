import test, { expect } from "@playwright/test";

test('function e2e testing ', async({page})=> {
    //await = pending/inprogress/complete/failed,
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const username =  page.locator('[id="username"]');
await username.click();
await username.fill('thotaprasanna10@gmail.com');
await page.locator('//input[@id="password"]').fill('thota12345');
await page.pause();
const userCheckbox =  await page.locator('[class="checkmark"]').first().isChecked();
if(!userCheckbox){
await page.locator('[class="checkmark"]').last().click();
await page.locator('[id="okayBtn"]').waitFor({state:'visible', timeout: 2000});
await page.locator('[id="okayBtn"]').click();
}
await page.locator('[id="signInBtn"]').click();
const error = await page.locator('[style*=block]').textContent();
console.log(error);
await expect(error).toContain('Incorrect');
// correct cerd
await username.clear();
// assertions

await expect(page.locator('[for="username"]')).toBeVisible();
await expect(page.locator('[class="checkmark"]').last()).toBeChecked();
await expect(page.locator('[id="signInBtn"]')).toBeEnabled();

await page.locator('[for="username"]').isVisible();
await page.locator('[id="signInBtn"]').isDisabled();
console.log(await page.locator('[id="signInBtn"]').isEnabled());

console.log(await page.locator('[class="logo"]'));  //print
await expect(page.locator('[class="logo"]').textContent()).toBeTruthy 
});


