// components/RoomList.jsx

import RoomCard from "./RoomCard";

function RoomList({ rooms, checkIn, checkOut, onBook, bookingRoomId }) {
  if (!rooms || rooms.length === 0) {
    return (
      <div className="rounded-2xl border border-[#607938]/30 bg-[#607938]/10 px-6 py-4 text-center font-medium text-[#607938]">
        No rooms available for the selected dates.
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          checkIn={checkIn}
          checkOut={checkOut}
          onBook={onBook}
          booking={bookingRoomId === room.id}
        />
      ))}
    </div>
  );
}

export default RoomList;