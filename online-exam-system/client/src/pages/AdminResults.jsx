import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function AdminResults() {
  const [results, setResults] = useState([]);
  const [selectedExam, setSelectedExam] = useState("");
  const [filteredResults, setFilteredResults] = useState([]);

  // =========================
  // FETCH RESULTS
  // =========================
  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/results"
      );

      console.log("ALL RESULTS:", res.data);

      setResults(res.data);

    } catch (err) {
      console.error(err);
      alert("Error fetching results");
    }
  };

  // =========================
  // UNIQUE EXAMS
  // =========================
  const exams = [
    ...new Set(
      results.map(
        (r) => `${r.subject}-${r.batch}`
      )
    ),
  ];

  // =========================
  // FILTER RESULTS
  // =========================
  useEffect(() => {
    if (!selectedExam) {
      setFilteredResults([]);
      return;
    }

    const filtered = results.filter(
      (r) => `${r.subject}-${r.batch}` === selectedExam
    );

    console.log("FILTERED:", filtered);

    setFilteredResults(filtered);

  }, [selectedExam, results]);
  

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        Student Results
      </h1>

      <div className="form-card">

        <h2>Select Exam</h2>

        <select
          value={selectedExam}
          onChange={(e) =>
            setSelectedExam(e.target.value)
          }
          className="form-input"
        >
          <option value="">Choose Exam</option>

          {exams.map((exam, index) => (
            <option key={index} value={exam}>
              {exam}
            </option>
          ))}
        </select>

      </div>

      {/* RESULTS TABLE */}
      {filteredResults.length > 0 && (
        <div className="table-container">

          <table className="results-table">

            <thead>
              <tr>
                <th>User ID</th>
                <th>Subject</th>
                <th>Batch</th>
                <th>Score</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {filteredResults.map((r, index) => (
                <tr key={index}>
                  <td>{r.userId}</td>
                  <td>{r.subject}</td>
                  <td>{r.batch}</td>
                  <td>{r.score}</td>
                  <td>{r.total}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}
    </div>
  );
}

export default AdminResults;