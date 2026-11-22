// pages/RoomsPage.jsx

import { useEffect, useState } from "react";

import RoomList from "../components/RoomList";
import AvailabilitySearch from "../components/AvailabilitySearch";
import Navbar from "../components/Homepage/Navbar";
import { getAllRooms, searchAvailableRooms } from "../api/roomApi";

function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [dates, setDates] = useState({ checkIn: "", checkOut: "" });

  useEffect(() => {
    loadAllRooms();
  }, []);

  async function loadAllRooms() {
    const data = await getAllRooms();
    setRooms(data);
  }

  async function searchRooms(checkIn, checkOut) {
    const data = await searchAvailableRooms(checkIn, checkOut);
    setRooms(data);
    setDates({ checkIn, checkOut });
  }

  return (
    <>
      <Navbar />

      <div className="w-full px-4 py-12 sm:px-6 lg:px-8">
        <AvailabilitySearch onSearch={searchRooms} />
        <RoomList rooms={rooms} checkIn={dates.checkIn} checkOut={dates.checkOut} />
      </div>
    </>
  );
}

export default RoomsPage;
