import React from "react";
import { memo } from "react";

const ButtonComponent = ({ msg, btnClick }) => {
  console.log("In Button Component.");
  return (
    <div>
      <h3>Message In Child component: {msg}</h3>
      <button onClick={btnClick}>Click</button>
    </div>
  );
};

export default memo(ButtonComponent);
