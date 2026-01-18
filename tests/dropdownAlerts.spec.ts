import {test, expect} from '@playwright/test';

test('Dropdown examples Test', async ({page}) => {
    
    await page.goto('https://vinothqaacademy.com/drop-down/');

    
    

    await page.getByTitle('Choose A City').click();
    
    await page.fill('input[role="searchbox"]', 'Mumbai');
    await page.keyboard.press('Enter');
    // await page.click('text=London');

    await page.waitForTimeout(2000);
    
    // await page.selectOption('#simpleDropdown', 'Paris');

    // await page.waitForTimeout(2000);

    await page.selectOption('#FromAccount', [{value: 'NRI'}]);

    await page.waitForTimeout(2000);


   
});

test('Dropdown diffrent select options Test', async ({page}) => {

    await page.goto('https://demoqa.com/select-menu');

    await page.selectOption('#oldSelectMenu', '3');

    await page.waitForTimeout(2000);
    await page.selectOption('#cars', ['volvo', 'audi']);
    await page.waitForTimeout(2000);

    await page.locator('. css-1hwfws3').click();
    await page.locator('#react-select-4-option-0-3').click();

});

test('Alerts handling Test', async ({page}) => {

    await page.goto('https://demoqa.com/alerts');
    // Handling Simple Alert
    page.on('dialog', async dialog => {
        //console.log(`Dialog message: ${dialog.message()}`);
        const abc = dialog.message();
        expect(abc).toBe('You clicked a button');
        await dialog.accept();
    });

    await page.click('#alertButton');
    await page.waitForTimeout(2000);
});
test('Alerts accept/reject', async ({page}) => {

    await page.goto('https://demoqa.com/alerts');
    // Handling Simple Alert
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        const abc = dialog.message();
        expect(abc).toBe('Do you confirm action?');
        await dialog.dismiss();
    });

    await page.click('#confirmButton');
    await page.waitForTimeout(2000);
});
test('Alerts enter message', async ({page}) => {

    await page.goto('https://demoqa.com/alerts');
    // Handling Simple Alert
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        const abc = dialog.message();
        expect(abc).toBe('Please enter your name');
        await dialog.accept('Jayesh');
    });

    await page.click('#promtButton');
    await page.waitForTimeout(2000);
});


test('How to handle cookies', async ({page}) => {
    await page.goto('https://www.aveliasolutions.com/');
    // Get all cookies
    const cookies = await page.context().cookies();
    console.log(cookies);
    //Accept cookies
    //await page.click('text=Accept');
    // await page.getByRole('button', {name: 'Accept'}).click();
    
    await page.getByRole('button', {name: 'Reject'}).click();
    await page.waitForTimeout(2000);
    await page.context().clearCookies();
});



