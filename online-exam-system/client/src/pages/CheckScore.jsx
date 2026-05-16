import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function CheckScore() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const userId = localStorage.getItem("userId");

        const res = await axios.get(
          `http://localhost:5000/api/results/${userId}`
        );

        setResults(res.data);

      } catch (err) {
        console.error(err);
      }
    };

    fetchResults();
  }, []);
    
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Your Results</h1>

      {results.length === 0 ? (
        <p style={{ textAlign: "center" }}>No results found</p>
      ) : (
        results.map((r, index) => (
          <div key={index} className="admin-card">
            <h3>Score: {r.score} / {r.total}</h3>
            <p>Date: {new Date(r.date).toLocaleString()}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CheckScore;