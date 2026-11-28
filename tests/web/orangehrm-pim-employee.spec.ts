import path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';
import { Helper } from '../../utils/helper';

type EmployeeTestData = {
    first_name: string;
    middle_name: string;
    last_name: string;
};

const employeeData = DataProvider.readJson(
    path.resolve(process.cwd(), 'testdata/pim_module_data.json'),
) as EmployeeTestData;

test('Create an employee through the PIM module @master @regression @end-to-end @web', async ({ loginPage, pimPage }) => {
    const { username, password } = Helper.getLoginDetails();
    const employeeId = String(Date.now()).slice(-10);

    await test.step('1) Log in and verify the Dashboard', async () => {
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
        await loginPage.login(username, password);
        expect(await loginPage.isDashboardPageExists()).toBeTruthy();
    });

    await test.step('2) Open PIM and verify Employee Information', async () => {
        await pimPage.openPimModule();
        expect(await pimPage.isEmployeeInformationPageExists()).toBeTruthy();
    });

    await test.step('3) Open Add Employee and enter employee details', async () => {
        await pimPage.clickAddEmployee();
        expect(await pimPage.isAddEmployeePageExists()).toBeTruthy();
        expect(await pimPage.isEmployeeIdEditable()).toBeTruthy();
        await pimPage.fillEmployeeDetails(
            employeeData.first_name,
            employeeData.middle_name,
            employeeData.last_name,
            employeeId,
        );
    });

    await test.step('4) Save and verify the Personal Details record', async () => {
        await pimPage.saveEmployee();
        expect(await pimPage.isPersonalDetailsPageExists(employeeData.first_name, employeeData.last_name)).toBeTruthy();
        expect(await pimPage.getEmployeeDetails()).toEqual({
            firstName: employeeData.first_name,
            middleName: employeeData.middle_name,
            lastName: employeeData.last_name,
            employeeId,
        });
    });

    console.log('✅ PIM employee creation and details validation completed successfully.');
});