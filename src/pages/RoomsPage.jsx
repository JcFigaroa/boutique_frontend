// pages/RoomsPage.jsx

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import RoomList from "../components/RoomList";
import AvailabilitySearch from "../components/AvailabilitySearch";
import Navbar from "../components/Homepage/Navbar";
import { getAllRooms, searchAvailableRooms } from "../api/roomApi";
import { createBooking } from "../api/bookingApi";

function RoomsPage() {
  // NEW: the dates also live in the URL (/rooms?checkIn=...&checkOut=...)
  // so "Back to rooms" from the details page brings your search back.
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCheckIn = searchParams.get("checkIn") ?? "";
  const urlCheckOut = searchParams.get("checkOut") ?? "";

  const [rooms, setRooms] = useState([]);
  const [dates, setDates] = useState({ checkIn: "", checkOut: "" });
  const [bookingRoomId, setBookingRoomId] = useState(null);
  const [notice, setNotice] = useState(null); // { type: "success" | "error", text }

  useEffect(() => {
    if (urlCheckIn && urlCheckOut) {
      searchRooms(urlCheckIn, urlCheckOut);
    } else {
      loadAllRooms();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadAllRooms() {
    const data = await getAllRooms();
    setRooms(data);
  }

  async function searchRooms(checkIn, checkOut) {
    const data = await searchAvailableRooms(checkIn, checkOut);
    setRooms(data);
    setDates({ checkIn, checkOut });
    setSearchParams({ checkIn, checkOut }); // NEW: keep the dates in the URL
    setNotice(null);
  }

  async function bookRoom(room) {
    setBookingRoomId(room.id);
    setNotice(null);

    try {
      const message = await createBooking({
        roomId: room.id,
        checkIn: dates.checkIn,
        checkOut: dates.checkOut,
      });

      // Refresh so the booked room disappears from the available list
      await searchRooms(dates.checkIn, dates.checkOut);
      setNotice({ type: "success", text: `${room.roomName}: ${message}` });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setBookingRoomId(null);
    }
  }

  return (
    <>
      <Navbar />

      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <AvailabilitySearch
          onSearch={searchRooms}
          initialCheckIn={urlCheckIn}
          initialCheckOut={urlCheckOut}
        />

        {notice && (
          <div
            className={`mb-6 rounded-2xl px-6 py-4 font-medium ${
              notice.type === "success"
                ? "border border-[#607938]/30 bg-[#607938]/10 text-[#607938]"
                : "border border-red-700/30 bg-red-700/10 text-red-700"
            }`}
          >
            {notice.text}
          </div>
        )}

        <RoomList
          rooms={rooms}
          checkIn={dates.checkIn}
          checkOut={dates.checkOut}
          onBook={bookRoom}
          bookingRoomId={bookingRoomId}
        />
      </div>
    </>
  );
}

export default RoomsPage;
