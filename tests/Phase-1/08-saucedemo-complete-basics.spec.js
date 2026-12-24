
const { test, expect } = require('@playwright/test');

test('Complete remaining Playwright basics', async ({ page }) => {

    // 1. Open SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // 2. getByLabel() practice using a small HTML example
    await page.setContent(`
        <label for="email">Email</label>
        <input id="email" type="text">
        <label>
            <input type="checkbox" id="terms">
            Accept Terms
        </label>
        <div id="doubleClick">Double Click Me</div>
        <p id="result"></p>
    `);

    await page.getByLabel('Email').fill('test@example.com');

    // 3. Checkbox: check, isChecked, uncheck
    const checkbox = page.getByLabel('Accept Terms');

    await checkbox.check();
    console.log('Checked:', await checkbox.isChecked());

    await checkbox.uncheck();
    console.log('Checked after uncheck:', await checkbox.isChecked());

    // 4. Double click
    await page.locator('#doubleClick').dblclick();

    // 5. Verify double-click interaction
    await expect(page.locator('#doubleClick')).toBeVisible();

    // 6. Return to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // 7. Check element states
    const username = page.locator('#user-name');
    const loginButton = page.locator('#login-button');

    console.log('Username visible:', await username.isVisible());
    console.log('Login enabled:', await loginButton.isEnabled());
    console.log('Login button count:', await loginButton.count());

    // 8. Login using press()
    await username.fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#password').press('Enter');

    // 9. waitFor()
    await page.locator('.inventory_list').waitFor({
        state: 'visible'
    });

    // 10. Verify products
    await expect(page.locator('.title')).toHaveText('Products');

    // 11. selectOption()
    await page.locator('.product_sort_container').selectOption('lohi');

    // 12. Hover over product
    await page.locator('.inventory_item').first().hover();

    console.log('All basic interactions completed!');

});
