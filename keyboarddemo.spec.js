import {test,expect} from '@playwright/test';

test('keyboard actions demo',async({page}) =>
{
    await page.goto('https://textbox.johnjago.com/')
    await page.locator("//textarea").pressSequentially("tcs selenium automation",{delay:200})

    await page.locator("//textarea").press("Control+A",{delay:200});

    await page.locator("//textarea").press("Backspace",{delay:200});

    await page.keyboard.type("Hello world",{delay:200});
    await page.keyboard.press('ArrowLeft',{delay:200});
    await page.keyboard.down('Shift',{delay:200});
    for(let i=1;i<'world'.length;i++)
        await page.keyboard.press('ArrowLeft',{delay:200});
    await page.keyboard.down('Shift',{delay:200});

    await page.keyboard.press('Backspace',{delay:200});
})