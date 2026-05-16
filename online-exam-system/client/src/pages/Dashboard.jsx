import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const [showTest, setShowTest] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  const navigate = useNavigate();

  // =========================
  // 🔹 START TEST
  // =========================
  const startTest = async () => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        alert("User not logged in");
        return;
      }

      // ✅ Check schedule
      const scheduleRes = await axios.get(
        `http://localhost:5000/api/schedule/check/${userId}`
      );

      if (!scheduleRes.data.allowed) {
        alert(scheduleRes.data.message);
        return;
      }

      const subject = scheduleRes.data.subjectCode;

      console.log("SUBJECT:", subject);

      // ✅ Get questions based on subject
      const res = await axios.get(
        `http://localhost:5000/api/questions?subject=${subject}`
      );

      console.log("QUESTIONS:", res.data);

      setQuestions(res.data);
      setShowTest(true);

    } catch (err) {
      console.error(err);
      alert("Error starting test");
    }
  };

  // =========================
  // 🔹 HANDLE ANSWERS
  // =========================
  const handleOptionChange = (qIndex, option) => {
    setAnswers({
      ...answers,
      [qIndex]: option,
    });
  };

  // =========================
  // 🔹 SUBMIT TEST
  // =========================
  const handleSubmit = async () => {
  try {
    let score = 0;

    questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        score++;
      }
    });

    const userId = localStorage.getItem("userId");

    // ✅ Get schedule details
    const scheduleRes = await axios.get(
      `http://localhost:5000/api/schedule/check/${userId}`
    );

    const subjectCode = scheduleRes.data.subjectCode;

    // ✅ Get batch directly from localStorage
    const batch = localStorage.getItem("batch");

    // ✅ Save result
    await axios.post(
      "http://localhost:5000/api/results/add",
      {
        userId,
        score,
        total: questions.length,
        subject: subjectCode,
        batch,
      }
    );


    // ✅ Reset
    setShowTest(false);
    setQuestions([]);
    setAnswers({});

    navigate("/dashboard");

  } catch (err) {
    console.error(err);
    alert("Error submitting test");
  }
};
  // =========================
  // 🔹 LOGOUT
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };
  

  return (
    <div className="dashboard-container">

      {!showTest ? (
        <>
          <h1 className="dashboard-title">Student Dashboard</h1>

          <div className="admin-grid">

            {/* START TEST */}
            <div className="admin-card" onClick={startTest}>
              <h2>Start Test</h2>
              <p>Begin your exam</p>
            </div>

            {/* CHECK SCORE */}
            <div
              className="admin-card"
              onClick={() => navigate("/check-score")}
            >
              <h2>Check Score</h2>
              <p>View your results</p>
            </div>

            {/* LOGOUT */}
            <div className="admin-card" onClick={handleLogout}>
              <h2>Logout</h2>
              <p>Exit your account</p>
            </div>

          </div>
        </>
      ) : (
        // =========================
        // 🟢 TEST UI
        // =========================
        <div>
          <h1 className="dashboard-title">Exam</h1>

          {questions.length === 0 ? (
            <p style={{ textAlign: "center" }}>No questions available</p>
          ) : (
            questions.map((q, index) => (
              <div key={index} className="admin-card">
                <h3>
                  {index + 1}. {q.question}
                </h3>

                <label>
                  <input
                    type="radio"
                    name={`q${index}`}
                    onChange={() => handleOptionChange(index, "A")}
                  />
                  A. {q.optionA}
                </label>

                <br />

                <label>
                  <input
                    type="radio"
                    name={`q${index}`}
                    onChange={() => handleOptionChange(index, "B")}
                  />
                  B. {q.optionB}
                </label>

                <br />

                <label>
                  <input
                    type="radio"
                    name={`q${index}`}
                    onChange={() => handleOptionChange(index, "C")}
                  />
                  C. {q.optionC}
                </label>

                <br />

                <label>
                  <input
                    type="radio"
                    name={`q${index}`}
                    onChange={() => handleOptionChange(index, "D")}
                  />
                  D. {q.optionD}
                </label>
              </div>
            ))
          )}

          <button className="form-btn" onClick={handleSubmit}>
            Submit Test
          </button>
        </div>
      )}
    </div>
  );
}

export default Dashboard;