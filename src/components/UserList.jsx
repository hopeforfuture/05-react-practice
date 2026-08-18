import React, { useEffect, useState } from "react";

const URL = "https://jsonplaceholder.typicode.com/users";

const UserList = () => {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const response = await fetch(URL);

      if (!response.ok) {
        throw new Error("Error in fetching data.");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "25px",
          color: "#333",
        }}
      >
        List of Users
      </h2>

      {users.length > 0 ? (
        users.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px 20px",
              marginBottom: "15px",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
              backgroundColor: "#fff",
            }}
          >
            <h3
              style={{
                margin: "0 0 10px",
                color: "#2c3e50",
              }}
            >
              {user.name}
            </h3>

            <p style={{ margin: "6px 0" }}>
              <strong>Email:</strong> {user.email}
            </p>

            <p style={{ margin: "6px 0" }}>
              <strong>Address:</strong> {user.address.street},{" "}
              {user.address.suite}, {user.address.city}
            </p>
          </div>
        ))
      ) : (
        <p
          style={{
            textAlign: "center",
            color: "#777",
          }}
        >
          No data found
        </p>
      )}
    </div>
  );
};

export default UserList;
