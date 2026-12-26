import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;
    setError("");
    setLoading(true);
    try {
      const { data } = await axios.post("http://localhost:8000/api/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });
      if (data.token) localStorage.setItem("token", data.token);
      login(data.user || { name: name.trim(), email: email.trim() });
      navigate("/");
    } catch (err) {
      const resData = err.response?.data;
      setError(resData?.errors?.[0]?.msg || resData?.message || "حدث خطأ أثناء التسجيل");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5">
          <div className="card border shadow-sm rounded-4 p-4 p-md-5 bg-white">
            <div className="text-center mb-4">
              <h3 className="fw-semibold mb-1">VERD</h3>
              <p className="text-secondary small mb-0">Create your account</p>
            </div>
            {error && <div className="alert alert-danger py-2 small">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-medium">Name</label>
                <input type="text" className="form-control rounded-pill px-3" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-medium">Email</label>
                <input type="email" className="form-control rounded-pill px-3" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-4">
                <label className="form-label small fw-medium">Password</label>
                <input type="password" className="form-control rounded-pill px-3" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" disabled={loading} className="btn btn-dark rounded-pill w-100 py-2 fw-medium">{loading ? "Creating..." : "Create Account"}</button>
            </form>
            <p className="text-center text-secondary small mt-4 mb-0">Already have an account? <Link to="/login" className="text-dark fw-medium text-decoration-none">Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;