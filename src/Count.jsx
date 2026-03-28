import React, { useEffect, useState } from "react";
const Count = () => {
  const [count,setCount] = useState(0);

  useEffect(()=>{
    console.log(count)
  },[count])
  return(
    
    <>
    {/* <h1>hello</h1> */}
    <h1>you clicked me this {count} times</h1>
    <button onClick={()=>setCount(count+1)}>Click me</button>
    </>
  )
}
export default Count;