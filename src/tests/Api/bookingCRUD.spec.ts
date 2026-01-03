import { test } from "@playwright/test";
import BookingApiCURD from "../../api/BookingApiCURD";

test("Full Booking CRUD Flow with logs", async () => {
  const bookingApiCURD = new BookingApiCURD("https://restful-booker.herokuapp.com");
  await bookingApiCURD.init();

  await bookingApiCURD.createBooking();
  await bookingApiCURD.updateBooking();
  await bookingApiCURD.getBookingById();     // Get after update
  await bookingApiCURD.deleteBooking();      // Delete and verify with final GET
});
