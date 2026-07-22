import React, { useState } from "react";
import { useCallback } from "react";
import ChildTwo from "./ChildTwo";

const ParentTwo = () => {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);

  const handleIncrement = useCallback(() => {
    setCount((c) => c + 1);
  }, [count]);

  return (
    <div>
      <button onClick={() => setOtherState((v) => v + 1)}>
        Increase Other State
      </button>
      <h3>Other State: {otherState}</h3>
      <ChildTwo onIncrement={handleIncrement} />
      <h3>Count: {count}</h3>
    </div>
  );
};

export default ParentTwo;
