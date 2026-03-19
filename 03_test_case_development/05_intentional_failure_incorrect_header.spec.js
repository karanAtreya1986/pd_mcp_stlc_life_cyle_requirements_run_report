const { test, expect } = require('@playwright/test');

test('TC-005: Intentional Failure - Check for Incorrect Header', async ({ page }) => {
  console.log('Navigating to Dropdown page...');
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  console.log('Intentionally asserting incorrect H3 text...');
  const header = page.locator('h3');
  
  // This will fail because the actual text is "Dropdown List"
  await expect(header).toHaveText('Testing Selection Menu', { timeout: 5000 });
  
  console.log('TC-005 Passed (This should not be printed).');
});
