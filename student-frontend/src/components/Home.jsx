function Home() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "80vh", // full height minus navbar
      backgroundColor: "#f5f5f5"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "50px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
        maxWidth: "600px"
      }}>
        <h1>Welcome to Student Management System</h1>
        <p style={{ fontSize: "18px", marginTop: "20px" }}>
          You can view, add, edit, and delete students using the navigation above.
        </p>
      </div>
    </div>
  );
}

export default Home;
