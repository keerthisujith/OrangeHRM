# Restful Booker API -- API Test Prompts

**Base URL:** https://restful-booker.herokuapp.com/

## Common Requirements

For every prompt:

-   Create a Playwright API test using TypeScript.
-   Use the existing Playwright project/framework structure.
-   Use Playwright's `request` fixture or `APIRequestContext`, according
    to the existing project framework.
-   Use the existing Routes constants when the project already defines
    them.
-   For authentication, use the existing `CREATE_TOKEN` route constant
    for `POST /auth`. Do not invent a new route constant.
-   Read credentials from the existing environment variables (such as
    `API_USER_NAME` and `API_PASSWORD`). Do not hardcode credentials in
    the test.
-   Keep request construction, response parsing, and assertions clear
    for beginners.
-   Validate status codes, response structure, and important business
    fields.
-   Add meaningful test and assertion messages.
-   Avoid weak assertions such as checking only that a response exists.
-   Use API response data as input to later operations in workflow
    tests.
-   Keep independent tests independent; do not rely on another test's
    execution order unless the prompt explicitly requires a workflow.
-   For CRUD tests, use deterministic test data and capture returned
    IDs.
-   Where the API's behavior is not guaranteed by the supplied test
    material, validate the response contract rather than adding
    unsupported assumptions.

------------------------------------------------------------------------

## Authentication

### 1. Successful Login

Create a Playwright API test using TypeScript to verify successful
authentication.

1.  Use `CREATE_TOKEN` from Routes.
2.  Send a POST request with valid username and password read from
    environment variables.
3.  Verify that the status code is `200`.
4.  Parse the JSON response.
5.  Verify that the response contains a `token` property.
6.  Verify that `token` is a non-empty string.

### Expected Result

The API returns status code `200`, and the response contains a non-empty
authentication token.
