import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ListView() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then(res => setPosts(res.data.slice(0, 10)));
  }, []);

  return (
    <div className="page">
      <h2>Posts</h2>
      <div className="list">
        {posts.map(post => (
          <div
            key={post.id}
            className="list-card"
            onClick={() => navigate(`/detail/${post.id}`)}
          >
            <h4>{post.title}</h4>
            <p>{post.body.substring(0, 60)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}
