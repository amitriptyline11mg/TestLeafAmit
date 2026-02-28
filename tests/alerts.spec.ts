import { test, expect } from '@playwright/test';

test('alerts', async ({ page }) => {

  await page.goto('https://www.leafground.com/alert.xhtml');
  await page.locator("(//span[text()='Show'])[2]").click()
  await page.waitForTimeout(4000);

});

test(' Handle alert with Page.once', async ({ page }) => {

  page.once('dialog', myAlert => {
    const msg = myAlert.message();
    console.log(msg);

    const type = myAlert.type();
    console.log(type);
    myAlert.accept();

  })

  await page.goto('https://www.leafground.com/alert.xhtml');
  await page.locator("(//span[text()='Show'])[1]").click()
  await page.waitForTimeout(4000);
  await page.locator("(//span[text()='Show'])[1]").click()

})

test.only('Handle alert with Page.once', async ({ page }) => {

  page.once('dialog', myAlert => {
    const msg = myAlert.message();
    console.log(msg);

    const type = myAlert.type();
    console.log(type);

    if(type==='alert'){
      myAlert.accept();
    }else if(type==='confirm'){
        myAlert.accept();
    }
    

  })

  await page.goto('https://www.leafground.com/alert.xhtml');
  await page.locator("(//span[text()='Show'])[2]").click()
  await page.waitForTimeout(4000);
  await page.locator("(//span[text()='Show'])[1]").click()

})


/*
  url :https://www.leafground.com/alert.xhtml

  - get the type and message
  - click on Show button in confirm alert
  accept


  click on Show button in prompt alert
  accept("Dilip")
 
*/