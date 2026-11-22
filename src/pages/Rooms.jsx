import { useEffect, useState } from "react";

const colors = {
  sand: "#FFF4E6",
  card: "#FFFDF8",
  coral: "#FF6B4A",
  coralDark: "#E85A3A",
  mango: "#FFB347",
  palm: "#2A9D8F",
  text: "#4A2C2A",
};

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

  if (loading)
    return <p style={{ padding: "20px", color: colors.coral }}>Loading rooms...</p>;

  return (
    <div style={{ background: colors.sand, minHeight: "100vh", padding: "40px", color: colors.text }}>
      <h1
        style={{
          marginBottom: "30px",
          padding: "24px",
          borderRadius: "16px",
          color: "#fff",
          textAlign: "center",
          background: `linear-gradient(135deg, ${colors.mango}, ${colors.coral})`,
          boxShadow: "0 6px 16px rgba(255,107,74,0.3)",
        }}
      >
        🌴 Available Rooms &amp; Studios
      </h1>

      {rooms.length === 0 && (
        <p style={{ textAlign: "center", color: colors.palm }}>No rooms available.</p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "24px",
        }}
      >
        {rooms.map((room) => (
          <div
            key={room.id}
            style={{
              background: colors.card,
              borderRadius: "16px",
              boxShadow: "0 6px 16px rgba(74,44,42,0.12)",
              overflow: "hidden",
              borderTop: `5px solid ${colors.mango}`,
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {/* KEEP YOUR IMAGE HERE */}

            <div style={{ padding: "16px" }}>
              <h2 style={{ margin: "0 0 12px", color: colors.coralDark }}>{room.roomName}</h2>

              <div style={{ display: "flex", gap: "10px", marginBottom: "14px" }}>
                <span style={{ background: "#E0F4F1", color: colors.palm, padding: "6px 12px", borderRadius: "20px", fontSize: "14px", fontWeight: 600 }}>
                  👥 {room.capacity}
                </span>
                <span style={{ background: "#FFE8CC", color: "#B8621B", padding: "6px 12px", borderRadius: "20px", fontSize: "14px", fontWeight: 600 }}>
                  €{room.price} / night
                </span>
              </div>

              <button
                style={{
                  width: "100%",
                  padding: "12px",
                  background: colors.coral,
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = colors.coralDark)}
                onMouseLeave={(e) => (e.currentTarget.style.background = colors.coral)}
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