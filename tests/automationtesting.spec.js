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

      test('Verfys the Accordion', async ({ page }) => {
      await page.goto('https://automationtesting.co.uk/buttons.html');
      await page.pause();
 page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Button One' }).click();
      });

   test('testcase1', async({page})=> {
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
      const emailField = page.getByPlaceholder('Email');
      await expect(emailField).toBeVisible();
      await emailField.click();
      await emailField.fill("hello");
      const emailField1 = page.getByPlaceholder('Email').textContent();
      await expect(emailField1).toEqual('hello');
      await emailField.clear();
      await expect(emailField1).not.toEqual('hello');


      // //or
      // await page.getByPlaceholder('Email').click();
      // await page.getByPlaceholder('Email').fill('Hello');
      // await expect()
      // await page.pause();
      const Heading = page.getByText('CaterOrange').last();
      await expect(Heading).toHaveCSS('font-weight', '700');
      });

      test('validate new tab opens after clicking button', async ({ page, context }) => {
  // Go to your main page
  await page.goto('https://automationtesting.co.uk/browserTabs.html');

  // Click the button that opens new tab
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),   // Wait for new tab
    page.click('[type="submit"]'),   // Action that triggers the new tab
  ]);

  // Wait until the new tab is fully loaded
  await newPage.waitForLoadState();

  // Validate something in the new tab (for example title or URL)
  //await expect(newPage).toHaveURL('https://www.google.com/?zx=1758547828294&no_sw_cr=1');
  await expect(newPage).toHaveTitle('Google')

  // Optionally, close the new tab
  await newPage.close();
});

  test('testcase4', async({page})=> {
   await page.goto('https://automationtesting.co.uk/');
  
   await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'Homepage' }).click();
  await page.getByRole('heading', { name: 'Testing Arena' }).click();
  await page.getByRole('link', { name: 'Automation Testing Test Arena' }).click();
  await expect(page.getByRole('heading', { name: 'Testing Arena' })).toBeVisible();
  await expect(page.locator('h1')).toContainText('Testing Arena');
  await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'Actions' }).click();
  await page.getByText('Click and Hold!').click();
  await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'Buttons' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Button One' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Button One' }).click();
  await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'Browser Tabs' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Open Tab' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('img', { name: 'Google' }).click();
  await page1.getByRole('button', { name: 'Google Search' }).click();
  await page1.getByRole('link', { name: 'About' }).click();
   await page.pause();
  });

  test('test78', async ({ page }) => {
  await page.goto('https://automationtesting.co.uk/');
  await page.getByRole('heading', { name: 'Testing Arena' }).click();
  await page.getByRole('link', { name: 'Automation Testing Test Arena' }).click();
  await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'Actions' }).click();
  await page.getByRole('heading', { name: 'Actions' }).click();
  await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'Calculator (JS)' }).click();
  await page.getByRole('cell', { name: '2' }).click();
  await page.getByRole('cell', { name: '-' }).click();
  await page.getByRole('button', { name: '6' }).click();
  await page.getByRole('button', { name: '=' }).click();
  await page.getByRole('button', { name: 'c' }).click();
  await page.getByRole('button', { name: '4' }).click();
  await page.getByRole('button', { name: '+' }).click();
  await page.getByRole('button', { name: '6' }).click();
  await page.getByRole('button', { name: '=' }).click();
  await page.locator('#result').click();
  await expect(page.locator('#result')).toHaveValue('10');
  await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'Date Picker' }).click();
  await page.getByRole('textbox', { name: 'Please select Date Time' }).click();
  await page.getByLabel('September 24,').first().click();
  await page.getByLabel('September 24,').first().click();
  await page.locator('#main').click();
  await page.getByRole('textbox', { name: 'Select Date..' }).click();
  await page.locator('div').filter({ hasText: 'September Wk363738394041' }).getByLabel('September 17,').click();
  await page.getByRole('textbox', { name: 'Select Date..' }).fill('2025-09-17');
  await page.getByRole('textbox', { name: 'Please select Time' }).click();
  await page.getByRole('textbox', { name: 'Scroll to increment' }).nth(1).click();
  await page.locator('.flatpickr-time.time24hr > div:nth-child(3) > .arrowUp').dblclick();
  await page.locator('#main').click();
  await page.getByRole('button', { name: 'RESET' }).click();
  await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'Hidden Elements' }).click();
  await page.getByRole('button', { name: 'Toggle' }).click();
});

test.only('test7899', async ({ page }) => {
  await page.goto('https://automationtesting.co.uk/');
  await page.getByRole('link', { name: ' Toggle' }).click();
  await page.getByRole('link', { name: 'iFrames' }).click();
  await page.getByText('<p>Your browser does not').first().contentFrame().getByRole('link', { name: ' Toggle' }).click();
  await page.getByText('<p>Your browser does not').first().contentFrame().getByRole('link', { name: 'Accordion' }).click();
  await page.getByText('<p>Your browser does not').first().contentFrame().getByRole('heading', { name: 'Accordion Test' }).click();
  await page.locator('#header').click();
//  await page.pause();
  await expect(page.getByText('IFrame').nth(0)).toBeVisible();
  await expect(page.getByText('<p>Your browser does not').first().contentFrame().getByRole('link', { name: ' Toggle' })).toBeVisible();

   await expect(page.getByText('<p>Your browser does not').first().contentFrame().getByText('Accordion Test').first()).toBeVisible();
      await page.pause();
});
});