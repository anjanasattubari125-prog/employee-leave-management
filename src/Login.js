import { useState } from "react";

function Login({setPage}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const employees =
      JSON.parse(localStorage.getItem("employees")) || [];

    const employee = employees.find(
      (emp) =>
        emp.email === email &&
        emp.password === password
    );

    if (!employee) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem(
      "session",
      JSON.stringify(employee)
    );

    alert("Login Successful");
setPage("dashboard");
    console.log(employee);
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
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

  return (
    <div style={cardStyle}>
      <h1>Employee Login</h1>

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
        onClick={handleLogin}
      >
        Login
      </button>
      <p>
  Don't have an account?
  <button onClick={() => setPage("signup")}>
    Register
  </button>
</p>
    </div>
  );
}

export default Login;