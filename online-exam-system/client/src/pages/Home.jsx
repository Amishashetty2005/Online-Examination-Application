import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Home = () => {
  const navigate = useNavigate();
  

  return (
    <div className="home-container">
      <h1 className="home-title">Online Examination Portal</h1>

      <div className="card-wrapper">
        <div
          className="portal-card"
          onClick={() => navigate("/student-login")}
        >
          <h2>Student Login</h2>
        </div>

        <div
          className="portal-card"
          onClick={() => navigate("/admin-login")}
        >
          <h2>Admin Login</h2>
        </div>
      </div>
    </div>
  );
};

export default Home;