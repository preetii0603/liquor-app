import React, { useContext } from "react";
import { CartContext } from "../../../components/CartContext/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="container py-10">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-4 p-3 border rounded"
            >
              <div>
                <h5>{item.name}</h5>
                <p>Quantity: {item.qty}</p>
                <p>Total: ${item.price * item.qty}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="btn btn-danger"
              >
                Remove
              </button>
            </div>
          ))}

          <h4 className="mt-4">Total: ${total}</h4>

          <Link
            to="/checkout"
            className="btn btn-danger text-white no-underline hover:no-underlinetext-decoration-none"
            style={{ textDecoration: "none" }}
          >
            Proceed To Checkout
          </Link>
        </>
      )}
    </div>
  );
};

export default Cart;