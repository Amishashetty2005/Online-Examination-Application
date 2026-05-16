import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const handlePasswordChange = async () => {
    try {
      const userId = localStorage.getItem("studentId");

      await axios.post("http://localhost:5000/api/students/change-password", {
        userId,
        oldPassword,
        newPassword,
      });

      alert("Password updated successfully");
      navigate("/student-login");
    } catch (error) {
      alert(error.response?.data?.message || "Password update failed");
    }
  };
  

  return (
    <div className="page-container">
      <div className="card">
        <h2>Change Password</h2>

        <input
          type="password"
          placeholder="Enter Old Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button onClick={handlePasswordChange}>
          Update Password
        </button>
      </div>
    </div>
  );
}

export default ChangePassword;