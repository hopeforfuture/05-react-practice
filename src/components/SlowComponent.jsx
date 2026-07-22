import React, { useEffect, useState } from "react";
const url = "https://jsonplaceholder.typicode.com/posts";

const SlowComponent = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Operation failed.");
      }
      const posts = await response.json();
      setPosts(posts);
    } catch (error) {
      console.log(error);
    } finally {
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <>
      {posts.map((post, key) => {
        return (
          <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <hr />
          </div>
        );
      })}
    </>
  );
};

export default SlowComponent;
