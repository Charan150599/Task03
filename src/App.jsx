import { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showStudents, setShowStudents] = useState(true);

  const students = [
    {
      id: 1,
      name: "Bhavana",
      course: "Computer Science",
      year: "2nd Year",
    },
    {
      id: 2,
      name: "Bharath",
      course: "Information Technology",
      year: "3rd Year",
    },
    {
      id: 3,
      name: "Vamsi",
      course: "Electronics",
      year: "2nd Year",
    },
    {
      id: 4,
      name: "Yatish",
      course: "Mechanical Engineering",
      year: "4th Year",
    },
    {
      id: 5,
      name: "Charan Teja",
      course: "Civil Engineering",
      year: "1st Year",
    },
  ];

  return (
    <div className="container">
      <h1>Student Dashboard</h1>

      {/* Login / Logout Button */}
      <button
        className="login-btn"
        onClick={() => setIsLoggedIn(!isLoggedIn)}
      >
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      {/* Welcome Message */}
      {isLoggedIn ? (
        <p className="welcome">Welcome back, Admin 👋</p>
      ) : (
        <p className="message">Please login to continue.</p>
      )}

      {/* Toggle Student List */}
      <button
        className="toggle-btn"
        onClick={() => setShowStudents(!showStudents)}
      >
        {showStudents ? "Hide Students" : "Show Students"}
      </button>

      {/* Conditional Rendering */}
      {showStudents ? (
        <div className="card-container">
          {students.map((student) => (
            <div className="card" key={student.id}>
              <h2>{student.name}</h2>
              <p>
                <strong>Course:</strong> {student.course}
              </p>
              <p>
                <strong>Year:</strong> {student.year}
              </p>

              <button className="profile-btn">
                View Profile
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="hidden-message">
          Student list is hidden.
        </p>
      )}
    </div>
  );
}

export default App;