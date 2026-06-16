function Dashboard({setPage}) {
  const employee =
    JSON.parse(localStorage.getItem("session"));

  const cardStyle = {
    width: "400px",
    margin: "50px auto",
    padding: "30px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px gray",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };
const handleLogout = () => {
  localStorage.removeItem("session");
  setPage("login");
};
  return (
    <div style={cardStyle}>
      <h1>Employee Dashboard</h1>

      <h3>Welcome {employee?.name}</h3>

      <p>
        <strong>Employee ID:</strong>{" "}
        {employee?.empId}
      </p>

      <p>
        <strong>Department:</strong>{" "}
        {employee?.department}
      </p>

      <p>
        <strong>Email:</strong>{" "}
        {employee?.email}
      </p>

      <button
        style={buttonStyle}
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;