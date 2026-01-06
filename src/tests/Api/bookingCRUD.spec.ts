import { test } from "@playwright/test";
import BookingApiCURD from "../../api/BookingApiCURD";
import { env } from "../../config/env";

test("Full Booking CRUD Flow with logs", async () => {
  // ✅ Read API base URL from env.ts
  const bookingApiCURD = new BookingApiCURD(env.apiUrl);

  await bookingApiCURD.init();

  await bookingApiCURD.createBooking();
  await bookingApiCURD.updateBooking();
  await bookingApiCURD.getBookingById();   // Get after update
  await bookingApiCURD.deleteBooking();    // Delete and verify with final GET
});
