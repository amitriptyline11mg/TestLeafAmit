import test, { expect } from '@playwright/test'

test('handling the dynamic nested frame', async({page})=>{

    // Find by url
    const parentFrame = page.frame({url: 'page.xhtml'});

    //or
    const childframe = parentFrame?.childFrames();

    if(childframe){
        await childframe[0].locator('#button').click();
    }

})
// Handling 



test('handling window assertion', async({page})=>{

    await page.goto('hhs');
    const MFAPage = page.context().waitForEvent("page");
    await page.click('login');
    // a new page will pop up

    const authPage = await MFAPage
    await authPage.locator('#confirm').click()
    await page.click("#home") // home btn of original page

    await expect(page).toHaveTitle('Dashboard')

})