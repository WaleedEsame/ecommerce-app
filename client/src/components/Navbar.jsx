import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    const { cart } = useCart();
    const { user, logout } = useAuth();
    const currentUser = user || JSON.parse(localStorage.getItem("verd_user") || "null");

    const handleSearch = (e) => {
        e.preventDefault();
        if (!search.trim()) return;
        navigate(`/products?search=${encodeURIComponent(search.trim())}`);
        setSearch("");
    };

    const handleLogout = () => {
        logout();
        localStorage.removeItem("token");
        localStorage.removeItem("verd_user");
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top py-3">
            <div className="container">
                <Link className="navbar-brand fw-semibold fs-4 d-flex align-items-center gap-2 text-dark" to="/">
                    <span className="border border-dark text-dark rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: "35px", height: "35px" }}>
                        <i className="bi bi-handbag fs-6"></i>
                    </span>
                    VERD
                </Link>
                <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
                        <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link" to="/products">Products</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link" to="/cart">Cart</NavLink></li>
                    </ul>
                    <form className="d-flex me-lg-3 my-2 my-lg-0" role="search" onSubmit={handleSearch}>
                        <div className="input-group input-group-sm">
                            <input type="search" className="form-control rounded-start-pill border-end-0 ps-3" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
                            <button className="btn btn-outline-dark rounded-end-pill border-start-0" type="submit" aria-label="Search">
                                <i className="bi bi-search"></i>
                            </button>
                        </div>
                    </form>
                    <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
                        <Link to="/cart" className="btn btn-light rounded-circle position-relative d-flex align-items-center justify-content-center border" style={{ width: "40px", height: "40px" }} aria-label="Cart">
                            <i className="bi bi-cart3 text-dark"></i>
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark" style={{ fontSize: "0.65rem" }}>{cart.length}</span>
                        </Link>
                        {currentUser ? (
                            <>
                                <span className="small fw-medium text-dark px-2">{currentUser.name}</span>
                                <button type="button" onClick={handleLogout} className="btn btn-outline-dark rounded-pill px-4 py-1 fw-medium">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-outline-dark rounded-pill px-4 py-1 fw-medium">Login</Link>
                                <Link to="/register" className="btn btn-dark rounded-pill px-4 py-1 fw-medium">sign up</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;