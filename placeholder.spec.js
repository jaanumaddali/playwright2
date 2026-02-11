import {test,expect} from '@playwright/test';

test('placeholder locator demo',async({page}) =>
{
    await page.goto('https://www.amazon.in/')

    await page.getByPlaceholder('Search Amazon.in').fill('watches')
})