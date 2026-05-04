import React from "react";
import "./Home.css";
import Card from "../../components/Card/Card";
import Banner from "../../components/Banner";
import Stats from "../../components/Stats/Stats";
import Testimonial from "../../components/Testimonial";
import Category from "../../components/Category/Category";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <>
      <div className="min-h-screen bg-cover bg-center bg-no-repeat "
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/assortment-glasses-bar-whiskey-wine_1007204-14801.jpg')",
        }}>

        {/* Overlay for readability */}
        <div className="bg-black/70 min-h-screen p-6">

          {/* 🔥 Hero Section */}
          <motion.div
            className="h-[50vh] flex items-center justify-center text-center text-white"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 ">
                Premium Liquor Collections 🍷
              </h1>
              {/* <h3 className="text-4xl md:text-4xl  mb-4">
                Good Drink for Good Moments.
              </h3> */}
              <p className="text-gray-300 mb-4">
                Discover the finest spirits, wines & beers curated for you.
              </p>
              <motion.div whileHover={{ scale: 1.1 }}>
                <Link
                  to="/product"
                  className="btn btn-danger text-white"
                  style={{ textDecoration: "none" }}
                >
                  Shop Now
                </Link>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <Stats />
          </motion.div>
        </div>
      </div>

      {/* banner */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Banner />
      </motion.div>

      {/* 🧭 Categories */}
      <div className=" py-12 items-center justify-center text-center text-white mt-6">
        <h2 className="text-red-500 italic text-center text-2xl ">Shop By Category</h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Category />
      </motion.div>

      <div className="text-center mt-12 mb-3">
        <p className="text-red-500 italic">Our Delightful offerings</p>
        <h2 className="text-4xl font-bold mt-2">Tastefully Yours</h2>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Card />
      </motion.div>

      <div className="py-12 items-center text-200 justify-center text-center">
        <Link
          to="/product"
          className="btn btn-danger text-white no-underline hover:no-underline text-decoration-none"
          style={{ textDecoration: "none" }}
        >
          View All Products <i className="fa-solid fa-arrow-right"></i>
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Testimonial />
      </motion.div>
    </>

  );
};

export default Home;