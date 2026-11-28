import { test as base } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../pages/LoginPage';

dotenv.config();

const appUrl = process.env.WEB_APP_URL;

if (!appUrl) {
    throw new Error('WEB_APP_URL must be configured in .env');
}

type PageFixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        await page.goto(appUrl);
        await use(new LoginPage(page));
    },
});

test.afterEach(async ({ page, context }) => {
    if (!page.isClosed()) {
        await page.close();
    }

    await context.close();
});

export { expect } from '@playwright/test';