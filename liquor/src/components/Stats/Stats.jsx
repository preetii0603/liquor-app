import React from "react";
import "./Stats.css";

const Stats = () => {
    return (
        <>
        {/* 📊 Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="flex col items-center justify-center text-center gap-2 -bg-transparent border-1 border-white text-white p-6 rounded-xl shadow text-center">
              <h1><i className="fa-solid fa-wine-bottle"></i></h1>
              <div>
              <h2 className="text-2xl font-bold text-red-500 italic">120+</h2>
              <p>Products</p>
              </div>
            </div>

            <div className="flex col items-center justify-center text-center gap-2 bg-transparent border-1 border-white text-white p-6 rounded-xl shadow text-center">
              <h1><i className="fa-solid fa-user"></i></h1>
              <div>
              <h2 className="text-2xl font-bold text-red-500 italic">80+</h2>
              <p>Customers</p>
              </div>
            </div>

            <div className="flex col items-center justify-center text-center gap-2 bg-transparent border-1 border-white text-white p-6 rounded-xl shadow text-center">
              <h1><i className="fa-solid fa-tag"></i></h1>
              <div>
              <h2 className="text-2xl font-bold text-red-500 italic">15+</h2>
              <p>Brands</p>
              </div>
            </div>
          </div>

          <div className="container mt-5 py-12">
            <div className="row align-items-center">

              <div className="col-md-6">
                <div className="gimage"></div>
              </div>

              <div className="col-md-6 text-white ">
                <h5 className="mb-4 text-red-400 italic">Since 1905</h5>
                <h3 className="mb-4">Desire Meets A New Taste</h3>
                <p className="mb-4">
                  A small river named Duden flows by their place and supplies it with the necessary regelialia.
                  It is a paradisematic country, in which roasted parts of sentences fly into your mouth.
                </p>
                <p className="mb-4">
                  On her way she met a copy. The copy warned the Little Blind Text, that where it came from
                  it would have been rewritten a thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn around and return to its own, safe country.
                </p>
                <h2 className="mb-4 text-danger">115 Years of Experience</h2>
              </div>

            </div>
          </div>
        </>
    );
};

export default Stats;