import React from "react";

const Child = ({ sayHello }) => {
  return (
    <div>
      <button onClick={() => sayHello("Manojit")}>Click Me!</button>
    </div>
  );
};

export default Child;
