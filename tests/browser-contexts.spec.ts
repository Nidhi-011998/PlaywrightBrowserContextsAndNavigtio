
import { test, expect } from '@playwright/test';

test('Verify two isolated browser contexts on RedBus', async ({ browser }) => {

    // STEP 1: Create Context 1
    const context1 = await browser.newContext();

    // STEP 2: Create Context 2
    const context2 = await browser.newContext();

    try {

        console.log('Two browser contexts created successfully');

        // STEP 3: Create a page inside Context 1
        const page1 = await context1.newPage();

        // STEP 4: Create a page inside Context 2
        const page2 = await context2.newPage();

        // STEP 5: Navigate Context 1 to RedBus
        await page1.goto('https://www.redbus.in/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        console.log('Context 1 URL:', page1.url());

        // STEP 6: Navigate Context 2 to RedBus
        await page2.goto('https://www.redbus.in/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        console.log('Context 2 URL:', page2.url());

        // STEP 7: Verify both pages opened RedBus
        await expect(page1).toHaveURL(/redbus\.in/);

        await expect(page2).toHaveURL(/redbus\.in/);

        console.log('Both pages navigated to RedBus successfully');

        // STEP 8: Add a test cookie only to Context 1
        await context1.addCookies([
            {
                name: 'contextTest',
                value: 'userA',
                domain: 'www.redbus.in',
                path: '/'
            }
        ]);

        // STEP 9: Read cookies from both contexts
        const cookies1 = await context1.cookies(
            'https://www.redbus.in/'
        );

        const cookies2 = await context2.cookies(
            'https://www.redbus.in/'
        );

        // STEP 10: Verify cookie exists in Context 1
        expect(
            cookies1.some(cookie => cookie.name === 'contextTest')
        ).toBe(true);

        // STEP 11: Verify cookie does not exist in Context 2
        expect(
            cookies2.some(cookie => cookie.name === 'contextTest')
        ).toBe(false);

        console.log('Context 1 has its own cookie');

        console.log('Context 2 does not share Context 1 cookie');

        console.log('Browser context isolation verified successfully');

    } finally {

        // STEP 12: Close both contexts
        await context1.close();

        await context2.close();

        console.log('Both browser contexts closed');

    }

});
