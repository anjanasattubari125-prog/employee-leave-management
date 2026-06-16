import { useState, useEffect } from "react";
import Signup from "./Signup";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
  const [page, setPage] = useState("signup");

  useEffect(() => {
    // Auto Login Check
    const session = localStorage.getItem("session");

    if (session) {
      setPage("dashboard");
    }

    // CSS using JavaScript
    const style = document.createElement("style");

    style.innerHTML = `
      body{
        margin:0;
        padding:0;
        background:#f2f2f2;
        font-family:Arial, sans-serif;
      }

      input{
        width:90%;
        padding:10px;
        margin:8px 0;
        border:1px solid #ccc;
        border-radius:5px;
        box-sizing:border-box;
      }

      button{
        padding:10px;
        border:none;
        border-radius:5px;
        cursor:pointer;
      }

      h1{
        text-align:center;
      }

      p{
        text-align:center;
      }
    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  if (page === "signup") {
    return <Signup setPage={setPage} />;
  }

  if (page === "login") {
    return <Login setPage={setPage} />;
  }

  return <Dashboard setPage={setPage} />;
}

export default App;