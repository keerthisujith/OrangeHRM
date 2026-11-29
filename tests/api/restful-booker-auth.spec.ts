import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

test.describe('Restful Booker Authentication API Tests', () => {
    test('POST - Successful login @master @sanity @api', async ({ request }) => {
        const username = process.env.API_USER_NAME;
        const password = process.env.API_PASSWORD;

        expect(username, 'API_USER_NAME must be configured').toBeTruthy();
        expect(password, 'API_PASSWORD must be configured').toBeTruthy();

        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username,
                password,
            },
        });

        expect(response.status(), 'Authentication should return HTTP 200').toBe(200);

        const responseBody = await response.json();

        expect(responseBody, 'Authentication response should contain a token property').toHaveProperty('token');
        expect(typeof responseBody.token, 'The token should be a string').toBe('string');
        expect(responseBody.token.length, 'The token should not be empty').toBeGreaterThan(0);
    });

    test('POST - Invalid login @master @regression @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: 'invalid-user',
                password: 'invalid-password',
            },
        });

        expect(response.status(), 'Invalid authentication should return HTTP 200 with a failure reason').toBe(200);

        const responseBody = await response.json();
        expect(responseBody.reason, 'Invalid authentication should return the Bad credentials reason').toBe('Bad credentials');
    });
});
