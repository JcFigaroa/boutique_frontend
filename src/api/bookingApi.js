const API_URL = "http://localhost:5267/api";

export async function getAvailableRooms(
    checkIn,
    checkOut
) {
    const response = await fetch(
        `${API_URL}/booking/available-rooms?checkIn=${checkIn}&checkOut=${checkOut}`
    );

    return response.json();
}