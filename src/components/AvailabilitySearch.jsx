// components/AvailabilitySearch.jsx

import { useState } from "react";

function AvailabilitySearch({ onSearch }) {

    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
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

    return (
        <div className="card shadow-sm mb-4">

            <div className="card-body">

                <h4 className="text-primary mb-3">
                    Search Available Rooms
                </h4>

                <div className="row">

                    <div className="col-md-4">
                        <input
                            className="form-control"
                            type="date"
                            value={checkIn}
                            onChange={(e) =>
                                setCheckIn(e.target.value)}
                        />
                    </div>

                    <div className="col-md-4">
                        <input
                            className="form-control"
                            type="date"
                            value={checkOut}
                            onChange={(e) =>
                                setCheckOut(e.target.value)}
                        />
                    </div>

                    <div className="col-md-4">
                        <button
                            className="btn btn-primary w-100"
                            onClick={() =>
                                onSearch(checkIn, checkOut)}
                        >
                            Search
                        </button>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default AvailabilitySearch;