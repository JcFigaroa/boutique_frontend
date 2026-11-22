import RoomCard from "./RoomCard";

function RoomList({ rooms }) {

    if (!rooms || rooms.length === 0) {
        return (
            <div className="alert alert-info text-center">
                No rooms available for the selected dates.
            </div>
        );
    }


    return (
        <div className="row">

            {
                rooms.map(room => (

                    <div
                        className="col-lg-4 col-md-6"
                        key={room.id}
                    >
                        <RoomCard room={room} />
                    </div>

                ))
            }

        </div>
    );
}


export default RoomList;