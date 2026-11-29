import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

interface BookingPayload {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: {
        checkin: string;
        checkout: string;
    };
    additionalneeds: string;
}

const bookingPayload: BookingPayload = {
    firstname: 'Keerthi',
    lastname: 'Automation',
    totalprice: 275,
    depositpaid: true,
    bookingdates: {
        checkin: '2026-12-10',
        checkout: '2026-12-15',
    },
    additionalneeds: 'Breakfast',
};

function validateBookingSchema(booking: BookingPayload): void {
    const schema = DataProvider.readJson('./api/schemas/booking_api_schema.json');
    const ajv = new Ajv({ validateFormats: false });
    const validate = ajv.compile(schema);

    const isValid = validate(booking);
    expect(isValid, `Booking should match the API schema: ${JSON.stringify(validate.errors ?? [])}`).toBeTruthy();
}

function expectBookingDetails(actual: BookingPayload, expected: BookingPayload, messagePrefix: string): void {
    expect(actual.firstname, `${messagePrefix}: firstname`).toBe(expected.firstname);
    expect(actual.lastname, `${messagePrefix}: lastname`).toBe(expected.lastname);
    expect(actual.totalprice, `${messagePrefix}: totalprice`).toBe(expected.totalprice);
    expect(actual.depositpaid, `${messagePrefix}: depositpaid`).toBe(expected.depositpaid);
    expect(actual.bookingdates.checkin, `${messagePrefix}: checkin`).toBe(expected.bookingdates.checkin);
    expect(actual.bookingdates.checkout, `${messagePrefix}: checkout`).toBe(expected.bookingdates.checkout);
    expect(actual.additionalneeds, `${messagePrefix}: additionalneeds`).toBe(expected.additionalneeds);
}

test.describe('Restful Booker Booking API Tests', () => {
    test('POST - Create a new booking @master @regression @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.CREATE_BOOKING}`, {
            data: bookingPayload,
        });

        expect(response.status(), 'Create booking should return HTTP 200').toBe(200);

        const responseBody = await response.json();
        expect(Array.isArray(responseBody), 'Create booking response should be a JSON object').toBeFalsy();
        expect(typeof responseBody, 'Create booking response should be an object').toBe('object');
        expect(responseBody, 'Create booking response should contain bookingid').toHaveProperty('bookingid');
        expect(typeof responseBody.bookingid, 'bookingid should be a number').toBe('number');
        expect(responseBody, 'Create booking response should contain booking').toHaveProperty('booking');

        const returnedBooking = responseBody.booking as BookingPayload;
        validateBookingSchema(returnedBooking);
        expectBookingDetails(returnedBooking, bookingPayload, 'Created booking');
    });

    test('GET - All bookings @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_BOOKING}`);

        expect(response.status(), 'Get all bookings should return HTTP 200').toBe(200);

        const responseBody = await response.json();
        expect(Array.isArray(responseBody), 'Get all bookings response should be a JSON array').toBeTruthy();

        for (const booking of responseBody) {
            expect(booking, 'Each booking record should contain bookingid').toHaveProperty('bookingid');
            expect(typeof booking.bookingid, 'Each bookingid should be a number').toBe('number');
        }
    });

    test('GET - Booking by ID @master @sanity @api', async ({ request }) => {
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_BOOKING}`, {
            data: bookingPayload,
        });

        expect(createResponse.status(), 'Create prerequisite booking should return HTTP 200').toBe(200);
        const createBody = await createResponse.json();
        expect(typeof createBody.bookingid, 'Prerequisite bookingid should be a number').toBe('number');

        const bookingId = createBody.bookingid as number;
        const bookingRoute = Routes.GET_BOOKING_BY_ID.replace('{id}', String(bookingId));
        const response = await request.get(`${BASE_URL}${bookingRoute}`);

        expect(response.status(), 'Get booking by ID should return HTTP 200').toBe(200);

        const responseBody = await response.json();
        expect(Array.isArray(responseBody), 'Get booking by ID response should be an object, not an array').toBeFalsy();
        expect(typeof responseBody, 'Get booking by ID response should be an object').toBe('object');

        expect(typeof responseBody.firstname, 'firstname should be a string').toBe('string');
        expect(typeof responseBody.lastname, 'lastname should be a string').toBe('string');
        expect(typeof responseBody.totalprice, 'totalprice should be a number').toBe('number');
        expect(typeof responseBody.depositpaid, 'depositpaid should be a boolean').toBe('boolean');
        expect(typeof responseBody.bookingdates, 'bookingdates should be an object').toBe('object');
        expect(typeof responseBody.bookingdates.checkin, 'checkin should be a string').toBe('string');
        expect(typeof responseBody.bookingdates.checkout, 'checkout should be a string').toBe('string');
        expect(typeof responseBody.additionalneeds, 'additionalneeds should be a string').toBe('string');

        validateBookingSchema(responseBody as BookingPayload);
        expectBookingDetails(responseBody as BookingPayload, bookingPayload, 'Retrieved booking');
    });
});
