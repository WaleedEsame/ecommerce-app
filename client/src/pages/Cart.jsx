import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  if (!cart.length) {
    return (
      <div className="container py-5 text-center" style={{ maxWidth: "460px" }}>
        <div className="border rounded-4 p-5 bg-white">
          <i className="bi bi-handbag fs-2 text-dark"></i>
          <h4 className="fw-semibold mt-3 mb-1">Your bag is empty</h4>
          <p className="text-secondary small mb-4">Explore VERD essentials and add your favorites.</p>
          <Link to="/products" className="btn btn-dark rounded-pill px-4 py-2">Shop Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-baseline border-bottom pb-3 mb-4">
        <h3 className="fw-semibold mb-0 letter-spacing">Shopping Bag</h3>
        <span className="text-secondary small">{cart.length} {cart.length === 1 ? "item" : "items"}</span>
      </div>
      <div className="row g-4 align-items-start">
        <div className="col-12 col-lg-8">
          <div className="border rounded-4 bg-white overflow-hidden">
            {cart.map((item, i) => (
              <div key={i} className={`d-flex align-items-center justify-content-between gap-3 p-3 p-md-4 ${i !== cart.length - 1 ? "border-bottom" : ""}`}>
                <div className="d-flex align-items-center gap-3 min-w-0">
                  <Link to={`/products/${item.id}`} className="bg-light rounded-3 p-2 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: "78px", height: "78px" }}>
                    <img src={item.image || item.images?.[0]} alt={item.title} className="img-fluid" style={{ maxHeight: "100%", objectFit: "contain" }} />
                  </Link>
                  <div className="min-w-0">
                    <Link to={`/products/${item.id}`} className="text-dark text-decoration-none fw-semibold d-block text-truncate">{item.title}</Link>
                    <span className="text-secondary small d-block mt-1">${Number(item.price).toFixed(2)}</span>
                  </div>
                </div>
                <button type="button" className="btn btn-link text-secondary text-decoration-none p-1 flex-shrink-0" onClick={() => removeFromCart(i)} aria-label="Remove item">
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <div className="border rounded-4 p-4 bg-light bg-opacity-50 sticky-top" style={{ top: "96px" }}>
            <h5 className="fw-semibold mb-4">Order Summary</h5>
            <div className="d-flex justify-content-between small text-secondary mb-2"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
            <div className="d-flex justify-content-between small text-secondary mb-3"><span>Delivery</span><span className="text-dark fw-medium">Complimentary</span></div>
            <div className="border-top pt-3 d-flex justify-content-between align-items-center mb-4">
              <span className="fw-semibold">Total</span>
              <span className="fw-bold fs-5">${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-dark rounded-pill w-100 py-2 fw-medium">Checkout</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;