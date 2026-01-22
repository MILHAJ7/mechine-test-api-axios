import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function DetailView() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => setPost(res.data));
  }, [id]);

  if (!post) return <p className="center">Loading...</p>;

  return (
    <div className="page">
      <div className="card">
        <h2>{post.title}</h2>
        <p>{post.body}</p>
      </div>
    </div>
  );
}
