import { Locator, Page } from '@playwright/test';

export class PimPage {
    private readonly page: Page;

    // Locators
    private readonly pimMenu: Locator;
    private readonly addButton: Locator;
    private readonly addEmployeeHeading: Locator;
    private readonly employeeInformationHeading: Locator;
    private readonly personalDetailsHeading: Locator;
    private readonly firstNameInput: Locator;
    private readonly middleNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly employeeIdInput: Locator;
    private readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible names verified on the live page
        this.pimMenu = page.getByRole('link', { name: 'PIM', exact: true });
        this.addButton = page.getByRole('button', { name: /Add/ });
        this.addEmployeeHeading = page.getByRole('heading', { name: 'Add Employee' });
        this.employeeInformationHeading = page.getByRole('heading', { name: 'Employee Information' });
        this.personalDetailsHeading = page.getByRole('heading', { name: 'Personal Details' });
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.middleNameInput = page.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.employeeIdInput = page
            .locator('.oxd-input-group')
            .filter({ has: page.getByText('Employee Id', { exact: true }) })
            .getByRole('textbox');
        this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    }

    /**
     * Opens the PIM module from the side navigation.
     */
    async openPimModule(): Promise<void> {
        await this.pimMenu.click();
    }

    /**
     * Checks that the Employee Information page is displayed.
     * @returns Promise<boolean> - true when the employee list and Add action are visible
     */
    async isEmployeeInformationPageExists(): Promise<boolean> {
        try {
            await this.addButton.waitFor({ state: 'visible' });
            return this.page.url().endsWith('/pim/viewEmployeeList')
                && await this.employeeInformationHeading.isVisible();
        } catch (error) {
            console.log(`Error checking Employee Information page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the Add Employee form.
     */
    async clickAddEmployee(): Promise<void> {
        await this.addButton.click();
    }

    /**
     * Checks that the Add Employee form is displayed.
     * @returns Promise<boolean> - true when the form heading is visible
     */
    async isAddEmployeePageExists(): Promise<boolean> {
        try {
            await this.addEmployeeHeading.waitFor({ state: 'visible' });
            return this.page.url().endsWith('/pim/addEmployee');
        } catch (error) {
            console.log(`Error checking Add Employee page: ${error}`);
            return false;
        }
    }

    /**
     * Checks whether the Employee ID field can be edited.
     * @returns Promise<boolean> - true when the field is editable
     */
    async isEmployeeIdEditable(): Promise<boolean> {
        return this.employeeIdInput.isEditable();
    }

    /**
     * Enters employee details and a unique Employee ID.
     * @param firstName - Employee first name
     * @param middleName - Employee middle name
     * @param lastName - Employee last name
     * @param employeeId - Unique Employee ID for this run
     */
    async fillEmployeeDetails(
        firstName: string,
        middleName: string,
        lastName: string,
        employeeId: string,
    ): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.middleNameInput.fill(middleName);
        await this.lastNameInput.fill(lastName);
        await this.employeeIdInput.fill(employeeId);
    }

    /**
     * Saves the employee record.
     */
    async saveEmployee(): Promise<void> {
        await this.saveButton.click();
    }

    /**
     * Checks that the Personal Details page is displayed after saving.
     * @returns Promise<boolean> - true when the personal details heading is visible
     */
    async isPersonalDetailsPageExists(firstName: string, lastName: string): Promise<boolean> {
        try {
            await this.personalDetailsHeading.waitFor({ state: 'visible' });
            await this.page
                .getByRole('heading', { name: `${firstName} ${lastName}`, exact: true })
                .waitFor({ state: 'visible' });
            return this.page.url().includes('/pim/viewPersonalDetails/empNumber/');
        } catch (error) {
            console.log(`Error checking Personal Details page: ${error}`);
            return false;
        }
    }

    /**
     * Reads the employee details displayed on the Personal Details form.
     * @returns Employee names and ID currently shown by the application
     */
    async getEmployeeDetails(): Promise<{
        firstName: string;
        middleName: string;
        lastName: string;
        employeeId: string;
    }> {
        return {
            firstName: await this.firstNameInput.inputValue(),
            middleName: await this.middleNameInput.inputValue(),
            lastName: await this.lastNameInput.inputValue(),
            employeeId: await this.employeeIdInput.inputValue(),
        };
    }
}