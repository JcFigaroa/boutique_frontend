function RoomCard({ room }) {
    return (
        <div className="card border-0 shadow-lg mb-4">
            <div className="card-body">

                <h3 className="card-title text-primary fw-bold">
                    {room.roomName}
                </h3>

                <div className="mb-3">
                    <span className="badge bg-info me-2">
                        Capacity: {room.capacity}
                    </span>
                </div>

                {
                    room.totalPrice
                        ? (
                            <h5 className="text-success">
                                Total: €{room.totalPrice}
                            </h5>
                        )
                        : (
                            <h4 className="text-success fw-bold">
                                €{room.price}
                                <small className="text-muted fs-6">
                                    {" "}per night
                                </small>
                            </h4>
                        )
                }

                <button className="btn btn-primary mt-3">
                    Book Now
                </button>

            </div>
        </div>
    );
}

export default RoomCard;
