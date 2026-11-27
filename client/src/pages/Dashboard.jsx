import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Sidebar from "../components/chat/Sidebar";
import CreateRoom from "../components/chat/CreateRoom";
import DiscoverRooms from "../components/chat/DiscoverRooms";
import ChatWindow from "../components/chat/ChatWindow";


const Dashboard = () => {

    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [activeRoom, setActiveRoom]=useState(null);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchRooms = async () => {
        try {
            setError("");

            const response = await api.get("/rooms");

            setRooms(response.data.rooms);

        } catch (error) {
            console.error("Fetch rooms error:", error);
            setError("Unable to fetch chat rooms");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRooms();
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="container-fluid">

            <div className="row border-bottom p-3">
                <div className="col">
                    <h3>Relay</h3>
                </div>

                <div className="col text-end">
                    <span className="me-3">
                        {user?.username}
                    </span>

                    <button
                        className="btn btn-danger"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </div>

            <div className="row">

                <div className="col-md-3 border-end min-vh-100 p-3">
                  <CreateRoom onRoomCreated={fetchRooms}/>

                  <hr/>
                    <Sidebar
                        rooms={rooms}
                        loading={loading}
                        error={error}
                        activeRoom={activeRoom}
                        onRoomSelect={setActiveRoom}
                    />

                    <hr/>
                    <DiscoverRooms
                        onRoomJoined={fetchRooms}
                        rooms={rooms}
                    />
                </div>

              <div className="col-md-9 p-4">
                <ChatWindow activeRoom={activeRoom} />
            </div>

            </div>

        </div>
    );
};

export default Dashboard;