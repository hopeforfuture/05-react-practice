import React, { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [msg, setMsg] = useState("");
  const [visibleClick, setVisibleClick] = useState(true);
  const [visibleHide, setVisibleHide] = useState(false);

  const sayHello = (name) => {
    let msg = `Hello, ${name}`;
    setMsg(msg);
    setVisibleHide(true);
    setVisibleClick(false);
  };

  const emptyMessage = () => {
    setMsg("");
    setVisibleHide(false);
    setVisibleClick(true);
  };

  return (
    <div>
      <h2>{msg}</h2>
      {visibleClick && <Child sayHello={sayHello} />}
      {visibleHide && <button onClick={emptyMessage}>Hide Msg</button>}
    </div>
  );
};

export default Parent;
