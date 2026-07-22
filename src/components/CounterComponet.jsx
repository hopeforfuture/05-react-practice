import React, { useCallback, useState } from "react";
import ButtonComponent from "./ButtonComponent";

const CounterComponet = () => {
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState("Message");

  const handleClick = useCallback(() => {
    console.log("Button clicked!");
  }, [msg]);
  return (
    <div>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <hr />
      <input type="text" value={msg} onChange={(e) => setMsg(e.target.value)} />
      <ButtonComponent btnClick={handleClick} msg={msg} />
    </div>
  );
};

export default CounterComponet;
