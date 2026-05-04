import React, { useContext, useState } from "react";
import Card from "../../../components/Card/Card";
import { CartContext } from "../../../components/CartContext/CartContext";
const card = [
  {
    id: 9,
    name: "Royal Brandy",
    category: "Brandy",
    price: 49,
    image: "https://th.bing.com/th/id/OIP.K_6I5f4ESCBetLqW5GJyVwHaEu?w=263&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 10,
    name: "Classic Oak",
    category: "Tequila",
    price: 59,
    image: "https://th.bing.com/th/id/OIP.__Jykafkb8mMZV-z2uIE3gHaE7?w=155&h=108&c=7&qlt=90&bgcl=a5b5dd&r=0&o=6&dpr=1.3&pid=13.1",
  },
  {
    id: 11,
    name: "Vintage Reserve",
    category: "Vodka",
    price: 79,
    image: "data:image/webp;base64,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",
  },
  {
    id: 12,
    name: "Premium Gold",
    category: "Whiskey",
    price: 69,
    image: "https://th.bing.com/th/id/OIP.gMEz3Z711YV3XCqezO-T_wHaE8?w=280&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 13,
    name: "Macallan",
    category: "Tequila",
    price: 69,
    image:
      "https://preview.colorlib.com/theme/liquorstore/images/prod-6.jpg",
  },

  {
    id: 14,
    name: "Old Monk",
    category: "Vodka",
    price: 69,
    image:
      "https://preview.colorlib.com/theme/liquorstore/images/prod-7.jpg",
  },

  {
    id: 15,
    name: "The Glenlivet",
    category: "Rum",
    price: 69,
    image:
      "https://th.bing.com/th/id/OIP.ZSJXWDW3qMGzHYYLlig6NgHaHZ?w=191&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
{
    id: 4,
    name: "Merlot",
    category: "Wine",
    price: 69,
    image:
      "https://th.bing.com/th/id/OIP.b8yfeE4ivE-LPtZuvtxvCwHaEK?w=322&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },

];

const Product = () => {
  const { addToCart } = useContext(CartContext);
  const [quantities, setQuantities] = useState({});
  return (
    <>
      <div className="text-center mt-12 mb-3">
        <p className="text-red-500 italic">Our Delightful offerings</p>
        <h2 className="text-4xl font-bold mt-2">Tastefully Yours</h2>
      </div>

      <div className="container py-10">

        {/* first row */}
        <div className="row">
          {card.map((item) => (
            <div key={item.id} className="col-lg-3 col-md-6 mb-4">
              <div className="bg-white rounded-4 shadow-sm overflow-hidden group">

                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-100 h-72 object-cover transition-transform duration-300 group-hover:scale-110"
                  />

                  {/* Badge */}
                  {item.badge && (
                    <span
                      className={`position-absolute top-0 start-0 m-2 px-3 py-1 text-white text-sm ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 text-center">
                  <p className="text-orange-600 italic mb-1">
                    {item.category}
                  </p>

                  <h5 className="fw-semibold mb-2">{item.name}</h5>

                  {/* Price */}
                  <div>
                    {item.oldPrice && (
                      <span className="text-muted text-decoration-line-through me-2">
                        ${item.oldPrice}.00
                      </span>
                    )}
                    <span className="fw-bold">${item.price}.00</span>
                  </div>

                  {/* QUANTITY BUTTON */}
                  <div className="d-flex justify-content-center align-items-center mt-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() =>
                        setQuantities((prev) => ({
                          ...prev,
                          [item.id]: Math.max((prev[item.id] || 1) - 1, 1),
                        }))
                      }
                    >
                      -
                    </button>

                    <span className="mx-3">
                      {quantities[item.id] || 1}
                    </span>

                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() =>
                        setQuantities((prev) => ({
                          ...prev,
                          [item.id]: (prev[item.id] || 1) + 1,
                        }))
                      }
                    >
                      +
                    </button>
                  </div>

                  {/* Example FontAwesome Icon */}
                  <button
                    onClick={() =>
                      addToCart({
                        ...item,
                        quantity: quantities[item.id] || 1,
                      })
                    }
                    className="mt-3 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                  >
                    Add to Cart <i className="fa fa-shopping-cart text-dark"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Card></Card>

    </>
  );
};
export default Product;