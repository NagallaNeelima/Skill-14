import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8081/register", user);
      alert("Registered successfully!");
      navigate("/");
    } catch (err) {
      alert("Error registering!");
    }
  };

  return (
    <div className="container">  
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>

        <input
          placeholder="Username"
          onChange={(e) =>
            setUser({ ...user, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        <button type="submit">Register</button>
      </form>
    </div>   
  );
}

export default Register;