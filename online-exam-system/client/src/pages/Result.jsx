import React, { useEffect, useState } from "react";
import axios from "axios";

function Result() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/results/${localStorage.getItem("studentId")}`
        );
        setResult(res.data);
      } catch (err) {
        alert("No result found");
      }
    };

    fetchResult();
  }, []);
    
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Your Result</h1>

      {result ? (
        <div className="admin-card" style={{ maxWidth: "400px", margin: "auto" }}>
          <h2>Score</h2>
          <p>
            {result.score} / {result.total}
          </p>
        </div>
      ) : (
        <p style={{ textAlign: "center" }}>No result available</p>
      )}
    </div>
  );
}

export default Result;