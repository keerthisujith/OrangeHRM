import { test, expect } from '../../fixtures/pageFixtures';
import path from 'path';
import { Helper } from '../../utils/helper';
import { DataProvider } from '../../utils/DataReader';

type LoginTestData = {
    testName?: string;
    TestName?: string;
    username: string;
    password: string;
    expected: 'success' | 'failure';
};

const loginData = DataProvider.readJson(
    path.resolve(process.cwd(), 'testdata/opencart_logindata.json'),
) as LoginTestData[];

test('Valid administrator login reaches the Dashboard @master @sanity @regression @web', async ({ loginPage }) => {
    const { username, password } = Helper.getLoginDetails();

    await test.step('1) Open the application and verify the login page', async () => {
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('2) Enter valid administrator credentials and log in', async () => {
        await loginPage.login(username, password);
    });

    await test.step('3) Verify successful authentication and the Dashboard', async () => {
        expect(await loginPage.isDashboardPageExists()).toBeTruthy();
    });

    console.log('✅ Valid administrator login completed successfully.');
});

test('Invalid username is rejected with a warning @master @sanity @regression @web', async ({ loginPage }) => {
    const { password } = Helper.getLoginDetails();

    await test.step('1) Open the application and verify the login page', async () => {
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('2) Submit an invalid username with a valid password', async () => {
        await loginPage.login('invalid-user-for-test', password);
    });

    await test.step('3) Verify the login warning and remain on the login page', async () => {
        const errorMessage = await loginPage.getLoginErrorMessage();
        expect(errorMessage).toMatch(/^(Invalid credentials|Warning: No match for username and\/or password\.)$/);
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    console.log('✅ Invalid username was rejected successfully.');
});

for (const [index, loginCase] of loginData.entries()) {
    const caseName = loginCase.testName ?? loginCase.TestName ?? `Login data row ${index + 1}`;

    test(`${caseName} (row ${index + 1}) @master @regression @datadriven @web`, async ({ loginPage }) => {
        await test.step('1) Open the application login page', async () => {
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('2) Submit the credentials from the data row', async () => {
            await loginPage.login(loginCase.username, loginCase.password);
        });

        await test.step('3) Validate the result against the expected outcome', async () => {
            if (loginCase.expected === 'success') {
                expect(await loginPage.isDashboardPageExists()).toBeTruthy();
            } else if (!loginCase.username.trim() || !loginCase.password.trim()) {
                expect(await loginPage.getRequiredFieldMessageCount()).toBeGreaterThan(0);
                expect(await loginPage.isLoginPageExists()).toBeTruthy();
            } else {
                const errorMessage = await loginPage.getLoginErrorMessage();
                expect(errorMessage).toMatch(/^(Invalid credentials|Warning: No match for username and\/?or password\.)$/i);
                expect(await loginPage.isLoginPageExists()).toBeTruthy();
            }
        });

        console.log(`✅ Data-driven login scenario completed: ${caseName}.`);
    });
}