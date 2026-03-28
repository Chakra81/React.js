import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser.email === loginData.email &&
      storedUser.password === loginData.password
    ) {
      if (storedUser.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <center>
      <div>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br /><br />
          <button type="submit">Login</button>
        </form>
      </div>
    </center>
  );

}
export default Login;