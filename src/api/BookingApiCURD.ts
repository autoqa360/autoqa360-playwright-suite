import { request, APIRequestContext, expect } from "@playwright/test";
import BookingApiJson from "../data/bookingTestData.json";
import logger from "../utils/LoggerUtil";

export default class BookingApiCURD {
        private reqContext!: APIRequestContext;
        private bookingId!: number;

    private readonly defaultHeaders = {
        "Content-Type": "application/json",
        Accept: "application/json",
    };

    private readonly authHeaders = {
        Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM=",
    };

    constructor(private baseURL: string) {}

    private buildUrl(endpoint: string) {
        return `${this.baseURL}${endpoint}`;
    }

    private mergedHeaders() {
        return { ...this.defaultHeaders, ...this.authHeaders };
    }

    async init() {
        logger.info("🔧 Initializing API request context...");
        this.reqContext = await request.newContext({
            baseURL: this.baseURL,
            extraHTTPHeaders: this.defaultHeaders,
        });
        logger.info("✅ API context initialized successfully.");
    }

    async createBooking() {
        logger.info("📤 Sending CREATE booking request...");
        const endpoint = "/booking";
        const response = await this.reqContext.post(endpoint, {
            headers: this.mergedHeaders(),
            data: BookingApiJson.CreateBooking,
        });

        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        const json = await response.json();
        this.bookingId = json.bookingid;

        logger.info(`🌐 Endpoint: ${this.buildUrl(endpoint)}`);
        logger.info(`✅ Booking successfully CREATED with ID: ${this.bookingId}`);
        logger.debug(`📄 Created Booking Details: ${JSON.stringify(json.booking, null, 2)}`);
        return json;
    }

    async updateBooking() {
        const endpoint = `/booking/${this.bookingId}`;
        logger.info(`✏️ Sending UPDATE request for Booking ID: ${this.bookingId}...`);
        const response = await this.reqContext.put(endpoint, {
            headers: this.mergedHeaders(),
            data: BookingApiJson.UpdateBooking,
        });

        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        const json = await response.json();

        logger.info(`🌐 Endpoint: ${this.buildUrl(endpoint)}`);
        logger.info(`✅ Booking ID ${this.bookingId} successfully UPDATED.`);
        logger.debug(`📄 Updated Booking Details: ${JSON.stringify(json, null, 2)}`);
        return json;
    }

    async getBookingById(expectSuccess = true) {
        const endpoint = `/booking/${this.bookingId}`;
        logger.info(`🔎 Retrieving details for Booking ID: ${this.bookingId}...`);
        logger.debug(`🌐 Endpoint: ${this.buildUrl(endpoint)}`);
        const response = await this.reqContext.get(endpoint, {
            headers: this.mergedHeaders(),
        });

        if (expectSuccess) {
            expect(response.ok()).toBeTruthy();
            expect(response.status()).toBe(200);
            const json = await response.json();
            logger.debug(`📄 Booking details: ${JSON.stringify(json, null, 2)}`);
            return json;
        } else {
            // Expecting booking not to exist (after delete)
            expect(response.status()).toBe(404);
            const body = await response.text();
            logger.info(`❌ Booking not found (expected). GET Status: ${response.status()} | Message: "${body}"`);
            return body;
        }
    }

    async deleteBooking() {
        const endpoint = `/booking/${this.bookingId}`;
        logger.info(`🗑️ Sending DELETE request for Booking ID: ${this.bookingId}...`);
        logger.debug(`🌐 Endpoint: ${this.buildUrl(endpoint)}`);
        const response = await this.reqContext.delete(endpoint, {
            headers: this.mergedHeaders(),
        });

        expect(response.status()).toBe(201);
        logger.info(`✅ Booking ID ${this.bookingId} successfully DELETED.`);

        // Confirm deletion
        await this.getBookingById(false);
    }
}
