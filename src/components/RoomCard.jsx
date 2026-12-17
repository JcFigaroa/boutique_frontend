// components/RoomCard.jsx

import { Link } from "react-router-dom";

function RoomCard({ room, checkIn, checkOut, onBook, booking }) {
  const nights =
    checkIn && checkOut
      ? Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
      : 0;
  const pricePerNight = room.pricePerNight ?? room.price;
  const totalPrice = room.totalPrice;

  // NEW: the address of the details page. The dates ride along in the URL
  // (?checkIn=...&checkOut=...) so the details page knows what you searched.
  const params = new URLSearchParams();
  if (checkIn) params.set("checkIn", checkIn);
  if (checkOut) params.set("checkOut", checkOut);
  const query = params.toString();
  const detailsUrl = `/rooms/${room.id}${query ? `?${query}` : ""}`;

  return (
    <div data-cy="room-card"className="mb-6 rounded-3xl border border-[#533416]/15 bg-[#fcf7f0] p-6 shadow-lg">
      {/* NEW: clicking the image or the name opens the details page */}
      <Link to={detailsUrl} className="block">
        {room.image && (
          <img
            src={room.image}
            alt={room.roomName}
            className="mb-4 h-48 w-full rounded-2xl object-cover"
          />
        )}
        <h3 className="text-2xl font-bold text-[#533416] hover:underline">{room.roomName}</h3>
      </Link>

      <div className="mt-3 mb-4">
        <span className="inline-block rounded-full bg-[#607938]/15 px-3 py-1 text-sm font-medium text-[#607938]">
          Capacity: {room.capacity}
        </span>
      </div>

      {totalPrice ? (
        <div>
          <p className="text-2xl font-bold text-[#533416]">Total: €{totalPrice}</p>
          <p className="text-sm text-[#607938]">
            {nights > 0 && `${nights} night${nights > 1 ? "s" : ""} × `}€{pricePerNight} per night + €55,00 cleaning fee
          </p>
        </div>
      ) : (
        <p className="text-2xl font-bold text-[#533416]">
          €{pricePerNight}
          <span className="text-sm font-normal text-[#607938]"> per night</span>
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={() => onBook(room)}
          disabled={!checkIn || !checkOut || booking}
          className="rounded-full bg-[#607938] px-6 py-3 font-medium text-white transition hover:bg-[#607938]/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {booking ? "Booking..." : "Book Now"}
        </button>

        {/* NEW */}
        <Link
          to={detailsUrl}
          className="rounded-full border border-[#607938] px-6 py-3 font-medium text-[#607938] transition hover:bg-[#607938]/10"
        >
          View details
        </Link>
      </div>

      {!checkIn && (
        <p className="mt-2 text-sm text-[#607938]">Search your dates first to book.</p>
      )}
    </div>
  );
}

export default RoomCard;
