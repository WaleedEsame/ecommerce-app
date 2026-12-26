import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const [form, setForm] = useState({ fullName: user?.name || "", address: "", phone: "" });
  const [done, setDone] = useState(false);

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setDone(true);
  };

  if (done) {
    return (
      <div className="container py-5 text-center">
        <div className="border rounded-4 p-5 bg-white shadow-sm mx-auto" style={{ maxWidth: "460px" }}>
          <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "3.5rem" }}></i>
          <h4 className="fw-semibold mt-3 mb-2">Order Confirmed!</h4>
          <p className="text-secondary small mb-4">Thank you for shopping with VERD. Your order is on its way.</p>
          <Link to="/products" className="btn btn-dark rounded-pill px-4">Continue Shopping</Link>
        </div>
      </div>
    );
  }
  
  if (!cart.length) return <div className="container py-5 text-center"><h4>Your cart is empty</h4><Link to="/products" className="btn btn-dark rounded-pill mt-2">Browse Products</Link></div>;

  return (
    <div className="container py-5">
      <h3 className="fw-semibold mb-4">Checkout</h3>
      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <form onSubmit={handleSubmit} className="border rounded-4 p-4 bg-white shadow-sm">
            <div className="mb-3"><label className="form-label small fw-medium">Full Name</label><input type="text" className="form-control rounded-pill px-3" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required /></div>
            <div className="mb-3"><label className="form-label small fw-medium">Address</label><input type="text" className="form-control rounded-pill px-3" placeholder="Street, City" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required /></div>
            <div className="mb-4"><label className="form-label small fw-medium">Phone</label><input type="tel" className="form-control rounded-pill px-3" placeholder="01xxxxxxxxx" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required /></div>
            <button type="submit" className="btn btn-dark rounded-pill w-100 py-2 fw-medium">Place Order (${total.toFixed(2)})</button>
          </form>
        </div>
        <div className="col-12 col-lg-5">
          <div className="border rounded-4 p-4 bg-white shadow-sm">
            <h5 className="fw-semibold mb-3">Order Summary</h5>
            {cart.map((item, i) => <div key={i} className="d-flex justify-content-between small mb-2"><span className="text-truncate me-3">{item.title}</span><span className="fw-medium">${Number(item.price).toFixed(2)}</span></div>)}
            <hr />
            <div className="d-flex justify-content-between fw-bold"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;