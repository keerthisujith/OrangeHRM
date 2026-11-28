import { test as base } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

dotenv.config();

const appUrl = process.env.WEB_APP_URL;

if (!appUrl) {
    throw new Error('WEB_APP_URL must be configured in .env');
}

type PageFixtures = {
    loginPage: LoginPage;
    pimPage: PimPage;
};

export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        await page.goto(appUrl);
        await use(new LoginPage(page));
    },
    pimPage: async ({ page }, use) => {
        await use(new PimPage(page));
    },
});

test.afterEach(async ({ page, context }) => {
    if (!page.isClosed()) {
        await page.close();
    }

    await context.close();
});

export { expect } from '@playwright/test';