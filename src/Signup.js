import { useState } from "react";

function Signup({setPage}) {
  const [name, setName] = useState("");
  const [empId, setEmpId] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !empId || !department || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const employees =
      JSON.parse(localStorage.getItem("employees")) || [];

    const existingEmployee = employees.find(
      (emp) => emp.email === email
    );

    if (existingEmployee) {
      alert("Email already registered");
      return;
    }

    const newEmployee = {
      name,
      empId,
      department,
      email,
      password,
    };

    employees.push(newEmployee);

    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );

    alert("Registration Successful");
    setPage("login");
  };

  const cardStyle = {
    width: "350px",
    margin: "50px auto",
    padding: "30px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px gray",
    textAlign: "center",
  };

  const inputStyle = {
    width: "90%",
    padding: "10px",
    margin: "8px 0",
  };

  const buttonStyle = {
    width: "95%",
    padding: "10px",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

  return (
    <div style={cardStyle}>
      <h1>Employee Registration</h1>

      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
      />

      <input
        type="text"
        placeholder="Employee ID"
        value={empId}
        onChange={(e) => setEmpId(e.target.value)}
        style={inputStyle}
      />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        style={inputStyle}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />

      <button
        style={buttonStyle}
        onClick={handleRegister}
      >
        Register
      </button>
      <p>
  Already have an account?
  <button onClick={() => setPage("login")}>
    Login
  </button>
</p>
    </div>
  );
}

export default Signup;