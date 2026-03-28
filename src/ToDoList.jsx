import React, { useState } from "react";

function ToDoList() {
  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Handle Input Change
  const changeHandler = (e) => {
    setInput(e.target.value);
  };

  // Add or Update
  const submitHandler = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    if (editIndex !== null) {
      // Update logic
      const updatedItems = [...items];
      updatedItems[editIndex] = input;
      setItems(updatedItems);
      setEditIndex(null);
    } else {
      // Add logic
      setItems([...items, input]);
    }

    setInput("");
  };

  // Delete Item
  const deleteHandler = (index) => {
    const filteredItems = items.filter((_, i) => i !== index);
    setItems(filteredItems);

    // If deleting item in edit mode
    if (index === editIndex) {
      setEditIndex(null);
      setInput("");
    }
  };

  // Edit Item
  const editHandler = (index) => {
    setInput(items[index]);
    setEditIndex(index);
  };

  return (
    <div>
    <center style={style.container}>
      <h1>To Do List</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter your task"
          value={input}
          onChange={changeHandler}
        />
        <button type="submit" style={style.addButton}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      <br />

      {items.map((item, index) => (
        <div key={index}>
          {item}
          <button onClick={() => editHandler(index)}> Edit </button>
          <button onClick={() => deleteHandler(index)}> Delete </button>
        </div>
      ))}

    </center>
    </div>
  );
}

const style={
  container:{
    justifyContent: "center",
    alignItems: "center",
    height: "95vh",
    background: "linear-gradient(to right, #667eea, #764ba2)"
  },
  addpointer:{
   backgroundcolor:"#667eea",
   padding:"10px",
   borderRadius: "5px",
   cursor:"pointer"
  }
}
export default ToDoList;

