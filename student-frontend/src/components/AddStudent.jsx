import { useState } from "react";

function AddStudent() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    grade: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://127.0.0.1:8000/api/students/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then((data) => {
        alert("Student added successfully!");
        setFormData({ name: "", age: "", grade: "", email: "" });
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "center",
      marginTop: "30px"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "500px",
        backgroundColor: "white",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        padding: "30px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Add New Student</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Grade</label>
          <input
            type="text"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <button type="submit" style={btnStyle}>Add Student</button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  margin: "10px 0 20px 0",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "16px"
};

const btnStyle = {
  backgroundColor: "#1976d2",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer"
};

export default AddStudent;
