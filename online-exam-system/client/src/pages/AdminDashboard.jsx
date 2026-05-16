import React from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const uploadStudents = () => {
    navigate("/admin/upload-students");
  };

  const uploadQuestions = () => {
    navigate("/admin/upload-questions");
  };

  const scheduling = () => {
    navigate("/admin/scheduling");
  };

  const addSubject = () => {
    navigate("/admin/add-subject");
  };
    
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>
       <div className="admin-grid">
        <button className="admin-card" onClick={uploadStudents}>
          <h2>Upload Student List</h2>
          <p>Upload Excel and save students into MongoDB</p>
        </button>
          <div className="admin-card" onClick={() => navigate("/admin-results")}>
            <h2>View Results</h2>
            <p>See student scores</p>
          </div>
        <button className="admin-card" onClick={uploadQuestions}>
          <h2>Upload Question Paper</h2>
          <p>Upload question papers subject wise</p>
        </button>

        <button className="admin-card" onClick={scheduling}>
          <h2>Scheduling</h2>
          <p>Schedule exams batch wise</p>
        </button>

        <button className="admin-card" onClick={addSubject}>
          <h2>+ Add Subject</h2>
          <p>Add new subjects and course codes</p>
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;