const { test, expect } = require('@playwright/test')

//testsuite
test.describe('E2E AutomationTesting', () => {
   //1st testcases
   test('Verfying the HomePage', async ({ page}) => {


      await page.goto('https://automationtesting.co.uk/')
      await page.pause();
      const validateHeading = await page.locator('[class="logo"]').textContent();
      console.log(validateHeading);  //print
      await expect(validateHeading).toContain('Automation Testing');   //check
      expect(await page.getByText('Testing Arena')).toBeVisible();
      //validate toggle
      const toggleBtn = page.locator('[class="toggle"]');
      await expect(toggleBtn).toBeEnabled();
      await toggleBtn.click();
      await page.waitForTimeout(2000);
      await expect(page.locator("//*[text()='Menu']")).toBeVisible();
   });

   //2nd testcases
   test('Verfying the Accordion', async ({ page }) => {
      await page.goto('https://automationtesting.co.uk/');
      await page.pause();
      const toggleBtn = page.locator('[class="toggle"]');
      await expect(toggleBtn).toBeEnabled();
      await toggleBtn.click();
      await page.getByText('Accordion').first().click();
      //await page.pause();
      const validateHeading = await page.locator('[id="content"]').textContent();
      console.log(validateHeading);  //print
      await expect(validateHeading).toContain('Accordion Test');
      //radio button validation
      const radioButton = page.locator('[class="accordion-header"]');
      const radioContent = page.locator('[class="accordion-content"]');
      await page.waitForTimeout(2000);
      await radioButton.nth(0).click();
      await expect(radioContent.first()).toBeVisible();
      const paragrafh1 = await page.locator('[class="accordion-content"]').first().textContent();
      console.log(paragrafh1);
      await expect(paragrafh1).toContain('Testing is a repetitive process.');
      await page.getByText('Platform Portability').click();
      await page.waitForTimeout(3000)
      await expect(radioContent.first()).toBeHidden();
      await radioButton.nth(1).click();
      await page.getByRole('link',{name:" Toggle"}).click();
      await page.pause();
   });

   test.only('testcase1', async({page})=> {
      await page.goto("https://app.caterorange.com/");
      const tittle = await page.title();
      console.log(tittle);
      //check:1
      const headerName = await page.getByText('CaterOrange');
      await expect(headerName).toBeVisible();
      //check:2
      const headNames =await page.getByText('CaterOrange').textContent();
      await expect(headNames).toEqual('CaterOrange');
      console.log(headNames);
      //check email fill
      // await page.pause();
      // const emailField = page.getByPlaceholder('Email');
      // await expect(emailField).toBeVisible();
      // await emailField.click();
      // await emailField.fill("hello");
      // //or
      // await page.getByPlaceholder('Email').click();
      // await page.getByPlaceholder('Email').fill('Hello');
      // await page.pause();
      const Heading = page.getByText('CaterOrange').last();
      await expect(Heading).toHaveCSS('font-weight', '700');
      })
});