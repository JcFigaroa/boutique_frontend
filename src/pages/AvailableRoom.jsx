import { useState } from "react";

function AvailableRooms() {
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [rooms, setRooms] = useState([]);

    const searchRooms = async () => {
        try {
            const response = await fetch(
                `http://localhost:5267/api/booking/available-rooms?checkIn=${checkIn}&checkOut=${checkOut}`
            );

            const data = await response.json();
            setRooms(data);
        }
        catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h1>Search Available Rooms</h1>

            <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
            />

            <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
            />

            <button onClick={searchRooms}>
                Search
            </button>

            <hr />

            {rooms.length === 0 && (<div className="alert alert-warning">No rooms available for the selected dates.</div>)}

            {rooms.map(room => (
                <div key={room.id}>
                    <h3>{room.roomName}</h3>

                    <p>Capacity: {room.capacity}</p>

                    <p>Price: €{room.price}</p>

                    <img
                        src={room.imageUrl}
                        alt="Room"
                        width="250"
                    />
                </div>
            ))}
        </div>
    );
}

export default AvailableRooms;