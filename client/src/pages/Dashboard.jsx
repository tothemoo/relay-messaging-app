import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Sidebar from "../components/chat/Sidebar";

const Dashboard = () => {

    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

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
                    <Sidebar
                        rooms={rooms}
                        loading={loading}
                        error={error}
                    />
                </div>

                <div className="col-md-9 p-4">
                    <h4>Welcome to Relay</h4>
                    <p>Select a chat room to start chatting.</p>
                </div>

            </div>

        </div>
    );
};

export default Dashboard;