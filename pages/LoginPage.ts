import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly loginHeading: Locator;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly loginError: Locator;
    private readonly requiredFieldMessages: Locator;
    private readonly dashboardHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible names verified on the live page
        this.loginHeading = page.getByRole('heading', { name: 'Login' });
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.loginError = page.getByRole('alert');
        this.requiredFieldMessages = page.getByText('Required', { exact: true });
        this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    }

    /**
     * Enters the supplied credentials and submits the login form.
     * @param username - Username to enter
     * @param password - Password to enter
     */
    async login(username: string, password: string): Promise<void> {
        try {
            await this.usernameInput.fill(username);
            await this.passwordInput.fill(password);
            await this.loginButton.click();
        } catch (error) {
            console.log(`Login failed: ${error}`);
            throw error;
        }
    }

    /**
     * Checks that the login page is displayed at its expected URL.
     * @returns Promise<boolean> - true when the login page and its fields are visible
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            await this.loginHeading.waitFor({ state: 'visible' });
            await this.usernameInput.waitFor({ state: 'visible' });
            await this.passwordInput.waitFor({ state: 'visible' });
            return this.page.url().endsWith('/auth/login');
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Checks that authentication reached the Dashboard page.
     * @returns Promise<boolean> - true when the dashboard URL and heading are visible
     */
    async isDashboardPageExists(): Promise<boolean> {
        try {
            await this.dashboardHeading.waitFor({ state: 'visible' });
            return this.page.url().endsWith('/dashboard/index');
        } catch (error) {
            console.log(`Error checking dashboard page: ${error}`);
            return false;
        }
    }

    /**
     * Returns the visible login error message.
     * @returns Promise<string> - The error text, or an empty string when unavailable
     */
    async getLoginErrorMessage(): Promise<string> {
        await this.loginError.waitFor({ state: 'visible' });
        return (await this.loginError.first().textContent())?.trim() ?? '';
    }

    /**
     * Counts required-field validation messages on the login form.
     * @returns Promise<number> - Number of visible required-field messages
     */
    async getRequiredFieldMessageCount(): Promise<number> {
        return this.requiredFieldMessages.count();
    }
}