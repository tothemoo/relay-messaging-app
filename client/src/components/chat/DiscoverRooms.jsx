import { useState, useEffect } from "react";
import api from "../../services/api";

const DiscoverRooms = ({ onRoomJoined, rooms }) => {

    const [availableRooms, setAvailableRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [joiningId, setJoiningId] = useState(null);

    const fetchAvailableRooms = async () => {
        try {
            setError("");

            const response = await api.get("/rooms/available");

            setAvailableRooms(response.data.rooms);

        } catch (error) {
            setError("Unable to fetch available rooms");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAvailableRooms();
    }, [rooms]);

    const handleJoin = async (roomId) => {
    try {
        setError("");
        setJoiningId(roomId);

        const response = await api.post(`/rooms/${roomId}/join`);

        console.log("Join response:", response.data);

        console.log("Callback:", onRoomJoined);

        await onRoomJoined();

        console.log("Rooms refreshed successfully");

    } catch (error) {
        console.error("Join room error:", error);

        setError(
            error.response?.data?.message ||
            "Unable to join room"
        );
    } finally {
        setJoiningId(null);
    }
};

    const unjoinedRooms = availableRooms.filter(
        (room) => !room.isJoined
    );

    return (
        <div className="mt-4">

            <h5>Discover Rooms</h5>

            {loading && <p>Loading rooms...</p>}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {!loading && !error && unjoinedRooms.length === 0 && (
                <p>No new rooms available.</p>
            )}

            {unjoinedRooms.map((room) => (
                <div
                    key={room.id}
                    className="border rounded p-2 mb-2"
                >
                    <h6>{room.name}</h6>

                    <p className="small text-muted">
                        {room.description}
                    </p>

                    <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => handleJoin(room.id)}
                        disabled={joiningId !== null}
                    >
                        {joiningId === room.id
                            ? "Joining..."
                            : "Join"}
                    </button>
                </div>
            ))}

        </div>
    );
};

export default DiscoverRooms;