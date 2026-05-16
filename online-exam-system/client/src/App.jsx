import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import ChangePass from "./pages/ChangePassword";
import Dashboard from "./pages/Dashboard";
import CheckScore from "./pages/CheckScore";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import UploadStudents from "./pages/UploadStudents";
import UploadQuestions from "./pages/UploadQuestions";
import Result from "./pages/Result";
import AddSubject from "./pages/AddSubject";
import Scheduling from "./pages/Scheduling";
import AdminResults from "./pages/AdminResults";

<div className="top-header">
  <img
    src="/dsu-logo.png"
    alt="DSU Logo"
    className="college-logo"
  />

  <div className="college-details">
    <h1>Dayananda Sagar University</h1>
    <p>Online Examination System</p>
  </div>
</div>

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Home />} />

        {/* Student Routes */}
        <Route path="/student-login" element={<Login />} />
        <Route path="/change-password" element={<ChangePass />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/result" element={<Result />} />
        <Route path="/check-score" element={<CheckScore />} />

        {/* Admin Routes */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/upload-students" element={<UploadStudents />} />
        <Route path="/admin/upload-questions" element={<UploadQuestions />} />
        <Route path="/admin/add-subject" element={<AddSubject />} />
        <Route path="/admin/scheduling" element={<Scheduling />} />
        <Route path="/admin-results" element={<AdminResults />} />
      </Routes>
    </Router>
  );
}

export default App;