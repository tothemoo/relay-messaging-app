const Sidebar = ({ rooms, loading, error }) => {

    return (
        <div>

            <h5 className="mb-3">My Rooms</h5>

            {loading && (
                <p>Loading rooms...</p>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {!loading && !error && rooms.length === 0 && (
                <p>No chat rooms found.</p>
            )}

            <div className="list-group">

                {rooms.map((room) => (
                    <button
                        key={room.id}
                        className="list-group-item list-group-item-action"
                    >
                        # {room.name}
                    </button>
                ))}

            </div>

        </div>
    );
};

export default Sidebar;