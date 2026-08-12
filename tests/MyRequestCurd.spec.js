//@ts-check

import { test, expect } from '@playwright/test';

test('MyRequestCurd: Create', async ({ page }) => {
     // Navigate to the MyRequest page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Wait for the page to finish loading network activity and for the visible "New" button
     await page.waitForSelector('button:has-text("New"):visible', { timeout: 60000 });

     // Open the new request form dialog
     await page.getByLabel("New").click();

     // Select the request form type and category details
     await page.locator('//div[@aria-label="Select Form Type"]').click();
     await page.getByRole('option', { name: 'Approval Based Request' }).click();
     await page.locator('//input[@id="title"]').fill('Test Request Form');
     await page.locator('//div[@aria-label="Select Department"]').click();
     await page.getByRole('option', { name: 'Administration' }).click();
     await page.locator('//div[@aria-label="Select Category"]').click();
     await page.getByRole('option', { name: 'sdcfewf' }).click();
    

     // Fill in the long-form description and text fields
     await page.locator('//div[@class="ql-editor ql-blank"]').fill('this is a test description for the request form and it is a test for the request form');
     await page.locator('//span[@id="firstApprover"]//input[@role="combobox"]').fill('Viren Kundalia');
     await page.getByRole('option', { name: 'Viren Kundalia' }).click();
     await page.locator('//span[@id="secondApprover"]//input[contains(@role,"combobox")]').fill('Viren Kundalia');
     await page.getByRole('option', { name: 'Viren Kundalia' }).click();
     await page.locator('//span[@id="thirdApprover"]//input[contains(@role,"combobox")]').fill('Paras Sanghani');
     await page.getByRole('option', { name: 'Paras Sanghani' }).click();

     // await page.locator('//input[@id="SingleLine"]').fill('this is a test description');
     // await page.locator('//textarea[@id="MultiLine"]')
     //      .fill('this is a test for the request form and it is a test for the request form');

     // // Complete the number, dropdown, and multi-select form fields
     // await page.locator('//input[@name="Number"]').fill('1234567890');
     // await page.locator('//div[@id="DropdownSingle"]//div[@role="button"]').click();
     // await page.locator('//li[@id="dropdownItem_1"]').click();
     // await page.locator('//div[@id="DropdownMulti"]//div[@class="p-multiselect-trigger"]').click();
     // await page.getByRole('option', { name: 'AA' }).click();
     // await page.locator('//button[@aria-label="Close"]').click();

     // // Choose radio buttons and checkboxes for request attributes
     // await page.locator('//input[@id="RadioButton0"]').click();
     // await page.getByLabel("QQ").click();
     // await page.getByLabel("WW").click();
     // await page.locator('//label[normalize-space()="EE"]').click();

     // // Set the date and date-time values
     // await page.locator('//input[@name="DateOnly"]').click();
     // await page.locator('//span[@aria-disabled="false"][normalize-space()="3"]').click();
     // await page.locator('//input[contains(@name,"DateAndTime")]').click();

     // // Choose special list values and close the dropdown panel
     // await page.locator('//div[@id="SpeListMulti"]//div[@class="p-multiselect-trigger"]').click();
     // await page.getByRole('option', { name: 'Marketing' }).click();
     // await page.getByRole('option', { name: 'Finance' }).click();
     // await page.getByRole('option', { name: 'Sales' }).click();
     // await page.locator('//button[@aria-label="Close"]').click();
     // await page.locator('//div[@id="SpeListSingle"]//div[@role="button"]').click();
     // await page.getByRole('option', { name: 'Leave Requests' }).click();

     // Submit the request and wait for the server response
     await page.getByLabel("Submit").click();
     await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the form submission is complete

});

// Update request
test('MyRequestCurd:Update', async ({ page }) => {
     // Navigate to the MyRequest page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Wait for the page to finish loading network activity and for the visible "New" button
     await page.waitForSelector('button:has-text("New"):visible', { timeout: 60000 });

     // Open the request row and view its details dialog
     await page.locator('//div[contains(text(),"#2339582356")]').click();
     await page.getByLabel("View Details").click();
     await page.waitForLoadState('domcontentloaded');

     // Click the edit action from the request details dialog
     await page.getByRole('button', { name: 'Edit Request' }).click();

     // Update the request date value before submission
     await page.locator('//input[@name="DateAndTime"]').click();
     await page.locator('//span[@aria-disabled="false"][normalize-space()="4"]').click();

     // Submit the updated request and confirm the action
     await page.getByLabel("Submit").click();
     await page.locator('//button[@aria-label="Yes"]').click();
     await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the form submission is complete

     // Return to the previous page after the update is confirmed
     await page.getByLabel("Go Back").click();

});

// Delete request

test('MyRequestCurd: Delete', async ({ page }) => {
     // Navigate to the MyRequest page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Wait for the page to finish loading network activity and for the visible "New" button
     await page.waitForSelector('button:has-text("New"):visible', { timeout: 60000 });

     // Select the request row and delete it from the list
     await page.locator('(//input[@aria-label="Row Selected null"])[1]').click();
     await page.getByLabel("Delete").click();
     await page.locator('//button[@id="requestYesButton"]').click();
     
});

// Visit all sections of the Request

test('MyRequestCurd: Visit all sections of the Request', async ({ page }) => {
     // Navigate to the MyRequest page
     await page.goto('https://sharepointonlineempower.sharepoint.com/sites/ListLanguageTest/APS_1/APS_16/SitePages/APS_16.aspx');
     await page.waitForLoadState('domcontentloaded');

     // Wait for the page to finish loading network activity and for the visible "New" button
     await page.waitForSelector('button:has-text("New"):visible', { timeout: 60000 });

     // Switch through the request section tabs to visit each one
     await page.getByText('My Assigned Requests').click();
     await page.getByText('All Requests').click();
     await page.getByText('Email Requests').click();
     
});




