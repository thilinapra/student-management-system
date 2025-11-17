import React, { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);

  // Fetch students from backend
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/students/")
      .then((response) => response.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  // Delete student
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    fetch(`http://127.0.0.1:8000/api/students/${id}/`, {
      method: "DELETE",
    })
      .then(() => setStudents(students.filter((s) => s.id !== id)))
      .catch((err) => console.error("Error deleting student:", err));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px",
        backgroundColor: "#f0f2f5",
      }}
    >
      <h1 style={{ marginBottom: "30px" }}>Student List</h1>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <div style={{ overflowX: "auto", width: "100%" }}>
          <table
            style={{
              width: "100%",
              maxWidth: "900px",
              borderCollapse: "collapse",
              backgroundColor: "#fff",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#007BFF", color: "white" }}>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}>Name</th>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}>Age</th>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}>Grade</th>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}>Email</th>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr
                  key={student.id}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                    transition: "background 0.3s",
                  }}
                >
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{student.name}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{student.age}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{student.grade}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>{student.email}</td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    <button
                      style={{
                        marginRight: "10px",
                        padding: "5px 10px",
                        backgroundColor: "#28a745",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                      onClick={() => alert(`Edit student: ${student.name}`)}
                    >
                      Edit
                    </button>
                    <button
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#dc3545",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Students;
