// @ts-check
import { test, expect } from '@playwright/test';

test.use({
     viewport: {
          width: 375,
          height: 812,
     },
});

const amsPageUrl =
     'https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx';

// AMS Home Page test using saved SharePoint auth state.
test('ApsResponsive: Mobile home page loads successfully', async ({ page }) => {
     test.setTimeout(120_000);

     await page.goto(amsPageUrl, { waitUntil: 'domcontentloaded', timeout: 120_000 });
     await page.waitForLoadState('domcontentloaded');

     await expect(page).not.toHaveURL(/AccessDenied/);

     console.log('AMS Home Page loaded successfully with saved auth state');

     //Request page responsive test
     await page.getByLabel("New").click();
     await page.locator("//button[@class='p-splitbutton-menubutton p-button p-component p-button-icon-only p-button-text p-button-secondary']").click();
     await page.locator('//span[@class="p-menuitem-text"][normalize-space()="Cancel"]').click();
     await page.waitForTimeout(1000);
     await page.locator('//span[normalize-space()="My Assigned Requests"]').click();
     await page.waitForTimeout(1000);
     await page.locator('//span[normalize-space()="All Requests"]').click();
     await page.waitForTimeout(1000);
     await page.locator('//span[normalize-space()="Email Requests"]').click();
     await page.waitForTimeout(1000);

     // Board page responsive test
     await page.locator('//span[normalize-space()="My Board"]').click();
     await page.waitForTimeout(1000);
     await page.locator('//span[normalize-space()="Administration"]').click();
     await page.locator('//input[@aria-label="All items unselected"]').click();
     await page.locator('//tr[@class="p-highlight p-selectable-row"]//button[@id="requestTypeViewSection"]').click();
     await page.locator('//button[@aria-label="Close"]').click();
     await page.locator('//span[normalize-space()="Approval Sections"]').click();
     await page.locator('(//button[@data-pr-position="bottom"])[2]').click();
     await page.locator('//button[@aria-label="Close"]').click();


     // Custom email page responsive test
     await page.getByRole('tab', { name: 'Custom Email' }).first().click();
     await page.locator('//input[@id="pendingRequest"]').click();
     await page.locator('//input[@id="approveRequest"]').click();
     await page.locator('//input[@id="rejectRequest"]').click();
     await page.locator('//input[@id="reSubmitRequest"]').click();
     await page.locator('//input[@id="closeRequest"]').click();
     await page.locator('//input[@id="updateRequest"]').click();
     await page.locator('//input[@id="openRequestReminder"]').click();

     //Admin page responsive test

     await page.locator('//span[normalize-space()="Admin"]').click();
     await page.locator('//span[normalize-space()="Request Admin"]').click();
     await page.locator('//span[normalize-space()="Request Reader"]').click();
     await page.locator('//span[normalize-space()="Departments"]').click();

     // Create a sample department entry with approvers
     await page.getByLabel("New").click();
     await page.locator('//input[@id="departmentTitle"]').fill('Test Department');
     await page.locator('//div[@id="departmentNumberOfApproval"]//div[@role="button"]').click();
     await page.locator('//li[@id="dropdownItem_1"]').click();
     await page.locator('//span[@id="departmentFirstApprover"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();
     await page.locator('//span[@id="departmentSecondApprover"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();
     await page.locator('//button[@aria-label="Close"]').click();
     await page.locator('//span[normalize-space()="No"]').click({ force: true });
     await page.waitForTimeout(1000);

     // Move through the remaining administration sub-sections
     await page.locator('//span[normalize-space()="Categories"]').click();
     await page.locator('//span[normalize-space()="Sub Category"]').click();
     await page.locator('//span[normalize-space()="Report"]').click();
     await page.locator('//div[contains(text(),"Manage Prompts")]').click();

     // Open the App Configuration section to finalize the administration coverage
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.getByText('Form Rules').click();
     await page.getByText('Request Experience').click();

     // Navigate to the Workflow Configuration section and explore the available options
     await page.locator('//div[@id="configurationNavWorkflow"]').click();
     await page.getByText('Request Actions').click();

     // Visit the Notifications section to complete the administration coverage

     await page.locator('//div[@id="configurationNavNotifications"]').click();
     await page.locator('//span[normalize-space()="Request Actions"]').click();

     // Explore the Regional Settings and Date & Time configuration options
     await page.locator('//div[@id="configurationNavRegionalSettings"]').click();

     // Open the Date & Time settings to review the configuration options
     await page.locator('//span[normalize-space()="Date & Time"]').click();

     await page.locator('//span[normalize-space()="Appearance"]').click();
     await page.locator('//span[normalize-space()="Header"]').click();
     await page.locator('//span[normalize-space()="Request Status Styling"]').click();

     // Wait for the accordion heading and click it forcefully because it can re-render during animation
     const priorityBadgeColors = page.locator('//span[normalize-space()="Priority Badge Colors"]');
     await priorityBadgeColors.waitFor({ state: 'visible' });
     await priorityBadgeColors.click({ force: true });
     await page.locator('//span[normalize-space()="Data Table"]').click();

     // Open the Permissions section to review access control settings
     await page.locator('//span[normalize-space()="Permissions"]').click();

     // Navigate to the System Diagnostics section to complete the administration coverage
     await page.locator('//span[normalize-space()="System"]').click();
     await page.locator('//span[normalize-space()="Diagnostics"]').click();

});

test.describe('Tablet View Tests', () => {
     test.use({
          viewport: {
               width: 768,
               height: 1024,
          }
     });

     test('ApsResponsive: Tablet pages loads successfully', async ({ page }) => {
          test.setTimeout(120_000);

          await page.goto(amsPageUrl, { waitUntil: 'domcontentloaded', timeout: 120_000 });
          await page.waitForLoadState('domcontentloaded');

          await expect(page).not.toHaveURL(/AccessDenied/);

          console.log('AMS Home Page loaded successfully in tablet viewport');

          //Request page responsive test
          await page.getByLabel("New").click();
          await page.locator("//button[@class='p-splitbutton-menubutton p-button p-component p-button-icon-only p-button-text p-button-secondary']").click();
          await page.locator('//span[@class="p-menuitem-text"][normalize-space()="Cancel"]').click();
          await page.waitForTimeout(1000);
          await page.locator('//span[normalize-space()="My Assigned Requests"]').click();
          await page.waitForTimeout(1000);
          await page.locator('//span[normalize-space()="All Requests"]').click();
          await page.waitForTimeout(1000);
          await page.locator('//span[normalize-space()="Email Requests"]').click();
          await page.waitForTimeout(1000);

          // Board page responsive test
          await page.locator('//span[normalize-space()="My Board"]').click();
          await page.waitForTimeout(1000);
          await page.locator('//span[normalize-space()="Administration"]').click();
          await page.locator('//input[@aria-label="All items unselected"]').click();
          await page.locator('//tr[@class="p-highlight p-selectable-row"]//button[@id="requestTypeViewSection"]').click();
          await page.locator('//button[@aria-label="Close"]').click();
          await page.locator('//span[normalize-space()="Approval Sections"]').click();
          await page.locator('(//button[@data-pr-position="bottom"])[2]').click();
          await page.locator('//button[@aria-label="Close"]').click();


          // Custom email page responsive test
          await page.getByRole('tab', { name: 'Custom Email' }).first().click();
          await page.locator('//input[@id="pendingRequest"]').click();
          await page.locator('//input[@id="approveRequest"]').click();
          await page.locator('//input[@id="rejectRequest"]').click();
          await page.locator('//input[@id="reSubmitRequest"]').click();
          await page.locator('//input[@id="closeRequest"]').click();
          await page.locator('//input[@id="updateRequest"]').click();
          await page.locator('//input[@id="openRequestReminder"]').click();

          //Admin page responsive test

          await page.locator('//span[normalize-space()="Admin"]').click();
          await page.locator('//span[normalize-space()="Request Admin"]').click();
          await page.locator('//span[normalize-space()="Request Reader"]').click();
          await page.locator('//span[normalize-space()="Departments"]').click();

          // Create a sample department entry with approvers
          await page.getByLabel("New").click();
          await page.locator('//input[@id="departmentTitle"]').fill('Test Department');
          await page.locator('//div[@id="departmentNumberOfApproval"]//div[@role="button"]').click();
          await page.locator('//li[@id="dropdownItem_1"]').click();
          await page.locator('//span[@id="departmentFirstApprover"]//input[@role="combobox"]').fill('Intern 2025');
          await page.getByRole('option', { name: 'Intern 2025' }).click();
          await page.locator('//span[@id="departmentSecondApprover"]//input[@role="combobox"]').fill('Intern 2025');
          await page.getByRole('option', { name: 'Intern 2025' }).click();
          await page.locator('//button[@aria-label="Close"]').click();
          await page.locator('//span[normalize-space()="No"]').click({ force: true });
          await page.waitForTimeout(1000);

          // Move through the remaining administration sub-sections
          await page.locator('//span[normalize-space()="Categories"]').click();
          await page.locator('//span[normalize-space()="Sub Category"]').click();
          await page.locator('//span[normalize-space()="Report"]').click();
          await page.locator('//div[contains(text(),"Manage Prompts")]').click();

          // Open the App Configuration section to finalize the administration coverage
          await page.locator('//span[normalize-space()="App Configuration"]').click();
          await page.getByText('Form Rules').click();
          await page.getByText('Request Experience').click();

          // Navigate to the Workflow Configuration section and explore the available options
          await page.locator('//div[@id="configurationNavWorkflow"]').click();
          await page.getByText('Request Actions').click();

          // Visit the Notifications section to complete the administration coverage

          await page.locator('//div[@id="configurationNavNotifications"]').click();
          await page.locator('//span[normalize-space()="Request Actions"]').click();

          // Explore the Regional Settings and Date & Time configuration options
          await page.locator('//div[@id="configurationNavRegionalSettings"]').click();

          // Open the Date & Time settings to review the configuration options
          await page.locator('//span[normalize-space()="Date & Time"]').click();

          await page.locator('//span[normalize-space()="Appearance"]').click();
          await page.locator('//span[normalize-space()="Header"]').click();
          await page.locator('//span[normalize-space()="Request Status Styling"]').click();

          // Wait for the accordion heading and click it forcefully because it can re-render during animation
          const priorityBadgeColors = page.locator('//span[normalize-space()="Priority Badge Colors"]');
          await priorityBadgeColors.waitFor({ state: 'visible' });
          await priorityBadgeColors.click({ force: true });
          await page.locator('//span[normalize-space()="Data Table"]').click();

          // Open the Permissions section to review access control settings
          await page.locator('//span[normalize-space()="Permissions"]').click();

          // Navigate to the System Diagnostics section to complete the administration coverage
          await page.locator('//span[normalize-space()="System"]').click();
          await page.locator('//span[normalize-space()="Diagnostics"]').click();

     });
});


// Desktop view test

test.describe('Desktop View Tests', () => {
     test.use({
          viewport: {
               width: 1280,   // Desktop screen width
               height: 1920,   // Desktop screen height
          }
     });

     test('ApsResponsive: Desktop pages loads successfully', async ({ page }) => {
          test.setTimeout(120_000);

          await page.goto(amsPageUrl, { waitUntil: 'domcontentloaded', timeout: 120_000 });
          await page.waitForLoadState('domcontentloaded');

          await expect(page).not.toHaveURL(/AccessDenied/);

          console.log('AMS Home Page loaded successfully in desktop viewport');

          //Request page responsive test
          await page.getByLabel("New").click();
          await page.locator('//button[@id="requestCancel"]').click();
          await page.waitForTimeout(1000);
          await page.locator('//span[normalize-space()="My Assigned Requests"]').click();
          await page.waitForTimeout(1000);
          await page.locator('//span[normalize-space()="All Requests"]').click();
          await page.waitForTimeout(1000);
          await page.locator('//span[normalize-space()="Email Requests"]').click();
          await page.waitForTimeout(1000);

          // Board page responsive test
          await page.locator('//span[normalize-space()="My Board"]').click();
          await page.waitForTimeout(1000);
          await page.locator('//span[normalize-space()="Administration"]').click();
          await page.locator('//input[@aria-label="All items unselected"]').click();
          await page.locator('//tr[@class="p-highlight p-selectable-row"]//button[@id="requestTypeViewSection"]').click();
          await page.locator('//button[@aria-label="Close"]').click();
          await page.locator('//span[normalize-space()="Approval Sections"]').click();
          await page.locator('(//button[@data-pr-position="bottom"])[2]').click();
          await page.locator('//button[@aria-label="Close"]').click();


          // Custom email page responsive test
          await page.getByRole('tab', { name: 'Custom Email' }).first().click();
          await page.locator('//input[@id="pendingRequest"]').click();
          await page.locator('//input[@id="approveRequest"]').click();
          await page.locator('//input[@id="rejectRequest"]').click();
          await page.locator('//input[@id="reSubmitRequest"]').click();
          await page.locator('//input[@id="closeRequest"]').click();
          await page.locator('//input[@id="updateRequest"]').click();
          await page.locator('//input[@id="openRequestReminder"]').click();

          //Admin page responsive test

          await page.locator('//span[normalize-space()="Admin"]').click();
          await page.locator('//span[normalize-space()="Request Admin"]').click();
          await page.locator('//span[normalize-space()="Request Reader"]').click();
          await page.locator('//span[normalize-space()="Departments"]').click();

          // Create a sample department entry with approvers
          await page.getByLabel("New").click();
          await page.locator('//input[@id="departmentTitle"]').fill('Test Department');
          await page.locator('//div[@id="departmentNumberOfApproval"]//div[@role="button"]').click();
          await page.locator('//li[@id="dropdownItem_1"]').click();
          await page.locator('//span[@id="departmentFirstApprover"]//input[@role="combobox"]').fill('Intern 2025');
          await page.getByRole('option', { name: 'Intern 2025' }).click();
          await page.locator('//span[@id="departmentSecondApprover"]//input[@role="combobox"]').fill('Intern 2025');
          await page.getByRole('option', { name: 'Intern 2025' }).click();
          await page.locator('//button[@aria-label="Close"]').click();
          await page.locator('//span[normalize-space()="No"]').click({ force: true });
          await page.waitForTimeout(1000);

          // Move through the remaining administration sub-sections
          await page.locator('//span[normalize-space()="Categories"]').click();
          await page.locator('//span[normalize-space()="Sub Category"]').click();
          await page.locator('//span[normalize-space()="Report"]').click();
          await page.locator('//div[contains(text(),"Manage Prompts")]').click();

          // Open the App Configuration section to finalize the administration coverage
          await page.locator('//span[normalize-space()="App Configuration"]').click();
          await page.getByText('Form Rules').click();
          await page.getByText('Request Experience').click();

          // Navigate to the Workflow Configuration section and explore the available options
          await page.locator('//div[@id="configurationNavWorkflow"]').click();
          await page.getByText('Request Actions').click();

          // Visit the Notifications section to complete the administration coverage

          await page.locator('//div[@id="configurationNavNotifications"]').click();
          await page.locator('//span[normalize-space()="Request Actions"]').click();

          // Explore the Regional Settings and Date & Time configuration options
          await page.locator('//div[@id="configurationNavRegionalSettings"]').click();

          // Open the Date & Time settings to review the configuration options
          await page.locator('//span[normalize-space()="Date & Time"]').click();

          await page.locator('//span[normalize-space()="Appearance"]').click();
          await page.locator('//span[normalize-space()="Header"]').click();
          await page.locator('//span[normalize-space()="Request Status Styling"]').click();

          // Wait for the accordion heading and click it forcefully because it can re-render during animation
          const priorityBadgeColors = page.locator('//span[normalize-space()="Priority Badge Colors"]');
          await priorityBadgeColors.waitFor({ state: 'visible' });
          await priorityBadgeColors.click({ force: true });
          await page.locator('//span[normalize-space()="Data Table"]').click();

          // Open the Permissions section to review access control settings
          await page.locator('//span[normalize-space()="Permissions"]').click();

          // Navigate to the System Diagnostics section to complete the administration coverage
          await page.locator('//span[normalize-space()="System"]').click();
          await page.locator('//span[normalize-space()="Diagnostics"]').click();

     });
});