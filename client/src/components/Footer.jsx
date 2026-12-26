import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light border-top border-secondary border-opacity-25 pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <Link className="navbar-brand fw-semibold fs-4 d-inline-flex align-items-center gap-2 text-white mb-2" to="/">
              <span className="border border-light rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px" }}>
                <i className="bi bi-handbag fs-6 text-white"></i>
              </span>
              VERD
            </Link>
            <p className="text-secondary small mb-3" style={{ maxWidth: "280px" }}>
              Minimalist essentials designed for everyday style and comfort.
            </p>
            <div className="d-flex gap-3">
              <a href="https://www.instagram.com/" className="text-secondary"><i className="bi bi-instagram"></i></a>
              <a href="https://twitter.com/" className="text-secondary"><i className="bi bi-twitter-x"></i></a>
              <a href="https://www.facebook.com/" className="text-secondary"><i className="bi bi-facebook"></i></a>
            </div>
          </div>

          <div className="col-6 col-md-2">
            <h6 className="fw-semibold text-white mb-3">Shop</h6>
            <div className="d-flex flex-column gap-2 small">
              <Link className="text-secondary text-decoration-none" to="/products">All Products</Link>
              <Link className="text-secondary text-decoration-none" to="/products">Electronics</Link>
              <Link className="text-secondary text-decoration-none" to="/products">Fashion</Link>
              <Link className="text-secondary text-decoration-none" to="/products">Accessories</Link>
            </div>
          </div>

          <div className="col-6 col-md-2">
            <h6 className="fw-semibold text-white mb-3">Account</h6>
            <div className="d-flex flex-column gap-2 small">
              <Link className="text-secondary text-decoration-none" to="/cart">Cart</Link>
              <Link className="text-secondary text-decoration-none" to="/login">Login</Link>
              <Link className="text-secondary text-decoration-none" to="/register">Register</Link>
              <Link className="text-secondary text-decoration-none" to="/checkout">Checkout</Link>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <h6 className="fw-semibold text-white mb-3">Stay Updated</h6>
            <p className="text-secondary small mb-2">Get updates on new arrivals and offers.</p>
            <p className="text-secondary small mb-2">Be the first to know about new arrivals and special offers</p>
       
          </div>
        </div>

        <hr className="border-secondary border-opacity-25 my-4" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small text-secondary">
          <p className="mb-0">© 2026 VERD. All rights reserved.</p>
          <div className="d-flex gap-3">
            <Link className="text-secondary text-decoration-none" to="/">Privacy</Link>
            <Link className="text-secondary text-decoration-none" to="/">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;