import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('error_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
})


/*test('test1', async ({ page }) => {
  await page.goto('https://www.bookswagon.com/');
  await page.getByRole('textbox', { name: 'Search by Title, Author,' }).click();
  await page.getByRole('textbox', { name: 'Search by Title, Author,' }).fill('hello');
  await page.getByText('hello beautiful').click();
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('link', { name: 'Cart Icon' }).click();
  await page.getByRole('button', { name: 'Buy' }).click();
  await page.getByRole('textbox', { name: 'Mobile/Email' }).fill('noorafrah2005@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('bookkswagon@0604');
  await page.getByRole('link', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('bookswagon@0604');
  await page.getByRole('link', { name: 'Login' }).click();
  await page.locator('#ctl00_cpBody_txtNewRecipientName').click();
  await page.locator('#ctl00_cpBody_txtNewRecipientName').fill('jahanvi');
  await page.locator('#ctl00_cpBody_txtNewCompanyName').click();
  await page.locator('#ctl00_cpBody_txtNewCompanyName').fill('tcs');
  await page.locator('#ctl00_cpBody_txtNewAddress').click();
  await page.locator('#ctl00_cpBody_txtNewAddress').fill('gdysgd');
  await page.locator('#ctl00_cpBody_txtNewLandmark').click();
  await page.locator('#ctl00_cpBody_txtNewLandmark').fill('near temple');
  await page.locator('#ctl00_cpBody_ddlNewState').selectOption('Andhra Pradesh');
  await page.locator('#ctl00_cpBody_ddlNewCities').selectOption('Tenali');
  await page.locator('#ctl00_cpBody_txtNewPincode').click();
  await page.locator('#ctl00_cpBody_txtNewPincode').fill('522201');
  await page.locator('#ctl00_cpBody_txtNewMobile').click();
  await page.locator('#ctl00_cpBody_txtNewMobile').fill('7654367643');
  await page.locator('#ctl00_cpBody_txtNewPhone').click();
  await page.locator('#ctl00_cpBody_txtNewPhone').fill('644873436');
  await page.locator('#ctl00_cpBody_chkNewDefault').check();
  await page.getByRole('button', { name: 'Save & Continue' }).click();
});*/