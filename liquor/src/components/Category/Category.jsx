import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Brandy",
    image: "https://th.bing.com/th/id/OIP.4yuwcyc5eiPtZJ6SDAKp3wHaE8?w=278&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    path:  "/brandy"
  },
  {
    name: "Rum",
    image: "https://th.bing.com/th/id/OIP.tnMmbAtIWhdafVK3hZj-QgHaHa?w=175&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    path:  "/rum"
  },
  {
    name: "Tequila",
    image: "https://th.bing.com/th/id/OIP.Rdf_08WC-jwhGq-EY8B7cAHaE8?w=271&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    path:  "/tequila"
  },
  {
    name: "Vodka",
    image: "https://th.bing.com/th/id/OIP.0VhxTnUSPNCS-qFfw-yfcAHaHa?w=174&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    path:  "/vodka"
  },
  {
    name: "Whiskey",
    image: "https://preview.colorlib.com/theme/liquorstore/images/kind-1.jpg",
    path:  "/whiskey"
  },
];

const Category = () => {
  return (
    <div className=" py-8">
      
      {/* Categories */}
      <div className="container">
        <div className="row justify-content-center text-center">

          {categories.map((item, index) => (
            <div
              key={index}
              className="col-6 col-md-2 mb-4 flex flex-col items-center"
            >
              <div className="relative group">
                
                {/* Circle Image */}
                <Link to={item.path}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover border-2 border-red-400 p-1 transition duration-300 group-hover:scale-105"
                />
                </Link>

              </div>

              {/* Title */}
              <h5 className="mt-3 text-lg font-serif">{item.name}</h5>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Category;