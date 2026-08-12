import { test } from '@playwright/test';

test('AdministrationApsCurd: Create', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Wait until the main page loads and the "New" action button becomes visible
     await page.waitForSelector('button:has-text("New"):visible', { timeout: 60000 });

     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="Administration"]').click();

     // create a new request type by clicking the "New" button and selecting the appropriate option

     // Start creating a new administration form
     await page.getByLabel("New").click();
     await page.getByText('Create New Form').click();

     // Fill in the form title and choose the icon for the request type
     await page.locator('//input[@id="requestTypeTitle"]').type('Test Request Type');
     await page.locator('//button[@id="formIconModeLibrary"]').click();
     await page.locator('//span[normalize-space()="pi-amazon"]').click();

     // Save the basic request type details
     await page.getByLabel("Save").click();

     // Assign the request type to an approver by selecting the team member
     await page.locator('//li[@class="p-autocomplete-input-token"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();

     // Add description and continue through the form wizard
     await page.locator('//div[@class="ql-editor ql-blank"]').type('This is a test description for the new request type.');
     await page.getByText('next').click();
     await page.locator('//span[normalize-space()="Next"]').click();

     // Select the approver and preview the request configuration
     await page.locator('//input[@class="p-autocomplete-input p-inputtext p-component"]').fill('viren');
     await page.getByRole('option', { name: 'Viren Kundalia' }).click();
     await page.locator('//button[@aria-label="Preview"]').click();

     // Review the Request Details and Approver Configuration sections before saving
     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     await page.getByLabel("Save").click();

     // Wait for the page to settle after saving the administration configuration
     await page.waitForLoadState('DOMContentLoaded');

});

//update Approval Request Type
test('AdministrationApsCurd: Update', async ({ page }) => {
     // Navigate to the MyRequest page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Wait for the page to finish loading network activity and for the visible "New" button
     await page.locator('//span[normalize-space()="Administration"]').click();

     // Open the first request type for update
     await page.locator('(//button[@id="requestTypeEdit"])[1]').click();

     // Update the approver selection and revise the description content
     await page.locator('//li[@class="p-autocomplete-input-token"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();
     await page.locator('//div[@class="ql-editor ql-blank"]').fill('This is an updated test description for the new request type.');

     // Set the display description mode to Tooltip and fill the required title
     await page.locator('//div[@id="displayDescriptionAs"]//div[@role="button"]').click();
     await page.getByLabel('Tooltip').click();
     await page.locator('//input[@id="descriptionTitle"]').fill('Updated Request Type');

     // Continue through the form wizard and preview the updated configuration
     await page.getByText('next').click();
     await page.locator('//input[@aria-label="Row Selected 4"]').click();
     await page.locator('//span[normalize-space()="Next"]').click();
     await page.waitForTimeout(1000); // Wait for a moment to ensure the form submission is complete
     await page.locator('//button[@aria-label="Preview"]').click();

     // Review the Request Details and Approver Configuration sections before saving
     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     await page.getByLabel("Save").click();
     await page.waitForLoadState('DOMContentLoaded');

});


// Delete Approval Request Type

test('AdministrationApsCurd: Delete', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Wait until the main page loads and the "New" action button becomes visible
     await page.waitForSelector('button:has-text("New"):visible', { timeout: 60000 });

     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="Administration"]').click();

     await page.locator('//input[@aria-label="Row Selected 8"]').click();
     await page.getByLabel("Delete").click();
     await page.locator('//span[normalize-space()="Yes"]').click();
     await page.waitForLoadState('domcontentloaded');
});


// Cover all section inside Administration page

test('AdministrationApsCurd: Cover All Sections', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Wait until the main page loads and the "New" action button becomes visible
     await page.waitForSelector('button:has-text("New"):visible', { timeout: 60000 });

     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="Administration"]').click();

     // Visit the Approval Sections and Custom Email configuration panels
     await page.locator('//span[normalize-space()="Approval Sections"]').click();
     await page.locator('//span[normalize-space()="Custom Email"]').click();

     // Enable the request workflow email options
     await page.locator('//input[@id="pendingRequest"]').click();
     await page.locator('//input[@id="approveRequest"]').click();
     await page.locator('//input[@id="rejectRequest"]').click();
     await page.locator('//input[@id="reSubmitRequest"]').click();
     await page.locator('//input[@id="closeRequest"]').click();
     await page.locator('//input[@id="updateRequest"]').click();
     await page.locator('//input[@id="openRequestReminder"]').click();

     // Open the access role and department management sections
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
     await page.getByLabel("Save").click();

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
