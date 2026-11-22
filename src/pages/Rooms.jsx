import { useEffect, useState } from "react";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRooms() {
      try {
        const res = await fetch("http://localhost:5267/api/room");
        const data = await res.json();
        setRooms(data);
      } catch (err) {
        console.error("Error loading rooms:", err);
      } finally {
        setLoading(false);
      }
    }

    loadRooms();
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Loading rooms...</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ marginBottom: "20px" }}>Available Rooms & Studios</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {rooms.map((room) => (
          <div
            key={room.id}
            style={{
              background: "#fff",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {room.imageUrl && (
              <img
                src={room.imageUrl}
                alt="Room"
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                }}
              />
            )}

            <div style={{ padding: "16px" }}>
              <h2 style={{ margin: "0 0 10px" }}>{room.roomName}</h2>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    background: "#eef",
                    padding: "6px 12px",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                >
                  Capacity: {room.capacity}
                </span>

                <span
                  style={{
                    background: "#efe",
                    padding: "6px 12px",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                >
                  €{room.price}
                </span>
              </div>

              <button
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#007bff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

