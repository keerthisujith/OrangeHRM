# OrangeHRM -- Login Module Automation Prompt

## Objective

Create comprehensive functional test scenarios and Playwright automation
scripts for the OrangeHRM Login Module.

**Application URL:**
https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

Implement these scenarios following the framework conventions defined in
`playwright-mcp-context.md`.

------------------------------------------------------------------------

## 1. Valid Login Flow

Validate successful login using valid administrator credentials.

### Test Steps

-   Open the OrangeHRM application.
-   Enter a valid username.
-   Enter a valid password.
-   Click the Login button.
-   Verify that the user is redirected to the Dashboard section.
-   Verify that the dashboard heading or appropriate navigation menu are
    visible.

### Expected Result

Valid credentials are accepted and the administrator is successfully
redirected to the Dashboard.

------------------------------------------------------------------------

## 2. Invalid Username

Verify login failure with invalid username is provided.

### Test Steps

-   Open the OrangeHRM application.
-   Enter an invalid username.
-   Enter a valid password.
-   Click the Login button.
-   Verify that authentication fails.
-   Verify that the appropriate error message is displayed.
-   Verify that the user remains on the login page.

**Expected warning for the supplied application scenario:**

`Warning: No match for username and/or password.`

### Expected Result

The invalid login is rejected and the expected warning is displayed.

------------------------------------------------------------------------

## 3. End-to-End Employee Creation Flow -- PIM Module

### Test Steps

-   Open the OrangeHRM application.
-   Enter a valid username and password.
-   Verify successful authentication and dashboard navigation.
-   Click the PIM menu from the left-side navigation panel.
-   Verify that the Employee Information page is displayed.
-   Click the Add button.
-   Verify that the Add Employee page is displayed.
-   Enter the First Name.
-   Enter the Middle Name.
-   Enter the Last Name.
-   Verify that the Employee ID field is displayed.
-   Check whether the Employee ID field is editable.
-   Enter a unique Employee ID if the application permits editing it.
-   Click the Save button.
-   Verify that the employee record is created successfully.
-   Verify that the Personal Details page is displayed.
-   Verify the newly created employee's First Name.
-   Verify the newly created employee's Middle Name.
-   Verify the newly created employee's Last Name.
-   Verify the newly created Employee ID.
-   Verify that the complete employee creation journey finishes without
    unexpected errors.

### Expected Result

Login, PIM navigation, employee creation, and employee detail validation
should all succeed in one continuous end-to-end journey.

The newly created employee record should contain the expected First
Name, Middle Name, Last Name, and Employee ID.

------------------------------------------------------------------------

## 4. Login Flow (Data Driven using External File)

Validate OrangeHRM login using test data loaded from an external file,
with one independent test generated per data row.

### Test Data

Load rows from an external data file --- one of:

-   `testdata/opencart_logindata.csv`
-   `testdata/opencart_logindata.xlsx`
-   `testdata/opencart_logindata.json`

Each row contains:

-   `testName` or `TestName` --- scenario name
-   `username` --- login username
-   `password` --- login password
-   `expected` --- `success` or `failure`

Do not hard-code test data in the spec.

### Test Flow

For each data row:

-   Open the OrangeHRM login page:\
    `https://opensource-demo.orangehrmlive.com/web/index.php/auth/login`
-   Enter the username and password.
-   Click the login button.
-   Validate the result based on `expected`.

### Validation

**For `expected: success`:**

-   Verify login is successful.
-   Verify the Dashboard page is displayed.

**For `expected: failure`:**

-   Verify login is unsuccessful.

-   Verify the appropriate warning/error message, such as:

    `Warning: No match for username and/or Password.`

**For blank username/password:**

-   Verify the application's actual validation/error behavior.
-   Do not replace blank values with dummy data.

### Expected Result

Loading the external test data produces one independent test per row,
and the actual OrangeHRM login result matches each row's `expected`
value.
