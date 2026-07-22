import React, { useState } from "react";
import ChildThree from "./ChildThree";

const ParentThree = () => {
  const [text, setText] = useState("");
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Given Text - {text}</h3>
      <br />
      <input type="text" onChange={(e) => setText(e.target.value)} />
      <hr />
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <br />
      <ChildThree count={count} />
    </div>
  );
};

export default ParentThree;
