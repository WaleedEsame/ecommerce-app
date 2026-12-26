import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="col">
      <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
        <img src={product.image || product.images?.[0]} className="card-img-top" style={{ height: "220px", objectFit: "contain", padding: "12px" }} alt={product.title} />
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
            <h5 className="card-title fw-semibold mb-0 text-truncate">{product.title}</h5>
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
  );
}

export default ProductCard;