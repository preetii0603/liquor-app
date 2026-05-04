import React, { useContext, useState } from "react";
import { CartContext } from "../../../components/CartContext/CartContext";
import jsPDF from "jspdf";

const Checkout = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const generateInvoice = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(20);
    doc.text("INVOICE", 80, 20);

    // Customer Info
    doc.setFontSize(12);
    doc.text(`Name: ${form.name}`, 20, 40);
    doc.text(`Email: ${form.email}`, 20, 48);
    doc.text(`Address: ${form.address}`, 20, 56);
    doc.text(`Payment: ${paymentMethod}`, 20, 64);

    // Table Header
    let y = 80;
    doc.text("Product", 20, y);
    doc.text("Qty", 100, y);
    doc.text("Price", 120, y);
    doc.text("Total", 160, y);

    y += 10;

    // Line
    doc.line(20, y - 5, 190, y - 5);

    // Items
    cart.forEach((item) => {
      doc.text(item.name, 20, y);
      doc.text(String(item.qty), 100, y);
      doc.text(`$${item.price}`, 120, y);
      doc.text(`$${item.price * item.qty}`, 160, y);
      y += 10;
    });

    // Total line
    doc.line(20, y, 190, y);
    y += 10;

    doc.setFontSize(14);
    doc.text(`Grand Total: $${total}`, 140, y);

    doc.save("invoice.pdf");
  };

  const { cart, clearcart } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    generateInvoice(); // ✅ download invoice
    clearCart();       // ✅ clear cart

    console.log("Order placed", form, paymentMethod);

    alert("Order placed successfully!");
  };

  return (
    <div className="container py-10">
      <div className="row">

        {/* LEFT - FORM */}
        <div className="col-md-7">
          <h3 className="mb-4 font-bold text-2xl">Billing Details</h3>

          <form onSubmit={handleSubmit} className="space-y-3">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="form-control"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="address"
              placeholder="Address"
              className="form-control"
              onChange={handleChange}
              required
            />

            <div className="flex gap-2">
              <input
                type="text"
                name="city"
                placeholder="City"
                className="form-control"
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="zip"
                placeholder="ZIP Code"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* paymentMethod */}
            <div className="mt-3">
              <h5>Select Payment Method</h5>

              <div>
                <input
                  type="radio"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <label className="ms-2">Cash on Delivery</label>
              </div>

              <div>
                <input
                  type="radio"
                  value="UPI"
                  checked={paymentMethod === "UPI"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <label className="ms-2">UPI</label>
                {paymentMethod === "UPI" && (
                  <div className="mt-3">
                    <input
                      type="text"
                      placeholder="Enter UPI ID (example@upi)"
                      className="form-control"
                    />
                  </div>
                )}
              </div>

              <div>
                <input
                  type="radio"
                  value="CARD"
                  checked={paymentMethod === "CARD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <label className="ms-2">Card</label>

                {paymentMethod === "CARD" && (
                  <div className="mt-3 space-y-2">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="form-control"
                    />
                    <input
                      type="text"
                      placeholder="Card Holder Name"
                      className="form-control"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Expiry (MM/YY)"
                        className="form-control"
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="form-control"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button className="btn btn-dark w-full mt-3">
              Place Order
            </button>

          </form>
        </div>

        {/* RIGHT - SUMMARY */}
        <div className="col-md-5">
          <div className="bg-gray-100 p-4 rounded shadow">
            <h4 className="mb-3 font-bold">Order Summary</h4>

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between mb-2"
              >
                <span>
                  {item.name} x {item.qty}
                </span>
                <span>${item.price * item.qty}</span>
              </div>
            ))}

            <hr />

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;