import React, { useState } from "react";

const IncDec = () => {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");

  const handleIncrement = (e) => {
    e.preventDefault(); // prevents page refresh
    setCount(count + +inputValue);
    setInputValue(""); // clear input
  };

  const handleDecrement = (e) => {
    e.preventDefault();
    setCount(count - Number(inputValue));
    setInputValue("");
  };

  return (
    <div>
      <form>
        <h1>Initial: {count}</h1>

        <input
          type="number"
          placeholder="Enter count"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <br /><br />

        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
      </form>
    </div>
  );
};

export default IncDec;