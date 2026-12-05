import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0
  );

  return (
    <div>
      <nav className="navbar">
        <div>Paradise Nursery</div>
        <div className="nav-links">
          <button className="nav-btn" onClick={() => onNavigate("home")}>
            Home
          </button>
          <button className="nav-btn" onClick={() => onNavigate("plants")}>
            Plants
          </button>
          <button className="nav-btn" onClick={() => onNavigate("cart")}>
            Cart ({totalItems})
          </button>
        </div>
      </nav>

      <main className="cart-page">
        <h2>Shopping Cart</h2>
        <h3>Total Cart Amount: ${totalAmount}</h3>

        {cartItems.length === 0 ? (
          <p>Your cart is currently empty.</p>
        ) : (
          cartItems.map((item) => (
            <div key={item.name} className="cart-row">
              <img src={item.image} alt={item.name} className="cart-thumb" />
              <div>
                <h4>{item.name}</h4>
                <p>Unit Price: ${item.cost}</p>
                <p>Total: ${item.cost * item.quantity}</p>
              </div>
              <div className="qty-controls">
                <button
                  onClick={() =>
                    dispatch(updateQuantity({ name: item.name, amount: -1 }))
                  }
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    dispatch(updateQuantity({ name: item.name, amount: 1 }))
                  }
                >
                  +
                </button>
              </div>
              <button
                className="delete-btn"
                onClick={() => dispatch(removeItem(item.name))}
              >
                Delete
              </button>
            </div>
          ))
        )}

        <div className="cart-summary">
          <button
            className="continue-btn"
            onClick={() => onNavigate("plants")}
          >
            Continue Shopping
          </button>
          <button
            className="checkout-btn"
            onClick={() => setCheckoutMessage("Checkout Coming Soon!")}
          >
            Checkout
          </button>
        </div>

        {checkoutMessage && <p>{checkoutMessage}</p>}
      </main>
    </div>
  );
}

export default CartItem;