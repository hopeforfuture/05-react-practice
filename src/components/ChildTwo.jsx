import React, { memo } from "react";

const ChildTwo = ({ onIncrement }) => {
  console.log("Child component");
  return (
    <div>
      <button onClick={onIncrement}>+1</button>
    </div>
  );
};

export default memo(ChildTwo);
