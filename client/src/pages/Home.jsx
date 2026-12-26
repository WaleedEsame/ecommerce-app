import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";
import { useCart } from "../context/CartContext";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => setProducts(Array.isArray(res.data) ? res.data.slice(0, 15) : []));
  }, []);

  const { addToCart } = useCart();

  return (
    <>
      <div id="carouselExampleIndicators" className="carousel slide">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={slide3} className="d-block w-100" style={{ height: "420px", objectFit: "cover" }} alt="Store collection" />
          </div>
          <div className="carousel-item">
            <img src={slide2} className="d-block w-100" style={{ height: "420px", objectFit: "cover" }} alt="Modern watch" />
          </div>
          <div className="carousel-item">
            <img src={slide1} className="d-block w-100" style={{ height: "420px", objectFit: "cover" }} alt="Headphones" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* =============== Center Strip (Features) ================== */}
      <div className="container my-4">
        <div className="bg-white border rounded-4 shadow-sm py-3 px-4">
          <div className="row text-center g-3 small">
            <div className="col-6 col-md-3 d-flex align-items-center justify-content-center gap-2"><i className="bi bi-truck fs-5 text-dark"></i><span className="fw-medium">Fast Delivery</span></div>
            <div className="col-6 col-md-3 d-flex align-items-center justify-content-center gap-2"><i className="bi bi-shield-check fs-5 text-dark"></i><span className="fw-medium">Secure Payment</span></div>
            <div className="col-6 col-md-3 d-flex align-items-center justify-content-center gap-2"><i className="bi bi-arrow-counterclockwise fs-5 text-dark"></i><span className="fw-medium">Easy Returns</span></div>
            <div className="col-6 col-md-3 d-flex align-items-center justify-content-center gap-2"><i className="bi bi-headset fs-5 text-dark"></i><span className="fw-medium">24/7 Support</span></div>
          </div>
        </div>
      </div>

      {/* =============== Categories ================== */}
      <div className="container mb-2">
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <Link to="/products" className="btn btn-dark btn-sm rounded-pill px-3">All</Link>
          <Link to="/products" className="btn btn-outline-dark btn-sm rounded-pill px-3">Electronics</Link>
          <Link to="/products" className="btn btn-outline-dark btn-sm rounded-pill px-3">Fashion</Link>
          <Link to="/products" className="btn btn-outline-dark btn-sm rounded-pill px-3">Watches</Link>
          <Link to="/products" className="btn btn-outline-dark btn-sm rounded-pill px-3">Accessories</Link>
        </div>
      </div>

      {/* =============== Cards ================== */}
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-semibold mb-0">Featured Products</h4>
          <Link to="/products" className="btn btn-outline-dark btn-sm rounded-pill px-3">View All</Link>
        </div>

        <div className="row row-cols-1 row-cols-md-3 g-4">
          {products.map((product) => (
            <div className="col" key={product.id}>
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="bg-light d-flex align-items-center justify-content-center p-3" style={{ height: "220px" }}>
                  <img src={product.image} className="w-100 h-100" style={{ objectFit: "contain" }} alt={product.title} />
                </div>
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h5 className="card-title fw-semibold mb-0">{product.title}</h5>
                    <span className="fw-bold text-dark">${product.price}</span>
                  </div>
                  <p className="card-text text-secondary small mb-4">{product.description}</p>
                  <div className="mt-auto d-flex gap-2">
                    <button type="button" onClick={() => addToCart(product)} className="btn btn-dark btn-sm rounded-pill flex-grow-1">
                      <i className="bi bi-cart-plus me-1"></i> Add to Cart
                    </button>
                    <Link to={`/products/${product.id}`} className="btn btn-outline-dark btn-sm rounded-pill px-3" aria-label="Details">
                      <i className="bi bi-arrow-up-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </>
  );
}

export default Home;