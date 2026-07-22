import React from "react";
import { useState, useEffect } from "react";
const url = "https://jsonplaceholder.typicode.com/todos";

const TodoComponent = () => {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState(0);
  const [todos, setTodos] = useState([]);
  const [userTodos, setUserTodos] = useState([]);
  const [index, setIndex] = useState(0);

  const getTodos = async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("error occured!");
      }
      const results = await response.json();
      setTodos(results);
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  useEffect(() => {
    let uniqueUsers = [...new Set(todos.map((todo) => todo.userId))];
    setUsers(uniqueUsers);
    setUserId(uniqueUsers[0]);
  }, [todos]);

  useEffect(() => {
    let allUserTodos = todos.filter((todo) => todo.userId === userId);
    setIndex(0);
    setUserTodos(allUserTodos);
    setCount(allUserTodos.length);
  }, [todos, userId]);

  const prev = () => {
    setIndex((index) => {
      return (index - 1 + count) % count;
    });
  };

  const next = () => {
    setIndex((index) => {
      return (index + 1) % count;
    });
  };

  const showAllUsers = () => {
    return (
      <select
        value={userId}
        onChange={(e) => setUserId(Number(e.target.value))}
      >
        <option value="">---Select User---</option>
        {users.map((user) => {
          return (
            <option value={user} key={user}>
              {user}
            </option>
          );
        })}
      </select>
    );
  };

  const showTask = userTodos[index];

  const styles = {
    main: {
      padding: "20px",
    },
    title: {
      color: "#5C6AC4",
    },
    btnStyle: {
      marginRight: "15px",
    },
  };

  return (
    <div style={styles.main}>
      <div>
        {showAllUsers()}
        {showTask ? (
          <>
            <h3>{showTask.title}</h3>
            <p>Status: {showTask.completed ? "completed" : "Inprogress"}</p>
          </>
        ) : (
          <h3>Loading...</h3>
        )}
      </div>

      <button onClick={prev} disabled={index === 0} style={styles.btnStyle}>
        Prev
      </button>
      <button onClick={next} disabled={index === count - 1}>
        Next
      </button>
    </div>
  );
};

export default TodoComponent;
