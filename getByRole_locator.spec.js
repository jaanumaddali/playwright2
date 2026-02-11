import {test,expect} from '@playwright/test';

test('getByRole locator demo',async({page}) =>
{
     await page.goto('https://parabank.parasoft.com/parabank/index.htm')

     await page.getByRole("link",{name:"Forgot login info?"}).click()

})

test('getByRole2',async({page}) =>
{
    await page.goto('https://parabank.parasoft.com/parabank/index.htm')
    
    await page.getByRole("link",{name:"Register"}).click()
})