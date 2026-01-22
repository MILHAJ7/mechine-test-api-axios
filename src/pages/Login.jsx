import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="center">
      <div className="card">
        <h2>Welcome Back</h2>
        <input placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button onClick={() => navigate("/list")}>Login</button>
      </div>
    </div>
  );
}
