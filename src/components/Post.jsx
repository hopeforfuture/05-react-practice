import React, { useState, useEffect } from "react";

const url = "https://jsonplaceholder.typicode.com/posts";

const Post = () => {
  const [posts, setPosts] = useState([]);
  const [userId, setUserId] = useState(0);
  const [userPosts, setUserPosts] = useState([]);
  const [index, setIndex] = useState(0);
  const [users, setUsers] = useState([]);

  // Fetch posts from API
  const getPosts = async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Error fetching posts");
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  // Extract unique user IDs once posts are loaded
  useEffect(() => {
    if (posts.length > 0) {
      const allUsers = [...new Set(posts.map((p) => p.userId))];
      setUsers(allUsers);
      setUserId(allUsers[0]);
    }
  }, [posts]);

  // Update userPosts and reset index when userId changes
  useEffect(() => {
    const filteredPosts = posts.filter((post) => post.userId === userId);
    setUserPosts(filteredPosts);
    setIndex(0);
  }, [posts, userId]);

  // Navigation
  const prevItem = () => {
    setIndex((i) => (i - 1 + userPosts.length) % userPosts.length);
  };

  const nextItem = () => {
    setIndex((i) => (i + 1) % userPosts.length);
  };

  // Current post
  const currentPost = userPosts[index];

  // User dropdown
  const showAllUsers = () => (
    <select value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
      <option value="">---Select User---</option>
      {users.map((user) => (
        <option key={user} value={user}>
          {user}
        </option>
      ))}
    </select>
  );

  const styles = {
    main: { padding: "20px" },
    title: { color: "#5C6AC4" },
    button: { marginRight: "5px" },
  };

  return (
    <div style={styles.main}>
      {userId > 0 && showAllUsers()}

      <div>
        {currentPost ? (
          <h3 style={styles.title}>{currentPost.title}</h3>
        ) : (
          <h3>Loading...</h3>
        )}

        <button disabled={index === 0} onClick={prevItem} style={styles.button}>
          Prev
        </button>
        <button disabled={index === userPosts.length - 1} onClick={nextItem}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Post;
