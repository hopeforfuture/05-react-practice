import React, { useState, useEffect } from "react";

const Timer = () => {
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [running]);

  return (
    <div>
      <h2>Timer : {count}</h2>
      <button onClick={() => setRunning(true)} style={{ marginRight: "15px" }}>
        Start
      </button>

      <button onClick={() => setRunning(false)} style={{ marginRight: "15px" }}>
        Pause
      </button>

      <button
        onClick={() => {
          setRunning(false);
          setCount(0);
        }}
        style={{ marginRight: "15px" }}
      >
        Stop
      </button>
    </div>
  );
};

export default Timer;
