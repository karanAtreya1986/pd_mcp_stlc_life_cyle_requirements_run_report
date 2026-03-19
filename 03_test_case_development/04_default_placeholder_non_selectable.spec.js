const { test, expect } = require('@playwright/test');

test('TC-004: Default Placeholder Unselectable Check', async ({ page }) => {
  console.log('Navigating to Dropdown page...');
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  const placeholder = page.locator('#dropdown option[selected]');
  
  console.log('Verifying default state is "Please select an option"...');
  await expect(placeholder).toHaveText('Please select an option');

  console.log('Verifying placeholder is disabled...');
  const isEnabled = await placeholder.isEnabled();
  expect(isEnabled).toBeFalsy();
  
  console.log('TC-004 Passed.');
});
