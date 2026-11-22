const API_URL = "http://localhost:5267/api";

export async function getAllRooms() {
    const response = await fetch(
        `${API_URL}/room`
    );

    return response.json();
}