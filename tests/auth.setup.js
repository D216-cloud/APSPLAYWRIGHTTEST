// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { readFile, mkdir } from 'fs/promises';
import path from 'path';
import url from 'url';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const usersPath = path.join(__dirname, 'data', 'users.json');

/**
 * This setup test logs in once and saves authenticated storage state.
 * Re-run this file whenever the saved session expires.
 */
test('auth.setup: login once and save authenticated session', async ({ browser }) => {
  const storageStatePath = path.resolve(process.cwd(), '.auth', 'user.json');
  const userData = JSON.parse(await readFile(usersPath, 'utf-8'));
  await mkdir(path.dirname(storageStatePath), { recursive: true });

  const context = await browser.newContext({ storageState: undefined });
  const page = await context.newPage();
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login(userData.username, userData.password);

  await dashboardPage.waitForLoad();
  await context.storageState({ path: storageStatePath });
  await context.close();

  console.log(`Saved authenticated session to ${storageStatePath}`);
});
