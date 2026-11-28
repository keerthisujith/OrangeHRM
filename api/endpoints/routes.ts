export const Routes = {

    BASE_URL: 'https://restful-booker.herokuapp.com',

    // Booking Routes
    GET_ALL_BOOKING: '/booking',
    GET_BOOKING_BY_ID: '/booking/{id}',
    CREATE_BOOKING: '/booking',
    UPDATE_BOOKING: '/booking/{id}',
    PARTIAL_UPDATE_BOOKING: '/booking/{id}',
    DELETE_BOOKING: '/booking/{id}',

    // Authentication
    CREATE_TOKEN: '/auth',

    // Health Check
    PING: '/ping',

};