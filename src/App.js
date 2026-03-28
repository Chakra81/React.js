// import React, { Component } from "react";
// class App extends Component {
//   state = {
//     name: "this is react"
//   }
//   render() {
//     return (
//       <div>
//         <h1>this is class component {this.state.name}</h1>
//       </div>
//     )
//   }
// }
// export default App


// import React, { useState } from "react";

// function App(){
//   const [data]=useState("of react")
//   return(
//     <>
//       <h1>hello functional component {data}</h1>
//     </>
//   )
// }
// export default App

// import React , {Component} from "react";
//  state={
//   name:"Nameste"
//  };

// class App extends component(){
//   render(){
//  return(
//   <div>
//     <h1>Hello world {this.state.name}</h1>
//   </div>
//  );
// }
// }
// export default App


// import React from "react";
// import Sample from "./Sample";


// function App() {
//   return (
//     <>
//     <Sample/>
//     </>
//   )
// }
// export default App


// import React, { Component } from "react";
// import Home from "./Home";
// import About from "./About";
// import Contact from "./Contact";
// import Footer from "./Footer";

// class App extends Component {
//   state = {
//     homeMsg: "Welcome to Home Page",
//     aboutMsg: "This is About Page",
//     contactMsg: "Contact us at contact@email.com",
//     footerMsg: "© 2026 My Website"
//   };

//   render() {
//     return (
//       <div>
//         <Home msg={this.state.homeMsg} />
//         <About msg={this.state.aboutMsg} />
//         <Contact msg={this.state.contactMsg} />
//         <Footer msg={this.state.footerMsg} />
//       </div>
//     );
//   }
// }

// export default App;


// import React, { useState } from "react";
// const App = () => {
//   const [data,setData] = useState({
//     username:"",
//     email:"",
//     password:"",
//     confirmPassword:""  
//   })
//   const {username,email,password,confirmPassword} = data;
//   const changeHandler =(e) =>{
//      setData({...data,[e.target.id]:e.target.value})
//   }
//   const submitHandler =(e) =>{
//     e.preventDefault();
//     console.log(data)
//   }
//   return (
//     <>
//     <h1>registration form</h1>
//       <form onSubmit={submitHandler}>
//         <input type="text" placeholder="Enter your name" value={username} id="username"  onChange={changeHandler}/><br />
//         <input type="email" placeholder="Enter your email"value={email} id="email" onChange={changeHandler} /><br />
//         <input type="password" placeholder="Enter your password"value={password} id="password" onChange={changeHandler} /><br />
//         <input type="password" placeholder="Confirm your password" value={confirmPassword} id="confirmPassword" onChange={changeHandler} /><br />
//         <button type="submit">Register</button>

//       </form>
//     </>
//   )
// }
// export default App

// import React, { useState } from "react";
// const App = () => {
//     const [data, setData] = useState({
//         username: "",
//         email: "",
//         password: "",
//         confirmPassword: ""
//     })
//     const [submittedData, setSubmittedData] = useState(null);
//     const [errors, setErrors] = useState({});
//         const [strength, setStrength] = useState("");


//     const { username, email, password, confirmPassword } = data;
//     // const changeHandler = (e) => {
//     //     setData({ ...data, [e.target.id]: e.target.value })
//     // }

//      const changeHandler = (e) => {
//         const { id, value } = e.target;

//         setData({ ...data, [id]: value });

//         // 🔥 Password Strength Logic
//         if (id === "password") {
//             if (value.length < 6) {
//                 setStrength("weak");
//             } else if (value.length >= 6 && value.length <= 8) {
//                 setStrength("medium");
//             } else {
//                 setStrength("strong");
//             }
//         }
//     };

//     const submitHandler = (e) => {
//         e.preventDefault();

//         let newErrors = {};

//         const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//         // Password validations separately

//         if (!/[a-z]/.test(password)) {
//             newErrors.passwordLower = alert("Must contain at least one lowercase letter");
//         }

//         if (!/[A-Z]/.test(password)) {
//             newErrors.passwordUpper = alert("Must contain at least one uppercase letter");
//         }

//         if (!/\d/.test(password)) {
//             newErrors.passwordNumber = alert("Must contain at least one number");
//         }

//         if (!/[^A-Za-z0-9]/.test(password)) {
//             newErrors.passwordSpecial = alert("Must contain at least one special character");
//         }

//         if (password.length < 8) {
//             newErrors.passwordLength =alert("Must be at least 8 characters long");
//         }


//         if (password !== confirmPassword) {
//             newErrors.confirmPassword = alert("Passwords do not match");
//         }

//         if (Object.keys(newErrors).length > 0) {
//             setErrors(newErrors);
//             return;
//         }

//         setSubmittedData(data);
//         setErrors({});
//         setData({
//             username: "",
//             email: "",
//             password: "",
//             confirmPassword: ""
//         });


//     }
//     return (
//         <>
//             <h1>registration form</h1>
//             <form onSubmit={submitHandler}>
//                 <input type="text" placeholder="Enter your name" value={username} id="username" onChange={changeHandler} required></input><br></br>
//                 <input type="email" placeholder="Enter your email" value={email} id="email" onChange={changeHandler} required></input><br></br>
//                 <input type="password" placeholder="Enter yout password" value={password} id="password" onChange={changeHandler} required></input><br></br>
//                 {errors.passwordLower && <p style={{ color: "red" }}>{errors.passwordLower}</p>}
//                 {errors.passwordUpper && <p style={{ color: "red" }}>{errors.passwordUpper}</p>}
//                 {errors.passwordNumber && <p style={{ color: "red" }}>{errors.passwordNumber}</p>}
//                 {errors.passwordSpecial && <p style={{ color: "red" }}>{errors.passwordSpecial}</p>}
//                 {errors.passwordLength && <p style={{ color: "red" }}>{errors.passwordLength}</p>}

// {/* 🔥 Strength Indicator */}
// {password && (
//     <div>
//         {strength === "weak" && (
//             <p style={{ color: "red" }}>Weak Password</p>
//         )}
//         {strength === "medium" && (
//             <p style={{ color: "orange" }}>Medium Password</p>
//         )}
//         {strength === "strong" && (
//             <p style={{ color: "green" }}>Strong Password</p>
//         )}
//     </div>
// )}

//                 <input type="password" placeholder="confirm your password " value={confirmPassword} id="confirmPassword" onChange={changeHandler} required  ></input><br></br>{errors.confirmPassword && (
//                     <p style={{ color: "red" }}>
//                         {errors.confirmPassword}
//                     </p>
//                 )}
//                 <button type="submit" >Register</button>
//             </form>
//             {submittedData && (
//                 <div>
//                     <h2>Submitted Details:</h2>
//                     <p><strong>Username:</strong> {submittedData.username}</p>
//                     <p><strong>Email:</strong> {submittedData.email}</p>
//                     <p><strong>Password:</strong> {submittedData.password}</p>
//                     <p><strong>Confirm Password:</strong> {submittedData.confirmPassword}</p>
//                 </div>
//             )}
//         </>
//     )
// }

// export default App




// import React, { useState } from "react";

// function App() {
//   const [data, setData] = useState({
//     firstname: "",
//     lastname: "",
//     password: "",
//     confirmPassword: ""
//   });

//   const [strength, setStrength] = useState("");
//   const [message, setMessage] = useState("");

//   const { firstname, lastname, password, confirmPassword } = data;

//   // Handle Input Change
//   const changeHandler = (e) => {
//     const { name, value } = e.target;

//     setData({
//       ...data,
//       [name]: value
//     });

//     // Password Strength Check
//     if (name === "password") {
//       checkStrength(value);
//     }
//   };

//   // Password Strength Function
//   const checkStrength = (value) => {
//     if (value.length < 6) {
//       setStrength("Weak");
//     } else if (
//       value.length >= 6 &&
//       /[A-Z]/.test(value) &&
//       /[0-9]/.test(value)
//     ) {
//       setStrength("Strong");
//     } else {
//       setStrength("Average");
//     }
//   };

//   // Submit Handler
//   const submitHandler = (e) => {
//     e.preventDefault();

//     if (password !== confirmPassword) {
//       setMessage(" Passwords do not match");
//     } else {
//       setMessage(" Passwords matched successfully");
//     }
//   };

//   return (
//     <>
//       <h1>Register Form</h1>

//       <form onSubmit={submitHandler}>
//         <input
//           type="text"
//           name="firstname"
//           placeholder="Enter firstname"
//           value={firstname}
//           onChange={changeHandler}
//         /><br /><br />

//         <input
//           type="text"
//           name="lastname"
//           placeholder="Enter lastname"
//           value={lastname}
//           onChange={changeHandler}
//         /><br /><br />
//         <input
//           type="password"
//           name="password"
//           placeholder="Enter password"
//           value={password}
//           onChange={changeHandler}
//         /><br /><br />
//         <p>Password Strength: <b>{strength}</b></p>
//         <input
//           type="password"
//           name="confirmPassword"
//           placeholder="Confirm password"
//           value={confirmPassword}
//           onChange={changeHandler}
//         /><br /><br /> 
//         <input type="submit" />
//       </form>

//       <h3>{message}</h3>
//     </>
//   );
// }

// export default App;


// import React, { useEffect, useState } from "react";
// function App(){
//   const [data,setData]= useState({
//       name:"",
//       email:"",
//       password:"",
//       confirmpassword:""
//     });
//   const {name,email,password,confirmpassword}=data;
//   const [users, setUsers] = useState([]);
// const changehandler=(e)=>{
//   setData({...data,[e.target.name]: e.target.value})
// }
// useEffect(()=>{
//  const storedData = JSON.parse(localStorage.getItem("users")) || [];
//    setUsers(storedData);
// },[])
// const updatedUsers = [...users, data];
//     setUsers(updatedUsers);

// const submitEvent=(e)=>{
//   e.preventDefault();
//   if(data.password!== data.confirmpassword){
//     alert("Password do not match");
//   }
//   localStorage.setItem("users", JSON.stringify(updatedUsers));
//   setData({
//     name:"",
//     email:"",
//     password:"",
//     confirmpassword:""
//   })
// }

//     return(
// <center>
//     <h1>Register Form</h1>
//     <form onSubmit={submitEvent}>
//         <input type="text" placeholder="Enter name" name="name" value={name} onChange={changehandler}/><br></br>
//         <input type="email" placeholder="Enter Email" name="email" value={email} onChange={changehandler}/><br></br>
//         <input type="password" placeholder="Enter password" name="password" value={password} onChange={changehandler}/><br></br>
//         <input type="password" placeholder="Enter Confirm password" name="confirmpassword" value={confirmpassword} onChange={changehandler}/><br></br>
//         <input type="submit"/>
//     </form>
// </center>
//     );
// }
// export default App;


// import React from "react";
// import ToDoList from "./ToDoList";
// function App(){
//   return(
//     <div>
//     <ToDoList/>
//     </div>
//   );
// }
// export default App;



// import React, { useEffect, useState } from "react";

// const App = () => {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/todos")
//       .then(response => response.json())   // convert to JSON
//       .then(result => setData(result));    // store in state
//   }, []);

//   return (
//     <>
//       {
//         data.map(item => (
//           <li key={item.id}>{item.title}</li>
//         ))
//       }
//     </>
//   );
// };

// export default App;



// import react from "react";
// export default function App(){
// return(
//   <div>hello</div>
// )
// }


// import React from "react";
// import { BrowserRouter ,Routes,Route} from "react-router-dom";
// import Reg from "./Reg";
// import Login from "./Login";
// import Dashboard from "./Dashboard";


// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//         <Routes>
//           <Route path ="/reg" element={<Reg/>}/>
//             <Route path ="/log" element={<Login/>}/>
//               <Route path ="/dashboard" element={<Dashboard/>}/>
//         </Routes>
//       </BrowserRouter>

//     </div>
//   )
// }
// export default App




// import React, { useState, useEffect } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Register from "./Register";
// import Login from "./Login";
// import AdminDashboard from "./AdminDashboard";
// import UserDashboard from "./UserDashboard";

// function App() {

//   const [products, setProducts] = useState(() => {
//     const savedProducts = localStorage.getItem("products");
//     return savedProducts ? JSON.parse(savedProducts) : [];
//   });

//   // Save to localStorage whenever products change
//   useEffect(() => {
//     localStorage.setItem("products", JSON.stringify(products));
//   }, [products]);

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         <Route
//           path="/admin"
//           element={
//             <AdminDashboard
//               products={products}
//               setProducts={setProducts}
//             />
//           }
//         />

//         <Route
//           path="/user"
//           element={
//             <UserDashboard
//               products={products}
//               setProducts={setProducts}
//             />
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


// import React, { useState, useEffect } from "react";
// import axios from "axios";

// function App() {
//   const [name, setName] = useState("");
//   const [data, setData] = useState([]);

//   // Fetch data
//   useEffect(() => {
//     axios.get("http://127.0.0.1:8000/api/person/")
//       .then(res => setData(res.data));
//   }, []);

//   // Add data
//   const addName = () => {
//     axios.post("http://127.0.0.1:8000/api/person/", { name })
//       .then(res => {
//         setData([...data, res.data]);
//         setName("");
//       });
//   };

//   return (
//     <div>
//       <h2>Add Name</h2>
//       <input
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />
//       <button onClick={addName}>Add</button>

//       <h2>List</h2>
//       <ul>
//         {data.map((item) => (
//           <li key={item.id}>{item.name}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;


import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    password: ""
  });

  const [data, setData] = useState([]);

  // Fetch data
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/person/")
      .then(res => setData(res.data));
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit data
  const handleSubmit = () => {
    axios.post("http://127.0.0.1:8000/api/person/", form)
      .then(res => {
        setData([...data, res.data]);
        setForm({ name: "", age: "", password: "" });
      });
  };

  return (
    <div>
      <h2>Form</h2>

      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <br /><br />

      <input name="age" value={form.age} onChange={handleChange} placeholder="Age" />
      <br /><br />

      <input name="password" value={form.password} onChange={handleChange} placeholder="Password" />
      <br /><br />

      <button onClick={handleSubmit}>Submit</button>

      <h2>Data</h2>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            {item.name} - {item.age} - {item.password}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;