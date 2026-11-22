// pages/RoomDetailsPage.jsx

import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";

import Navbar from "../components/Homepage/Navbar";
import Footer from "../components/Footer"; 
import { getRoomById } from "../api/roomApi";
import { createBooking } from "../api/bookingApi";

const CLEANING_FEE = 55; // same fee the backend adds to totalPrice

function RoomDetailsPage() {
  // 1. Read the room id from the URL: /rooms/5  ->  id = "5"
  const { id } = useParams();

  // 2. Read the dates from the URL: ?checkIn=2026-12-01&checkOut=2026-12-04
  const [searchParams] = useSearchParams();
  const checkIn = searchParams.get("checkIn") ?? "";
  const checkOut = searchParams.get("checkOut") ?? "";

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(false);
  const [notice, setNotice] = useState(null); // { type: "success" | "error", text }

  // 3. Load the room from the backend whenever the id changes
  useEffect(() => {
    async function loadRoom() {
      setLoading(true);
      setError("");
      try {
        const data = await getRoomById(id);
        setRoom(data); // null means 404
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadRoom();
  }, [id]);

  async function bookRoom() {
    setBooking(true);
    setNotice(null);
    try {
      const message = await createBooking({ roomId: room.id, checkIn, checkOut });
      setNotice({ type: "success", text: message });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setBooking(false);
    }
  }

  // Keep the dates when going back to the list
  const backUrl = checkIn && checkOut ? `/rooms?checkIn=${checkIn}&checkOut=${checkOut}` : "/rooms";

  // 4. Show something for each state: loading, error, not found, found
  let content;

  if (loading) {
    content = <p className="text-[#533416]">Loading room...</p>;
  } else if (error) {
    content = <p className="font-medium text-red-700">{error}</p>;
  } else if (!room) {
    content = (
      <div>
        <h1 className="text-3xl font-bold text-[#533416]">Room not found</h1>
        <p className="mt-2 text-[#533416]">This room does not exist or was removed.</p>
      </div>
    );
  } else {
    const nights =
      checkIn && checkOut
        ? Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
        : 0;
    const total = nights > 0 ? nights * room.price + CLEANING_FEE : null;

    content = (
      <div className="grid gap-8 lg:grid-cols-2">
        {room.image && (
          <img
            src={room.image}
            alt={room.roomName}
            className="h-80 w-full rounded-3xl object-cover shadow-lg lg:h-full"
          />
        )}

        <div className="rounded-3xl border border-[#533416]/15 bg-[#EEDFC7] p-8 shadow-lg">
          <h1 className="font-brand text-4xl font-bold text-[#533416]">{room.roomName}</h1>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#607938]/15 px-3 py-1 text-sm font-medium text-[#607938]">
              Capacity: {room.capacity} {room.capacity > 1 ? "guests" : "guest"}
            </span>
          </div>

          {/* Shown only if your backend sends a description */}
          {room.description && (
            <p className="mt-6 leading-relaxed text-[#533416]">{room.description}</p>
          )}

          <p className="mt-6 text-3xl font-bold text-[#533416]">
            €{room.price}
            <span className="text-base font-normal text-[#607938]"> per night</span>
          </p>

          {total !== null ? (
            <div className="mt-6 rounded-2xl bg-[#607938]/10 p-4">
              <p className="text-sm text-[#607938]">
                {checkIn} → {checkOut} ({nights} night{nights > 1 ? "s" : ""})
              </p>
              <p className="mt-1 text-sm text-[#607938]">
                {nights} × €{room.price} + €{CLEANING_FEE} cleaning fee
              </p>
              <p className="mt-2 text-2xl font-bold text-[#533416]">Total: €{total}</p>
            </div>
          ) : (
            <p className="mt-6 text-sm text-[#607938]">
              Search your dates on the rooms page to see the total and book.
            </p>
          )}

          <button
            onClick={bookRoom}
            disabled={total === null || booking}
            className="mt-6 rounded-full bg-[#607938] px-8 py-3 font-medium text-white transition hover:bg-[#607938]/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {booking ? "Booking..." : "Book Now"}
          </button>

          {notice && (
            <div
              className={`mt-4 rounded-2xl px-6 py-4 font-medium ${
                notice.type === "success"
                  ? "border border-[#607938]/30 bg-[#607938]/10 text-[#607938]"
                  : "border border-red-700/30 bg-red-700/10 text-red-700"
              }`}
            >
              {notice.text}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EEDFC7]">
      <Navbar />

      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <Link to={backUrl} className="mb-6 inline-block font-medium text-[#607938] hover:underline">
          ← Back to rooms
        </Link>
        {content}
      </div>

      <Footer />
    </div>
  );
}

export default RoomDetailsPage;
