import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Relay Dashboard</h2>

        <button
          className="btn btn-outline-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="card shadow-sm p-4">
        <h4>Welcome, {user?.username}!</h4>
        <p className="text-muted mb-1">
          Email: {user?.email}
        </p>
        <p className="mb-0">
          Your Relay account is ready.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;