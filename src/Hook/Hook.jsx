import { useState } from "react";

export default function Hook() {
  const [count, setCount] = useState(0);
  
    function handleMinusClick() {
        setCount(count - 1);
    }

    function handlePlusClick() {
        setCount(count + 1);
    }

  return (
    <>
      <button onClick={handleMinusClick}>-</button>
      <span> {count} </span>
      <button onClick={handlePlusClick}>+</button>       
    </>
  );
}
