// api/bookingApi.js

export async function getAvailableRooms(checkIn, checkOut) {

    const response = await fetch(
        `http://localhost:5267/api/booking/available-rooms?checkIn=${checkIn}&checkOut=${checkOut}`
    );

    return response.json();
}