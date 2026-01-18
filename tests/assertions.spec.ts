import{test,expect}from'@playwright/test';

test.skip('sample test',async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form');
  
    await expect.soft(page.getByLabel('Name')).toBeVisible();
    await page.getByRole('textbox', { name: 'First Name' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Jayesh');
    await expect(page.locator('h1')).toContainText('Practice Form');
    await expect(page.getByText('Name')).toBeVisible();
    await page.getByRole('textbox', { name: 'Last Name' }).click();
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Pawar');
    await expect(page.getByLabel('Email')).toHaveText('Email');
    await expect(page.getByLabel('Email')).toHaveValue('123');
    // Add your test steps here
});
test('GetByRole booking.com', async ({ page }) => {
    await page.goto('https://www.booking.com/');
  
    await expect(page.getByRole('link', { name: 'List your property', exact: true }).nth(1)).toBeVisible();
    
    await page.getByRole('link', { name: 'List your property', exact: true }).nth(1).click();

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