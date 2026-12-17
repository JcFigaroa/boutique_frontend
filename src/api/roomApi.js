// api/roomApi.js

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5267/api";

export async function getAllRooms() {
  const response = await fetch(`${API_URL}/rooms`);
  return response.json();
}

// GET /api/rooms?checkIn=YYYY-MM-DD&checkOut=YYYY-MM-DD returns only available rooms.
export async function searchAvailableRooms(checkIn, checkOut) {
  const params = new URLSearchParams({ checkIn, checkOut });
  const response = await fetch(`${API_URL}/rooms?${params}`);

  if (!response.ok) {
    throw new Error(`Search failed: ${response.status}`);
  }

  return response.json();
}

// NEW: GET /api/rooms/5 returns one room, or 404 if it does not exist.
export async function getRoomById(id) {
  const response = await fetch(`${API_URL}/rooms/${id}`);

  if (response.status === 404) {
    return null; // the page shows "Room not found"
  }

  if (!response.ok) {
    throw new Error(`Could not load room: ${response.status}`);
  }

  return response.json();
}