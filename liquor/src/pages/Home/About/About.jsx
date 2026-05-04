import React from "react";
import Stats from "../../../components/Stats/Stats";
import Testimonial from "../../../components/Testimonial";
import Banner from "../../../components/Banner";
import { motion } from "framer-motion";

const About = () => {
  return (
    <>
      <div className="min-h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/assortment-glasses-bar-whiskey-wine_1007204-14801.jpg')",
        }}>

        {/* Overlay for readability */}
        <div className="bg-black/70 min-h-screen p-6">

          {/* 🔥 Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }} className="h-[50vh] flex items-center justify-center text-center text-white">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-12">
                About Us..
              </h1>
              <h3 className="text-3xl md:text-4xl italic">
                Good Drink for Good Moments.
              </h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Stats />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Banner />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Testimonial />
          </motion.div>
        </div>
      </div>
    </>

  );
};
export default About;