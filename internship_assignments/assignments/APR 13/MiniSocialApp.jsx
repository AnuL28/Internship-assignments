import React, { useState } from "react";

function MiniSocialApp() {

  const [posts, setPosts] = useState([]);
  const [post, setPost] = useState("");

  const addPost = () => {
    setPosts([...posts, post]);
    setPost("");
  };

  return (
    <div>
      <h1>Mini Social App</h1>

      <input
        value={post}
        onChange={(e) => setPost(e.target.value)}
        placeholder="Write a post"
      />

      <button onClick={addPost}>
        Post
      </button>

      <ul>
        {posts.map((p, index) => (
          <li key={index}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

export default MiniSocialApp;