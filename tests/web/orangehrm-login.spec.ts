import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Valid administrator login reaches the Dashboard @master @sanity @regression @web', async ({ loginPage }) => {
    const { email: username, password } = Helper.getLoginDetails();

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