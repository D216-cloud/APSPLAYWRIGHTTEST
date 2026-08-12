import { test } from '@playwright/test';

test('AdministrationApsCurd:Request Form Request Fields', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');
     // Wait until the main page loads and the "New" action button becomes visible
     await page.waitForSelector('button:has-text("New"):visible', { timeout: 60000 });
     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="Administration"]').click();
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.locator('(//label[@class="switchOff"][normalize-space()="No"])[1]').click();
     await page.waitForTimeout(1000);
     await page.locator('(//label[@class="switchOff"][normalize-space()="No"])[2]').click();
     await page.waitForTimeout(1000);
     await page.locator('//button[@id="configurationSave"]').click();
     await page.locator('//button[@id="dataSaveYes"]').click();
     await page.waitForLoadState('domcontentloaded');
     await page.locator('//span[normalize-space()="Requests"]').click();
     await page.getByLabel("New").click();
     await page.locator('//input[@id="title"]').fill('Test App Configuration');
     await page.locator('//div[@aria-label="Select Department"]').click();
     await page.getByRole('option', { name: 'Administration' }).click();
     await page.getByLabel("Submit").click();
     await page.waitForTimeout(1000);
});

//from rules

test('AdministrationApsCurd: Request Form ,Form Rules', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');
     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="Administration"]').click();
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.locator('//span[normalize-space()="Form Rules"]').click();
     await page.locator('//span[normalize-space()="Form Rules"]/following::label[normalize-space()="Yes"][1]').click();
     await page.locator('(//label[@class="switchOff"][normalize-space()="No"])[2]').click();
     await page.locator('//button[@id="configurationSave"]').click();
     await page.locator('//button[@id="dataSaveYes"]').click();
     await page.waitForLoadState('domcontentloaded');
     await page.locator('//span[normalize-space()="Requests"]').click();
     await page.getByLabel("New").click();
     await page.locator('//span[normalize-space()="My Board"]').click();
});

//from request experience

test('AdministrationApsCurd: Request Form ,Request Experience', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');
     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.locator('//span[normalize-space()="Request Experience"]').click();
     await page.locator('//span[normalize-space()="Form Rules"]/following::label[normalize-space()="No"][1]').click();
     await page.locator('//div[@class="property-pane-input-text flex align-items-center"]//label[@class="switchOff"][normalize-space()="No"]').click();
     await page.locator('//button[@id="configurationSave"]').click();
     await page.locator('//button[@id="dataSaveYes"]').click();
     await page.waitForLoadState('domcontentloaded');
     await page.locator('//span[normalize-space()="My Board"]').click();
     await page.locator('//div[normalize-space()="Approval Request for Purchase of Specialized Software License"]').click();
     //verify custom field are display text are visible
     await page.getByText('Custom Field').isVisible();
     await page.waitForTimeout(1000);
     await page.locator('//span[normalize-space()="Administration"]').click();
     await page.waitForTimeout(1000);

});

//from workflow
test('AdministrationApsCurd: Request Form ,Workflow', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');
     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.locator('//span[normalize-space()="Workflow"]').click();
     await page.locator('(//label[@class="switchOff"][normalize-space()="No"])[1]').click();
     await page.locator("//div[@class='lg:col-12 md:col-12 col-12 configuration-row border-none']//label[@class='switchOff'][normalize-space()='No']").click();
     await page.locator('//button[@id="configurationSave"]').click();
     await page.locator('//button[@id="dataSaveYes"]').click();
     await page.waitForLoadState('domcontentloaded');
});

//from request actions (panding)
test('AdministrationApsCurd: Request Form , Request Actions', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');
     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.locator('//span[normalize-space()="Workflow"]').click();
     await page.locator('//span[normalize-space()="Request Actions"]').click();
     await page.locator('//span[normalize-space()="Form Rules"]/following::label[normalize-space()="Yes"][1]').click();
     // await page.locator('//button[@id="configurationSave"]').click();
     // await page.locator('//button[@id="dataSaveYes"]').click();
     // await page.waitForLoadState('domcontentloaded');
});

//from regional settings
test('AdministrationApsCurd: Request Form , Regional Settings', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');
     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.locator('//span[normalize-space()="Regional Settings"]').click();
     await page.locator('//span[normalize-space()="Language"]').click();
     await page.locator('//span[normalize-space()="Language"]').click();
     await page.locator('(//label[normalize-space()="No"])[1]').click();
     await page.locator('//div[@id="defaultLanguage"]').click();
     await page.locator('//li[@id="dropdownItem_3"]').click();
     await page.locator('//span[normalize-space()="Date & Time"]').click();
     await page.locator("//div[@aria-label='Select DateTime Format']").click();
     await page.locator('//span[normalize-space()="MM/dd/yy h:mm a"]').click();
     await page.locator('//div[@id="dateTimeSeparator"]//div[@role="button"]').click();
     await page.locator('//li[@id="dropdownItem_1"]').click();
     await page.locator('//button[@id="configurationSave"]').click();
     await page.locator('//button[@id="dataSaveYes"]').click();
     await page.waitForLoadState('domcontentloaded');
});

test('AdministrationApsCurd: Request Form , Appearance', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.locator('//span[normalize-space()="Appearance"]').click();
     await page.locator('//input[@id="applicationName"]').fill('Test App Configuration');
     await page.locator('//div[@id="systemFont"]//div[@role="button"]').click();
     await page.locator('//span[normalize-space()="sans-serif"]').click();
     await page.locator('(//label[normalize-space()="No"])[1]').click();
     await page.locator('//span[normalize-space()="Header"]').click();
     await page.locator('//input[@id="headerColorText"]').fill('#FF0000');
     await page.locator('//input[@id="headerTextColorText"]').fill('#00FF00');
     await page.locator('//span[normalize-space()="Request Status Styling"]').click();
     await page.locator("//input[@id='submitRequestBackgroundText']").fill('#0000FF');
     await page.locator('//input[@id="submitRequestColorText"]').fill('#FFFFFF');
     await page.locator('//input[@id="reSubmitRequestBackgroundText"]').fill('#FFFF00');
     await page.locator('//input[@id="reSubmitRequestColorText"]').fill('#000000');
     await page.locator('//input[@id="approvedRequestBackgroundText"]').fill('#00FF00');
     await page.locator('//input[@id="approvedRequestColorText"]').fill('#FF00FF');
     await page.locator('//input[@id="rejectRequestBackgroundText"]').fill('#df0000');
     await page.locator('//input[@id="rejectRequestColorText"]').fill('#00FFFF');
     await page.locator('//input[@id="closedRequestBackgroundText"]').fill('#000000');
     await page.locator('//input[@id="saveDraftRequestBackgroundText"]').fill('#000000');
     await page.locator('//input[@id="saveDraftRequestColorText"]').fill('#FFFFFF');
     await page.locator('//input[@id="totalRequestBackgroundText"]').fill('#FFFFFF');
     await page.locator('//input[@id="totalRequestColorText"]').fill('#000000');
     await page.locator('//span[normalize-space()="Priority Badge Colors"]').click();
     await page.locator('//input[@id="urgentPriorityBadgeText"]').fill('#df0000');
     await page.locator('//input[@id="highPriorityBadgeText"]').fill('#FF0000');
     await page.locator('//input[@id="mediumPriorityBadgeText"]').fill('#FFCC00');
     await page.locator('//input[@id="lowPriorityBadgeText"]').fill('#00FF00');
     await page.locator('//span[normalize-space()="Data Table"]').click();
     await page.locator('//input[@id="tableHeaderColorText"]').fill('#0000FF');
     await page.locator('//input[@id="tableHeaderTextColorText"]').fill('#FFFFFF');
     await page.locator('//button[@id="configurationSave"]').click();
     await page.locator('//button[@id="dataSaveYes"]').click();
     await page.waitForLoadState('domcontentloaded');

});

test('AdministrationApsCurd: Request Form , System', async ({ page }) => {
     // Navigate to the Administration page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Open the Administration section from the navigation area
     await page.locator('//span[normalize-space()="App Configuration"]').click();
     await page.locator('//span[normalize-space()="System"]').click();
     await page.locator('//span[normalize-space()="System Features"]').click();
     await page.locator('//span[normalize-space()="System Features"]').click();
     await page.locator('(//label[normalize-space()="No"])[1]').click();
     await page.locator('//button[@id="configurationSave"]').click();
     await page.locator('//button[@id="dataSaveYes"]').click();
     await page.waitForLoadState('domcontentloaded');  
});
