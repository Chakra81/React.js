import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
const Form = () => {
  const [data, setData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmpassword: ""
  });

  const [users, setUsers] = useState([]);
  const [passwordStrength, setPasswordStrength] = useState("");

  // Load data from localStorage
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedData);
  }, []);

  // Handle Input Change
  const changeHandler = (e) => {
    const { name, value } = e.target;

    setData({ ...data, [name]: value });

    // Password Strength Logic
    if (name === "password") {
      if (value.length <= 6) {
        setPasswordStrength("Weak Password");
      }
      else if (value.length <= 8) {
        setPasswordStrength("Medium Password");
      }
      else {
        setPasswordStrength("Strong Password");
      }
    }
  };

  // Handle Submit
  const submitHandler = (e) => {
    e.preventDefault();

    // Password match check
    if (data.password !== data.confirmpassword) {
      alert("Passwords do not match!");
      return;
    }

    // Duplicate email check
    const emailExists = users.some(
      (user) => user.email === data.email
    );

    if (emailExists) {
      alert("Email already exists!");
      return;
    }


    alert("Registration Successful");

      // ✅ Generate Unique ID using uuid
  const newUser = {
    id: uuidv4(),
    ...data
  };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    // Reset form
    setData({
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmpassword: ""
    });

    setPasswordStrength("");
  };


  return (
    <center>
      <h2>Registration Form</h2>

      <form onSubmit={submitHandler}>

        <input
          type="text"
          placeholder="Enter Firstname"
          name="firstname"
          value={data.firstname}
          onChange={changeHandler}
          required
        /><br /><br />

        <input
          type="text"
          placeholder="Enter Lastname"
          name="lastname"
          value={data.lastname}
          onChange={changeHandler}
          required
        /><br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          value={data.email}
          onChange={changeHandler}
          required
        /><br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          value={data.password}
          onChange={changeHandler}
          required
        />

        {/* Password Strength Display */}
        <p style={{
          color:
            passwordStrength === "Weak Password"
              ? "red"
              : passwordStrength === "Medium Password"
                ? "orange"
                : "green",
          fontWeight: "bold"
        }}>
          {passwordStrength}
        </p>

        <br />

        <input
          type="password"
          placeholder="Confirm Password"
          name="confirmpassword"
          value={data.confirmpassword}
          onChange={changeHandler}
          required
        /><br /><br />

        <button type="submit">Submit</button>

      </form>

      <br />

      <h2>User Data</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td>{user.id}</td>
              <td>{user.firstname} {user.lastname}</td>
              <td>{user.email}</td>
              <td>{user.password}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </center>
  );
};

export default Form;


