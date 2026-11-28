# OrangeHRM – Login Module Automation Prompt

## Objective

Create comprehensive functional test scenarios and Playwright automation scripts for the OrangeHRM Login Module.

**Application URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

---

## 1. Valid Login Flow

Validate successful login using valid administrator credentials.

1. Open the OrangeHRM application.
2. Verify that the login page is displayed.
3. Enter a valid username.
4. Enter a valid password.
5. Click the Login button.
6. Verify successful authentication.
7. Verify that the user is redirected to the Dashboard section.
8. Verify that the dashboard heading or appropriate navigation menu are visible.

### Expected Result

Valid credentials are accepted and the administrator is successfully redirected to the Dashboard.

---

## 2. Invalid Username

Verify login failure with invalid username is provided.

1. Open the OrangeHRM application.
2. Enter an invalid username.
3. Enter a valid password.
4. Click the Login button.
5. Verify that authentication fails.
6. Verify that the appropriate error message is displayed.
7. Verify that the user remains on the login page.

**Expected warning for the supplied application scenario:**

`Warning: No match for username and/or password.`

### Expected Result

The invalid login is rejected and the expected warning is displayed.
