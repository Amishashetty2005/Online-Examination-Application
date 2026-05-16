import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function Scheduling() {
  const [subjectCode, setSubjectCode] = useState("");
  const [batch, setBatch] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSchedule = async () => {
    setMessage("");
    setError("");

    if (!subjectCode || !batch || !date || !startTime || !endTime) {
      setError("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/schedule/add", {
        subjectCode,
        batch,
        date,
        startTime,
        endTime,
      });

      setMessage("Exam scheduled successfully ✅");

      // clear form
      setSubjectCode("");
      setBatch("");
      setDate("");
      setStartTime("");
      setEndTime("");

    } catch (err) {
      console.error(err);
      setError("Failed to schedule exam ❌");
    }
  };
  

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Schedule Exam</h1>

      <div className="admin-card" style={{ maxWidth: "500px", margin: "auto" }}>

        <p className="form-label">Subject Code</p>
        <input
          type="text"
          placeholder="Ex: MATH101"
          value={subjectCode}
          onChange={(e) => setSubjectCode(e.target.value)}
        />

        <p className="form-label">Batch</p>
        <input
          type="text"
          placeholder="Ex: BCA-A"
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
        />

        <p className="form-label">Date</p>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <p className="form-label">Start & End Time</p>
        <div className="form-row">
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>

        <button className="form-btn" onClick={handleSchedule}>
          Schedule Exam
        </button>

        {message && <p className="success-text">{message}</p>}
        {error && <p className="error-text">{error}</p>}

      </div>
    </div>
  );
}

export default Scheduling;