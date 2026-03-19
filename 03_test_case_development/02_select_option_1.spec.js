const { test, expect } = require('@playwright/test');

test('TC-002: Select Option 1 and Verify State', async ({ page }) => {
  console.log('Navigating to Dropdown page...');
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  const dropdown = page.locator('#dropdown');
  
  console.log('Selecting Option 1...');
  await dropdown.selectOption({ label: 'Option 1' });

  console.log('Verifying Option 1 value...');
  const selectedText = await page.evaluate(el => el.options[el.selectedIndex].text, await dropdown.elementHandle());
  expect(selectedText).toBe('Option 1');
  
  console.log('TC-002 Passed.');
});
