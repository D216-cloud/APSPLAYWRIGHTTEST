import { test } from '@playwright/test';

//first pattern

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

     await page.locator('//input[@id="requestTypeTitle"]').fill('Sequential Request Form');
     await page.locator('//button[@id="formIconModeLibrary"]').click();
     await page.locator('//span[normalize-space()="pi-amazon"]').click();
     await page.getByLabel("Save").click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the form is saved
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
});


//second pattern

test('AdministrationApsCurd: Create second pattern', async ({ page }) => {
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

     await page.locator('//input[@id="requestTypeTitle"]').fill('Parallel Approval Request');
     await page.locator('//button[@id="formIconModeLibrary"]').click();
     await page.locator('//span[normalize-space()="pi-amazon"]').click();
     await page.getByLabel("Save").click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the form is saved
     await page.locator('//li[@class="p-autocomplete-input-token"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();

     // Add description and continue through the form wizard
     await page.locator('//div[@class="ql-editor ql-blank"]').type('This is a test description for the new request type.');
     await page.getByText('next').click();
     await page.locator('//span[normalize-space()="Next"]').click();

     // Select the approver and preview the request configuration
     await page.locator('//div[@id="parallelApproval"]//input[@name="ApprovalType"]').click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the selection is registered
     await page.locator('//input[@class="p-autocomplete-input p-inputtext p-component"]').fill('viren');
     await page.getByRole('option', { name: 'Viren Kundalia' }).click();
     await page.locator('//button[@aria-label="Preview"]').click();

     // Review the Request Details and Approver Configuration sections before saving
     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     await page.getByLabel("Save").click();
});


//third pattern

test('AdministrationApsCurd: Create third  pattern', async ({ page }) => {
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

     await page.locator('//input[@id="requestTypeTitle"]').fill('Parallel Based Approval Request');
     await page.locator('//button[@id="formIconModeLibrary"]').click();
     await page.locator('//span[normalize-space()="pi-amazon"]').click();
     await page.getByLabel("Save").click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the form is saved
     await page.locator('//li[@class="p-autocomplete-input-token"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();

     // Add description and continue through the form wizard
     await page.locator('//div[@class="ql-editor ql-blank"]').type('This is a test description for the new request type.');
     await page.getByText('next').click();
     await page.locator('//span[normalize-space()="Next"]').click();

     // Select the approver and preview the request configuration
     await page.locator('//div[@id="parallelApproval"]//input[@name="ApprovalType"]').click();
     await page.locator('//div[@data-p-checked="false"]//input[@name="ApprovalBasedOn"]').check();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the selection is registered

     await page.locator('//button[@aria-label="Preview"]').click();

     // Review the Request Details and Approver Configuration sections before saving
     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     await page.getByLabel("Save").click();
});


//fourth pattern

test('AdministrationApsCurd: Create fourth pattern', async ({ page }) => {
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

     await page.locator('//input[@id="requestTypeTitle"]').fill('Approval Based Request');
     await page.locator('//button[@id="formIconModeLibrary"]').click();
     await page.locator('//span[normalize-space()="pi-amazon"]').click();
     await page.getByLabel("Save").click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the form is saved
     await page.locator('//li[@class="p-autocomplete-input-token"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();

     // Add description and continue through the form wizard
     await page.locator('//div[@class="ql-editor ql-blank"]').type('This is a test description for the new request type.');
     await page.getByText('next').click();
     await page.locator('//span[normalize-space()="Next"]').click();

     // Select the approver and preview the request configuration
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the selection is registered
     await page.locator('//div[@data-p-checked="false"]//input[@name="ApprovalBasedOn"]').click();

     await page.locator('//button[@aria-label="Preview"]').click();

     // Review the Request Details and Approver Configuration sections before saving
     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     await page.getByLabel("Save").click();
});

//fifth pattern

test('AdministrationApsCurd: Create fifth pattern', async ({ page }) => {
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

     await page.locator('//input[@id="requestTypeTitle"]').fill('Amount Based Approval Request');
     await page.locator('//button[@id="formIconModeLibrary"]').click();
     await page.locator('//span[normalize-space()="pi-amazon"]').click();
     await page.getByLabel("Save").click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the form is saved
     await page.locator('//li[@class="p-autocomplete-input-token"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();

     // Add description and continue through the form wizard
     await page.locator('//div[@class="ql-editor ql-blank"]').type('This is a test description for the new request type.');
     await page.getByText('next').click();
     await page.locator('//span[normalize-space()="Next"]').click();

     // Select the approver and preview the request configuration
     await page.locator('//div[@id="requestTypeAmountTile"]').click();
     await page.locator('//input[@class="p-autocomplete-input p-inputtext p-component"]').fill('viren');
     await page.getByRole('option', { name: 'Viren Kundalia' }).click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the selection is registered
     await page.locator('//input[@name="FirstApproverAmount"]').type('1,000');
     await page.locator('//div[@class="approver-row-fields"]').click();
     await page.waitForLoadState('domcontentloaded');
     await page.locator('//button[@aria-label="Preview"]').click();
     //details of the requester details

     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     // Review the Request Details and Approver Configuration sections before saving
     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     await page.getByLabel("Save").click();
});

//sixth pattern


test('AdministrationApsCurd: Create sixth pattern', async ({ page }) => {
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

     await page.locator('//input[@id="requestTypeTitle"]').fill('Section Based Approval Request');
     await page.locator('//button[@id="formIconModeLibrary"]').click();
     await page.locator('//span[normalize-space()="pi-amazon"]').click();
     await page.getByLabel("Save").click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the form is saved
     await page.locator('//li[@class="p-autocomplete-input-token"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();

     // Add description and continue through the form wizard
     await page.locator('//div[@class="ql-editor ql-blank"]').type('This is a test description for the new request type.');
     await page.getByText('next').click();
     await page.locator('//span[normalize-space()="Next"]').click();

     // Select the approver and preview the request configuration
     await page.locator('//div[@id="requestTypeSectionBasedTile"]').click();
     await page.locator('//input[@class="p-autocomplete-input p-inputtext p-component"]').fill('viren');
     await page.getByRole('option', { name: 'Viren Kundalia' }).click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the selection is registered
     await page.locator('//div[@class="p-multiselect-trigger"]').click();
     await page.locator('//button[@class="p-multiselect-close p-link"]').click();
     await page.waitForLoadState('domcontentloaded');
     await page.locator('//button[@aria-label="Preview"]').click();
     //details of the requester details

     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     // Review the Request Details and Approver Configuration sections before saving
     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     await page.getByLabel("Save").click();
});


//seventh pattern

test('AdministrationApsCurd: Create seventh pattern', async ({ page }) => {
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

     await page.locator('//input[@id="requestTypeTitle"]').fill('Parallel Amount Approval Request');
     await page.locator('//button[@id="formIconModeLibrary"]').click();
     await page.locator('//span[normalize-space()="pi-amazon"]').click();
     await page.getByLabel("Save").click();
     await page.waitForTimeout(1000); // Wait for 1 second to ensure the form is saved
     await page.locator('//li[@class="p-autocomplete-input-token"]//input[@role="combobox"]').fill('Intern 2025');
     await page.getByRole('option', { name: 'Intern 2025' }).click();

     // Add description and continue through the form wizard
     await page.locator('//div[@class="ql-editor ql-blank"]').type('This is a test description for the new request type.');
     await page.getByText('next').click();
     await page.locator('//span[normalize-space()="Next"]').click();

     // Select the approver and preview the request configuration
     await page.locator('//div[@id="parallelApproval"]//input[@name="ApprovalType"]').click();
     await page.locator('//div[@id="requestTypeAmountTile"]').click();
     await page.locator('//input[@class="p-autocomplete-input p-inputtext p-component"]').fill('viren');
     await page.getByRole('option', { name: 'Viren Kundalia' }).click();
     await page.locator('//input[@name="FirstApproverAmount"]').type('10,000');
     await page.waitForLoadState('domcontentloaded');
     await page.locator('//button[@aria-label="Preview"]').click();

     // Review the Request Details and Approver Configuration sections before saving
     await page.locator('//span[normalize-space()="Request Details"]').click();
     await page.locator('//span[normalize-space()="Approver Configuration"]').click();
     await page.getByLabel("Save").click();
});







