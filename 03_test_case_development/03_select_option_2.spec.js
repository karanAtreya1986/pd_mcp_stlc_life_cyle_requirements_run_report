const { test, expect } = require('@playwright/test');

test('TC-003: Select Option 2 and Verify Selection', async ({ page }) => {
  console.log('Navigating to Dropdown page...');
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  const dropdown = page.locator('#dropdown');
  
  console.log('Selecting Option 2...');
  await dropdown.selectOption({ label: 'Option 2' });

  const selectedValue = await dropdown.inputValue();
  console.log(`Dropdown value updated to: ${selectedValue}`);
  
  expect(selectedValue).toBe('2');
  
  console.log('TC-003 Passed.');
});
