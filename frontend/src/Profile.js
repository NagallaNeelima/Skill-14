import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      navigate("/");
    } else {
      axios
        .get(`http://localhost:8081/user/${storedUser.id}`)
        .then((res) => setUser(res.data));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div>
      <div className="navbar">
        <Link to="/home">Home</Link>
        <Link to="/profile">Profile</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="container">
        <h2>Profile</h2>

        {user && (
          <>
            <p>Username: {user.username}</p>
            <p>ID: {user.id}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;