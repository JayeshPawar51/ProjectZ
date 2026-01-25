import{ test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Mouse actions demo', async ({ page }) => {
  await page.goto('https://vinothqaacademy.com/mouse-event/');

  //Page Scrolling
    await page.mouse.wheel(0, 200);
    //await page.waitForTimeout(2000);
    //await page.mouse.wheel(0, -500);

    //Mouse Hover
    await page.getByText('Demo Sites').nth(1).hover();
    //await page.waitForTimeout(20000);
    // await page.mouse.move(300, 500);

    //Drag and Drop
    await page.getByText('Drag and Drop').click();
    const source = await page.locator('#draggableElement');
    const target = await page.locator('#droppableElement');
    await source.dragTo(target);
    
    
    //await page.dragAndDrop('#draggableElement', '#droppableElement');
    //await page.waitForTimeout(20000);

    //Mouse Click
    await page.getByTitle('Enter First Name').click();
    await page.getByTitle('Enter First Name').fill('Jayesh Pawar');
    
    //Mouse Double Click
    await page.locator('#dblclick').dblclick();
    expect(await page.locator('#demo').textContent()).toBe('Double Click Action is Performed');

    //Right Click
    await page.locator('#rightclick').click({ button: 'right' });


});

test('Keyboard actions demo', async ({ page }) => {
    await page.goto('https://vinothqaacademy.com/demo-site-keyboard-events/');

    await page.keyboard.press('PageDown');
    await page.waitForTimeout(2000);
    await page.keyboard.press('PageUp');

    await page.locator('#vts-search').click();
    await page.locator('#vts-search').fill('Playwright');
    await page.waitForTimeout(2000);
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Delete');


    await page.locator('#vts-search').fill('Java');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    expect(await page.url()).toContain('wikipedia.org');

});
test('Scroll to element ', async ({ page }) => {
    await page.goto('https://www.booking.com/');
    await page.getByText('Explore India').nth(0).scrollIntoViewIfNeeded();
    await page.waitForTimeout(5000);


});
test('Date Picker ', async ({ page }) => {
    await page.goto('https://vinothqaacademy.com/demo-site/');

    await page.locator('#vfb-18').click();
    await page.locator('#vfb-18').fill('10/08/2024');
    
});
test('Date Picker demo qa', async ({ page }) => {
    await page.goto('https://demoqa.com/date-picker');

    // await page.locator('#datePickerMonthYearInput').click();
    // await page.locator('#datePickerMonthYearInput').fill('10/08/2024');
    // await page.keyboard.press('Enter');

    await page.locator('#dateAndTimePickerInput').click();
    await page.locator('.react-datepicker__month-select').selectOption('7'); // August (0-based index)
    await page.locator('.react-datepicker__year-select').selectOption('2024');
    await page.locator('.react-datepicker__day--008').click();
    // await page.locator('//div[@class="react-datepicker__day react-datepicker__day--008"]').click();
    // await page.locator('//li[@class="react-datepicker__time-list-item " and text()="10:00"]').click();
});
test('Download', async ({ page }) => {
    await page.goto('https://demoqa.com/upload-download');

    
    const[download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('#downloadButton').click()
    ]);
    // await page.locator('#downloadButton').click();
    const path = await download.path();
    console.log(`File downloaded to : ${path}`);

    expect(fs.existsSync(path!)).toBeTruthy();
    fs.readFileSync(path!);
    // await download.saveAs('./downloads/'+download.suggestedFilename());
    // console.log(`File saved as : ${download.suggestedFilename()}`);

});
test('Upload', async ({ page }) => {
    await page.goto('https://demoqa.com/upload-download');  

    const filePath = path.resolve(__dirname, '../Downloads/sampleFile.jpeg');

    console.log(`File path : ${filePath}`);

    await page.setInputFiles('#uploadFile', filePath);

    await page.click('#uploadFile');

    expect(await page.locator('#uploadedFilePath').textContent()).toContain('sampleFile.jpeg');
});
test('New browser tab', async ({ page, context }) => {
    await page.goto('https://demoqa.com/browser-windows');

    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('#tabButton').click()
    ]);
    
    await newTab.waitForLoadState();
    console.log(`New tab URL : ${newTab.url()} where as old page URL : ${page.url()}`);
    console.log('Original Page URL : '+page.url());
    console.log(`New tab Title : ${await newTab.title()}`);
    expect(await newTab.locator('#sampleHeading').textContent()).toBe('This is a sample page');
    //await newTab.close();
    await page.bringToFront();
    await newTab.bringToFront();
    
    await page.bringToFront();
    await newTab.bringToFront();
  

});
test('New browser window', async ({ page, context }) => {
    await page.goto('https://vinothqaacademy.com/multiple-windows/');

    const [newWindow] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('#button1').first().click()
    ]);
    await newWindow.waitForLoadState();
    //await newWindow.bringToFront();
    //await newWindow.setViewportSize({ width: 1920, height: 1080 });

    const abc = await newWindow.evaluate(() => ({
        width: screen.width,
        height: screen.height  
    }));
    await newWindow.setViewportSize(abc);
    console.log(`New window URL : ${newWindow.url()} where as old page URL : ${page.url()}`);
    
    await newWindow.getByPlaceholder('Name').fill('Jayesh Pawar');
    await newWindow.getByPlaceholder('Role').fill('QA');
    await newWindow.getByPlaceholder('Email Address').fill('jayesh@gmail.com');
    await newWindow.getByPlaceholder('Location').fill('Pune');
    await newWindow.getByPlaceholder('Department').fill('Testing');
    await newWindow.getByRole('button', { name: 'Add Row' }).click();
    
    await newWindow.close();
});
 test('Mouse actions demo github push', async ({ page }) => {
  await page.goto('https://vinothqaacademy.com/mouse-event/');

  //Page Scrolling
    await page.mouse.wheel(0, 200);
    //await page.waitForTimeout(2000);
    //await page.mouse.wheel(0, -500);

    //Mouse Hover
    await page.getByText('Demo Sites').nth(1).hover();
    //await page.waitForTimeout(20000);
    // await page.mouse.move(300, 500);

    //Drag and Drop
    await page.getByText('Drag and Drop').click();
    const source = await page.locator('#draggableElement');
    const target = await page.locator('#droppableElement');
    await source.dragTo(target);
    
    
    //await page.dragAndDrop('#draggableElement', '#droppableElement');
    //await page.waitForTimeout(20000);

    //Mouse Click
    await page.getByTitle('Enter First Name').click();
    await page.getByTitle('Enter First Name').fill('Jayesh Pawar');
    
    //Mouse Double Click
    await page.locator('#dblclick').dblclick();
    expect(await page.locator('#demo').textContent()).toBe('Double Click Action is Performed');

    //Right Click
    await page.locator('#rightclick').click({ button: 'right' });


});   