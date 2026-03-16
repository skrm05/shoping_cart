import React, { useContext, useState } from "react";
import { CartContext } from "../context_api/CartContext";

function ProductCard({ item }) {
  const { title, price, thumbnail, id } = item || {};
  const { addToCart } = useContext(CartContext);
  const [localLoading, setLocalLoading] = useState(false);

  const handleBtnClick = async () => {
    setLocalLoading(true);
    await addToCart(item, price);
    setLocalLoading(false);
  };

  return (
    <div className="col-4 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="card-header bg-white border-0 text-center">
          <img
            src={thumbnail}
            alt={title}
            className="img-fluid"
            style={{ maxHeight: "150px" }}
          />
        </div>
        <div className="card-body">
          <h6 className="text-center">{title}</h6>
          <p className="text-success fw-bold text-center">${price}</p>
        </div>
        <div className="card-footer bg-white border-0">
          <button
            className="btn btn-primary w-100 fw-bold"
            onClick={handleBtnClick}
            disabled={localLoading}
          >
            {localLoading ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
