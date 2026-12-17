// components/AvailabilitySearch.jsx

import { useState } from "react";

function AvailabilitySearch({ onSearch, initialCheckIn = "", initialCheckOut = "" }) {
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      setError("Please select both dates.");
      return;
    }

    if (checkIn >= checkOut) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    setError("");
    onSearch(checkIn, checkOut);
  };

  const inputClass =
    "w-full rounded-xl border border-[#533416]/30 bg-[#fcf7f0] px-4 py-3 text-[#533416] focus:border-[#607938] focus:outline-none focus:ring-2 focus:ring-[#607938]/30";

  return (
      <div className="mb-6 rounded-3xl border border-[#533416]/15 bg-[#fcf7f0] p-6 shadow-lg">
        <h4 className="mb-5 text-2xl font-bold text-[#533416]">
        Search Available Rooms
      </h4>

      <div className="grid gap-4 md:grid-cols-3 md:items-end">
        <label className="block">
          <span className="mb-1 block text-sm font-medium bg-[#fcf7f0] text-[#607938]">Check-in</span>
          <input
            className={inputClass}
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </label>

        <label className="block" >
          <span className="mb-1 block text-sm font-medium text-[#607938] bg-[#fcf7f0]">Check-out</span>
          <input
            className={inputClass}
            type="date"
            value={checkOut} 
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </label>

        <button
          className="w-full rounded-full bg-[#607938] px-6 py-3 font-medium text-white transition hover:bg-[#607938]/90"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {error && <p className="mt-4 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

export default AvailabilitySearch;
