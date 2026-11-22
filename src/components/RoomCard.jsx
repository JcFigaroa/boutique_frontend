// components/RoomCard.jsx

function RoomCard({ room, checkIn, checkOut }) {
  const nights =
    checkIn && checkOut
      ? Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
      : 0;
  const pricePerNight = room.pricePerNight ?? room.price;
  const totalPrice = room.totalPrice;

  return (
    <div className="mb-6 rounded-3xl border border-[#533416]/15 bg-[#fcf7f0] p-6 shadow-lg">
      <h3 className="text-2xl font-bold text-[#533416]">{room.roomName}</h3>

      <div className="mt-3 mb-4">
        <span className="inline-block rounded-full bg-[#607938]/15 px-3 py-1 text-sm font-medium text-[#607938]">
          Capacity: {room.capacity}
        </span>
      </div>

      {totalPrice ? (
        <div>
          <p className="text-2xl font-bold text-[#533416]">Total: €{totalPrice}</p>
          <p className="text-sm text-[#607938]">
            {nights > 0 && `${nights} night${nights > 1 ? "s" : ""} × `}€{pricePerNight} per night + cleaning fee
          </p>
        </div>
      ) : (
        <p className="text-2xl font-bold text-[#533416]">
          €{pricePerNight}
          <span className="text-sm font-normal text-[#607938]"> per night</span>
        </p>
      )}

      <button className="mt-4 rounded-full bg-[#607938] px-6 py-3 font-medium text-white transition hover:bg-[#607938]/90">
        Book Now
      </button>
    </div>
  );
}

export default RoomCard;
