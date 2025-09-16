import { expect, test } from "@playwright/test"

test.only('login clinet page', async ({page}) => {
 await page.goto('https://rahulshettyacademy.com/client/');
 await page.locator('#userEmail').fill('anshika@gmail.com');
 await page.locator('#userPassword').pressSequentially('Iamking@000');
  await page.pause();
 await page.locator('.btn-block').click();
 await page.locator('.card-body b').first().waitFor({state: 'visible'});
 await page.pause();
 console.log(await page.locator('.card-body b').allTextContents());


 const productName = "Fav Gucci";
 const products =  page.locator('.card-body');
 const count = await products.count();
     for (let i=0; i < count; i++){
        if(await products.nth(i).locator('b').textContent() === productName){
            //add to cart
            await products.nth(i).locator('text=Add To Cart').click();
            break;
        }
     }
     await page.locator('[routerlink*=cart]').click();
     await page.locator("div li").first().waitFor();
     const boole = await page.locator("h3:has-text('Fav Gucci')").isVisible();
    expect(boole).toBeTruthy();
    await page.locator('button[type="button"]').last().click();
    await page.locator("(//input[@type='text'])[2]").fill('567');
    await page.getByPlaceholder("Select Country").pressSequentially('Ind');
    const dropdown = await page.locator('.ta-results');
    await dropdown.waitFor();
    const optioncount = await dropdown.locator('button').count();
    for (let i=0;i< optioncount; i++){
        const text = await dropdown.locator('button').nth(i).textContent();
        if(text === ' India'){
            await dropdown.locator('button').nth(i).click();
            break;
        }

    }
await page.locator('.action__submit').click();
const textid  = await page.locator('label[class="ng-star-inserted"]').textContent();
console.log(textid);
const arrayText = await textid.split("|");
const textIDnew = arrayText[1].split(" ")[0]
console.log(textIDnew);
    await page.pause();
await page.locator('.btn-custom').nth(1).click();


    });