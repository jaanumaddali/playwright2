import {test,expect} from '@playwright/test';

test('getbyaltext demo',async({page}) =>
{
    await page.goto('https://www.bookswagon.com/')

    await page.getByPlaceholder('Search by Title, Author, Publisher or ISBN').fill('fiction')

    await page.locator("xpath=//*[@name='btnTopSearch']").click();

    await page.getByAltText('Deewar Mein Ek Khidki Rahti Thi').click(); //it is uesd to find the element by images
   
   // page.close();
})