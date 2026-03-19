const { test, expect } = require('@playwright/test');

test('TC-001: Verify Page Title and Header', async ({ page }) => {
  console.log('Navigating to Dropdown page...');
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  console.log('Checking Page Title...');
  await expect(page).toHaveTitle(/The Internet/);

  console.log('Checking H3 Header...');
  const header = page.locator('h3');
  await expect(header).toHaveText('Dropdown List');
  
  console.log('TC-001 Passed.');
});
