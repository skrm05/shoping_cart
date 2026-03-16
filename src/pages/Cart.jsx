import React, { useContext, useState } from "react";
import { CartContext } from "../context_api/CartContext";
import { CART_API } from "../product_api_service/cartApi";

function Cart() {
  const { cartData, isLoading, setCartData } = useContext(CartContext);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const grandTotal = cartData.reduce((acc, item) => acc + item.totalPrice, 0);
  const taxAmount = grandTotal * 0.1;
  const finalTotal = grandTotal + taxAmount;

  const handleQuantity = async (item, newQty) => {
    if (newQty > 5 || newQty < 1) return;

    if (newQty === 5 && item.quantity < 5) {
      alert("maximum limit exceed");
    }

    try {
      const res = await CART_API.patch(`/cart/${item.id}`, {
        quantity: newQty,
        totalPrice: newQty * item.price,
      });

      setCartData((prev) => prev.map((c) => (c.id === item.id ? res.data : c)));
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await CART_API.delete(`/cart/${id}`);
      setCartData((prev) => prev.filter((c) => c.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const handlePayNow = async () => {
    setIsProcessing(true);
    try {
      for (const item of cartData) {
        await CART_API.delete(`/cart/${item.id}`);
      }
      setCartData([]);
      setShowCheckout(false);
      setShowSuccess(true);
    } catch (error) {
      console.error(error);
      alert("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center mt-5">
        <h3>Loading your cart...</h3>
      </div>
    );
  }

  if (cartData.length === 0 && !showSuccess) {
    return (
      <div className="container mt-5 text-center">
        <h2>Your cart is empty 🛒</h2>
        <p className="text-muted">Add some products to see them here.</p>
      </div>
    );
  }

  return (
    <>
      <div className="container mt-4">
        <h2 className="mb-4">Shopping Cart</h2>
        {!showSuccess && (
          <div className="row">
            <div className="col-md-8">
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartData.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              style={{
                                width: "50px",
                                height: "50px",
                                objectFit: "contain",
                              }}
                              className="me-3 border rounded"
                            />
                            <span className="fw-bold">{item.title}</span>
                          </div>
                        </td>
                        <td>${item.price}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <button
                              className="btn btn-sm btn-outline-dark px-2 me-2"
                              onClick={() =>
                                handleQuantity(item, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                            >
                              -
                            </button>
                            <span className="fw-bold fs-6">
                              {item.quantity}
                            </span>
                            <button
                              className="btn btn-sm btn-outline-dark px-2 ms-2"
                              onClick={() =>
                                handleQuantity(item, item.quantity + 1)
                              }
                              disabled={item.quantity >= 5}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="fw-bold">${item.totalPrice}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(item.id)}
                          >
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm">
                <div className="card-header bg-white">
                  <h5 className="mb-0 fw-bold">Order Summary</h5>
                </div>
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-3">
                    <span>Total Items:</span>
                    <span>{cartData.length}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
                    <span>Shipping:</span>
                    <span className="text-success">Free</span>
                  </div>
                  <div className="d-flex justify-content-between mb-4 fs-5 fw-bold">
                    <span>Grand Total:</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                  <button
                    className="btn btn-success w-100 fw-bold"
                    onClick={() => setShowCheckout(true)}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {showCheckout && (
        <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Checkout Summary</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowCheckout(false)}
                  disabled={isProcessing}
                ></button>
              </div>
              <div className="modal-body">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2 text-danger">
                  <span>Estimated Tax (10%):</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total to Pay:</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowCheckout(false)}
                  disabled={isProcessing}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-success fw-bold px-4"
                  onClick={handlePayNow}
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : "Pay Now"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content text-center py-5">
              <div className="modal-body">
                <i
                  className="fa-solid fa-circle-check text-success"
                  style={{ fontSize: "4rem" }}
                ></i>
                <h3 className="mt-3 fw-bold">Congratulations!</h3>
                <p className="fs-5 mt-2">Your order placed successfully.</p>
                <button
                  className="btn btn-primary mt-3"
                  onClick={() => setShowSuccess(false)}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;
