import { useEffect, useState } from "react";

import RoomList from "../components/RoomList";
import AvailabilitySearch from "../components/AvailabilitySearch";

import { getAllRooms }
    from "../api/roomApi";

import { getAvailableRooms }
    from "../api/bookingApi";

function RoomsPage() {

    const [rooms, setRooms] =
        useState([]);

    useEffect(() => {
        loadAllRooms();
    }, []);

    async function loadAllRooms() {

        const data =
            await getAllRooms();

        setRooms(data);
    }

    async function searchRooms(
        checkIn,
        checkOut
    ) {

        const data =
            await getAvailableRooms(
                checkIn,
                checkOut
            );

        setRooms(data);
    }

    return (
    <div className="container py-5">

        <h1 className="text-center mb-5">
            Boutique Hotel
        </h1>

        <AvailabilitySearch
            onSearch={searchRooms}
        />

        <RoomList rooms={rooms} />

    </div>
    );
}

export default RoomsPage;