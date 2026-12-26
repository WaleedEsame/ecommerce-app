import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container py-5 text-center" style={{ maxWidth: "460px" }}>
      <div className="border rounded-4 p-5 bg-white">
        <span className="text-secondary small fw-medium">404</span>
        <h3 className="fw-semibold mt-2 mb-2">Page not found</h3>
        <p className="text-secondary small mb-4">The page you are looking for doesn't exist or was moved.</p>
        <div className="d-flex justify-content-center gap-2">
          <Link to="/" className="btn btn-dark rounded-pill px-4">Go Home</Link>
          <Link to="/products" className="btn btn-outline-dark rounded-pill px-4">Products</Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;