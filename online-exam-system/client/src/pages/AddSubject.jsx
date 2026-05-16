import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function AddSubject() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [file, setFile] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setMessage("");
    setError("");

    if (!name || !code || !file) {
      setError("Fill all fields + upload file");
      return;
    }

    try {
      // 1️⃣ Add subject
      await axios.post("http://localhost:5000/api/subjects/add", {
        name,
        code,
      });

      // 2️⃣ Upload questions
      const formData = new FormData();
      formData.append("file", file);
      formData.append("subjectCode", code);

      await axios.post(
        "http://localhost:5000/api/upload/questions",
        formData
      );

      setMessage("Subject + Questions added successfully ✅");

      setName("");
      setCode("");
      setFile(null);

    } catch (err) {
      console.error(err);
      setError("Error adding subject ❌");
    }
  };

  return (
    
    <div className="dashboard-container">
      <h1 className="dashboard-title">Add Subject</h1>

      <div className="admin-card" style={{ maxWidth: "500px", margin: "auto" }}>

        <p className="form-label">Subject Name</p>
        <input
          type="text"
          placeholder="Enter subject name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <p className="form-label">Subject Code</p>
        <input
          type="text"
          placeholder="Ex: MATH101"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <p className="form-label">Upload Question Paper</p>
        <input
          type="file"
          accept=".xlsx, .xls"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button className="form-btn" onClick={handleSubmit}>
          Add Subject & Upload Questions
        </button>

        {message && <p className="success-text">{message}</p>}
        {error && <p className="error-text">{error}</p>}

      </div>
    </div>
  );
}

export default AddSubject;