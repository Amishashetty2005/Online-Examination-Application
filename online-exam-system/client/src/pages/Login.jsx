import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/students/login",
      {
        userId,
        password,
      }
    );

    localStorage.setItem("userId", res.data.userId);
    localStorage.setItem("batch", res.data.batch);
    
    if (res.data.isFirstLogin) {
      navigate("/change-password");
    } else {
      navigate("/dashboard");
    }
  } catch (error) {
    alert(error.response?.data?.message || "Login failed");
  }
};
    
  return (
    <div className="page-container">
      <div className="card">
        <h2>Student Login</h2>

        <input
          type="text"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;