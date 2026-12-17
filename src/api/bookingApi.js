// api/bookingApi.js
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5267/api";

// Your BookingController uses [Route("api/[controller]")], which becomes /api/booking
export async function createBooking({ roomId, checkIn, checkOut }) {
  const response = await fetch(`${API_URL}/booking`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roomId, checkIn, checkOut }),
  });

  const message = await response.text();

  if (!response.ok) {
    throw new Error(message || `Booking failed: ${response.status}`);
  }

  return message;
}