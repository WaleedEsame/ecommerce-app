import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    login({ name: email.split("@")[0], email: email.trim() });
    navigate("/");
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5">
          <div className="card border shadow-sm rounded-4 p-4 p-md-5 bg-white">
            <div className="text-center mb-4">
              <h3 className="fw-semibold mb-1">VERD</h3>
              <p className="text-secondary small mb-0">Sign in to your account</p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-medium">Email</label>
                <input type="email" className="form-control rounded-pill px-3" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-4">
                <label className="form-label small fw-medium">Password</label>
                <input type="password" className="form-control rounded-pill px-3" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-dark rounded-pill w-100 py-2 fw-medium">Login</button>
            </form>
            <p className="text-center text-secondary small mt-4 mb-0">Don't have an account? <Link to="/register" className="text-dark fw-medium text-decoration-none">Sign up</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;