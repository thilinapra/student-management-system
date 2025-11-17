import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      width: "100%",
      backgroundColor: "#1976d2",
      color: "white",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Student Management</h1>
      <div>
        <Link to="/" style={navLinkStyle}>Home</Link>
        <Link to="/students" style={navLinkStyle}>Students</Link>
        <Link to="/add-student" style={navLinkStyle}>Add Student</Link>
      </div>
    </nav>
  );
}

const navLinkStyle = {
  color: "white",
  marginLeft: "20px",
  textDecoration: "none",
  fontWeight: "bold"
};

export default Navbar;
