import {test,expect} from '@playwright/test';

test('getbytext locator demo',async({page}) =>
{
    await page.goto('https://parabank.parasoft.com/parabank/index.htm')

    await page.getByText('Forgot login info?').click()
})

test('getbylabel locator demo',async({page}) =>
{
    await page.goto('https://login.salesforce.com/')

    await page.getByLabel('username').fill('janu')
})