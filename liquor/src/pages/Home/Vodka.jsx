import React, { useContext, useState } from "react";
import { CartContext } from "../../components/CartContext/CartContext";

const vodka = [
  {
    id: 1,
    name: "Potato Vodka",
    price: 49,
    image: "https://th.bing.com/th/id/OIP.FEZtkf6rFRMpmVCxBItsXQHaEI?w=313&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 2,
    name: "Molasses Vodka",
    price: 59,
    image: "https://tse2.mm.bing.net/th/id/OIP.RRwoFb67S7SjuC01l-Zy9AHaHa?pid=ImgDet&w=184&h=184&c=7&dpr=1.3&o=7&rm=3",
  },
  {
    id: 3,
    name: "Grain Vodka",
    price: 79,
    image: "https://clockworklemon.com/wp-content/uploads/2022/02/Untitled-design-18-1.jpg",
  },
  {
    id: 4,
    name: "Zyr Vodka",
    price: 69,
    image: "https://th.bing.com/th/id/OIP.2XPh5o4_ftgEB4ekIC_7VAAAAA?w=130&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 5,
    name: "Aristocrat Vodka",
    price: 55,
    image: "https://th.bing.com/th/id/OIP.8vxlcYEdXsRy7PfEtoVVCAHaFj?w=240&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 6,
    name: "Smooth Vodka",
    price: 65,
    image: "https://th.bing.com/th/id/OIP.xaAkLXYuCd0D2MGV1-Md_wHaIT?w=150&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
];

const Vodka = () => {
  const { addToCart } = useContext(CartContext);
  const [quantities, setQuantities] = useState({});
  return (
    <div
      className="min-h-screen bg-cover bg-center relative py-12"
      style={{
        backgroundImage:
          "url('https://th.bing.com/th/id/OIP.tfAEm1jbkCmbBesrV8z4oAHaFj?w=245&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 container">

        <h2 className="text-4xl text-red-600 italic text-center mb-14">
          Vodka Collections
        </h2>

        <div className="row">
          {vodka.map((item) => (
            <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
              
              <div className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition duration-300">
                
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-4 text-center">
                  <h5 className="font-semibold text-lg">
                    {item.name}
                  </h5>

                  <p className="text-gray-500 mt-1">
                    ${item.price}
                  </p>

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
    </div>
  );
};

export default Vodka;