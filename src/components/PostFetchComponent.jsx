import React, { useState, useEffect } from "react";

const url = "https://jsonplaceholder.typicode.com/posts";

const PostFetchComponent = () => {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [userPosts, setUserPosts] = useState([]);
  const [userId, setUserId] = useState(0);
  const [index, setIndex] = useState(0);

  const fetchPosts = async () => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Error in fetching posts");
      }

      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    const allUsers = [...new Set(posts.map((post) => post.userId))];

    setUsers(allUsers);

    if (allUsers.length > 0) {
      setUserId(allUsers[0]);
    }
  }, [posts]);

  useEffect(() => {
    const filteredPosts = posts.filter((post) => post.userId === userId);

    setIndex(0);
    setUserPosts(filteredPosts);
  }, [userId, posts]);

  const showNext = () => {
    setIndex((currentIndex) => currentIndex + 1);
  };

  const showPrev = () => {
    setIndex((currentIndex) => currentIndex - 1);
  };

  const postToShow = userPosts.length > 0 ? userPosts[index] : null;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>📚 User Posts</h2>

        {/* User Selection */}
        <div style={styles.selectContainer}>
          <label style={styles.label}>Select User</label>

          <select
            name="user"
            value={userId}
            onChange={(e) => setUserId(Number(e.target.value))}
            style={styles.select}
          >
            <option value="">--- Select Any User ---</option>

            {users.map((user) => (
              <option key={user} value={user}>
                User {user}
              </option>
            ))}
          </select>
        </div>

        {/* Post Display */}
        <div style={styles.postCard}>
          {postToShow ? (
            <>
              <h3 style={styles.title}>{postToShow.title}</h3>

              <p style={styles.body}>{postToShow.body}</p>
            </>
          ) : (
            <p style={styles.noData}>No posts available</p>
          )}
        </div>

        {/* Navigation */}
        <div style={styles.navigation}>
          <button
            onClick={showPrev}
            disabled={index === 0 || userPosts.length === 0}
            style={{
              ...styles.button,
              ...(index === 0 || userPosts.length === 0
                ? styles.disabledButton
                : {}),
            }}
          >
            ← Prev
          </button>

          <span style={styles.recordMessage}>
            {userPosts.length > 0
              ? `Showing ${index + 1} of ${userPosts.length} records`
              : "No records"}
          </span>

          <button
            onClick={showNext}
            disabled={userPosts.length === 0 || index === userPosts.length - 1}
            style={{
              ...styles.button,
              ...(userPosts.length === 0 || index === userPosts.length - 1
                ? styles.disabledButton
                : {}),
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f4f6f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "50px",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "600px",
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#333",
  },

  selectContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "25px",
  },

  label: {
    fontWeight: "bold",
    color: "#555",
  },

  select: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px",
    cursor: "pointer",
    backgroundColor: "#fff",
  },

  postCard: {
    minHeight: "180px",
    padding: "25px",
    borderRadius: "10px",
    backgroundColor: "#f8f9fa",
    border: "1px solid #e1e4e8",
    marginBottom: "25px",
  },

  title: {
    color: "#2c3e50",
    marginBottom: "15px",
    textTransform: "capitalize",
  },

  body: {
    color: "#555",
    lineHeight: "1.6",
    fontSize: "16px",
  },

  noData: {
    textAlign: "center",
    color: "#888",
    paddingTop: "50px",
  },

  navigation: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
  },

  button: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: "14px",
    cursor: "pointer",
  },

  disabledButton: {
    backgroundColor: "#ccc",
    cursor: "not-allowed",
  },

  recordMessage: {
    fontWeight: "bold",
    color: "#555",
    fontSize: "14px",
    textAlign: "center",
  },
};

export default PostFetchComponent;
