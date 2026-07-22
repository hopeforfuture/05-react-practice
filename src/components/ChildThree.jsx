import React, { memo } from "react";

const ChildThree = ({ count }) => {
  console.log("Child component rendered.");
  return (
    <div>
      <h3>Count in child component: {count}</h3>
    </div>
  );
};

export default memo(ChildThree);
