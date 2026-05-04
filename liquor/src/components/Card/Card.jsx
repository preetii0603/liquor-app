import React, { useContext, useState } from "react";
import { CartContext } from "../CartContext/CartContext";


const card = [
  {
    id: 1,
    name: "Bacardi 151",
    category: "Brandy",
    price: 49,
    oldPrice: 69,
    badge: "Sale",
    badgeColor: "bg-red-600",
    image:
      "https://preview.colorlib.com/theme/liquorstore/images/prod-1.jpg",
  },
  {
    id: 2,
    name: "Jim Beam",
    category: "Tequila",
    price: 69,
    badge: "Best Seller",
    badgeColor: "bg-orange-500",
    image:
      "data:image/webp;base64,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",
  },
  {
    id: 3,
    name: "Citadelle",
    category: "Rum",
    price: 69,
    badge: "New Arrival",
    badgeColor: "bg-green-500",
    image:
      "https://th.bing.com/th/id/OIP.Ywq3Cj8PFXSCskoC2tbtpwHaE8?w=309&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 4,
    name: "Merlot",
    category: "Wine",
    price: 69,
    image:
      "https://th.bing.com/th/id/OIP.b8yfeE4ivE-LPtZuvtxvCwHaEK?w=322&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },

  {
    id: 5,
    name: "Black Label",
    category: "Whiskey",
    price: 69,
    image:
      "https://preview.colorlib.com/theme/liquorstore/images/prod-5.jpg",
  },

  {
    id: 6,
    name: "Macallan",
    category: "Tequila",
    price: 69,
    image:
      "https://preview.colorlib.com/theme/liquorstore/images/prod-6.jpg",
  },

  {
    id: 7,
    name: "Old Monk",
    category: "Vodka",
    price: 69,
    image:
      "https://preview.colorlib.com/theme/liquorstore/images/prod-7.jpg",
  },

  {
    id: 8,
    name: "The Glenlivet",
    category: "Rum",
    price: 69,
    image:
      "https://th.bing.com/th/id/OIP.ZSJXWDW3qMGzHYYLlig6NgHaHZ?w=191&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },

];

const Card = () => {
  const { addToCart } = useContext(CartContext);
  const [quantities, setQuantities] = useState({});
  return (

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
  );
};

export default Card;