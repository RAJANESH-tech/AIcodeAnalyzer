import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../css/login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();


  const handleLogin = (e) => {

    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }


    alert("Login Successful");

    // Move to dashboard
    navigate("/dashboard");

  };


  return (
    <div className="login-container">

      <div className="login-box">

        <h1>AI Code Analyzer</h1>
        <h2>Welcome Back</h2>


        <form onSubmit={handleLogin}>


          <div className="input-group">

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

          </div>



          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

          </div>



          <button type="submit" className="login-btn">
            Login
          </button>


        </form>


        <p className="register-text">
          Don't have an account? 
          <Link to="/register"> Register</Link>
        </p>


      </div>

    </div>
  );
}


export default Login;