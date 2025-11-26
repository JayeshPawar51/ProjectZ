import { test, expect } from '@playwright/test';

test.skip('test', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  
  await page.getByRole('textbox', { name: 'First Name' }).click();
    await page.getByRole('link', { name: 'List your property', exact: true }).click();
    await page.getByRole('link', { name: 'List your property', exact: true }).nth(7).click();
    await page.getByPlaceholder('First Name').click();
  



  await page.getByRole('textbox', { name: 'First Name' }).fill('Jayesh');
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Pawar');
  await page.getByRole('textbox', { name: 'name@example.com' }).click();
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('jayesh@demo.com');
  await page.getByText('Male', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).fill('7393792731');
  await page.locator('.subjects-auto-complete__value-container').click();
  await page.locator('#subjectsInput').fill('C');
  await page.getByText('Chemistry', { exact: true }).click();
  await page.waitForTimeout(20000);
  await page.getByText('Sports').click();
  await page.getByRole('textbox', { name: 'Current Address' }).click();
  await page.getByRole('textbox', { name: 'Current Address' }).fill('ABC City');
  await page.locator('#currentAddress-wrapper div').filter({ hasText: /^Current Address$/ }).click();
  await page.locator('div').filter({ hasText: /^Select State$/ }).nth(3).click();
  await page.getByText('Uttar Pradesh', { exact: true }).click();
  await page.getByText('Select City').click();
  await page.getByText('Lucknow', { exact: true }).click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('#example-modal-sizes-title-lg')).toContainText('Thanks for submitting the form');
});

test('GetByRole booking.com', async ({ page }) => {
    await page.goto('https://www.booking.com/');
  
    await expect(page.getByRole('link', { name: 'List your property', exact: true })).toBeVisible();
    
    await page.getByRole('link', { name: 'List your property', exact: true }).click();

    await page.getByPlaceholder('Where are you going?').click();

    await page.getByPlaceholder('Where are you going?').fill('New York');
    await page.getByRole('button', { name: 'Search' }).click();

    await page.getByText('Explore deals').nth(0).click();

        await page.getByText('Flights').click();
        await page.getByRole('menuitem', { name: 'Flights' }).click();
        await page.getByLabel('One-way',{exact:true}).click();

        await  page.getByTitle('Hotels in Puri, India').click();
        await page.getByTestId('header-booking-logo').click();
        await page.getByTestId('header-help-center').click();
        
    await page.getByTestId('header-booking-logo').click();
    await page.getByAltText('presentation').click();
    
});