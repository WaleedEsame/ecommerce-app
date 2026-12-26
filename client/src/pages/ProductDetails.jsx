import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import api from "../services/api";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <div className="container py-5">Product not found.</div>;

  const imageSrc = product.image || product.images?.[0] || "";

  const { addToCart } = useCart();

  return (
    <div className="container py-5">
      <Link to="/products" className="btn btn-outline-dark btn-sm rounded-pill px-3 mb-4">
        <i className="bi bi-arrow-left me-1"></i> Back to Products
      </Link>

      <div className="row g-5 align-items-center">
        <div className="col-12 col-md-6">
          <div className="bg-white border rounded-4 p-4 text-center shadow-sm">
            <img
              src={imageSrc}
              alt={product.title}
              className="img-fluid"
              style={{ maxHeight: "380px", objectFit: "contain" }}
            />
          </div>
        </div>

        <div className="col-12 col-md-6">
          <span className="badge text-bg-light border rounded-pill px-3 py-2 mb-3">
            {product.category?.name || product.category || "VERD"}
          </span>
          <h2 className="fw-semibold mb-3">{product.title}</h2>
          <h4 className="fw-bold text-dark mb-3">${product.price}</h4>
          <p className="text-secondary mb-4">{product.description}</p>

          <button type="button" onClick={() => addToCart(product)} className="btn btn-dark rounded-pill px-4 py-2">
            <i className="bi bi-cart-plus me-2"></i>Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;