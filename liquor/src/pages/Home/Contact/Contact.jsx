import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane, FaGlobe } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-[#f8f6f3] py-16">

      {/* TOP CONTACT INFO */}
      <div className="container mb-16">
        <div className="row text-center">

          {/* Item */}
          <div className="col-md-3 mb-4">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-orange-700 text-white flex items-center justify-center rounded-full text-2xl mb-4 hover:scale-110 transition">
                <FaMapMarkerAlt />
              </div>
              <p className="font-semibold">Address:</p>
              <p className="text-gray-500">
                198 West 21th Street,<br />
                Suite 721 New York NY 10016
              </p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-orange-700 text-white flex items-center justify-center rounded-full text-2xl mb-4 hover:scale-110 transition">
                <FaPhoneAlt />
              </div>
              <p className="font-semibold">Phone:</p>
              <p className="text-orange-700">+ 1235 2355 98</p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-orange-700 text-white flex items-center justify-center rounded-full text-2xl mb-4 hover:scale-110 transition">
                <FaPaperPlane />
              </div>
              <p className="font-semibold">Email:</p>
              <p className="text-orange-700">info@yoursite.com</p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-orange-700 text-white flex items-center justify-center rounded-full text-2xl mb-4 hover:scale-110 transition">
                <FaGlobe />
              </div>
              <p className="font-semibold">Website:</p>
              <p className="text-orange-700">yoursite.com</p>
            </div>
          </div>

        </div>
      </div>

      {/* CONTACT FORM SECTION */}
      <div className="container">
        <div className="row bg-white shadow-lg rounded overflow-hidden">

          {/* LEFT SIDE (MAP / IMAGE PLACEHOLDER) */}
          <div className="col-md-6 bg-gray-200 min-h-[400px] flex items-center justify-center">
            <p className="text-gray-500">Map / Image</p>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="col-md-6 p-10">

            <h2 className="text-3xl font-serif mb-6">Contact Us</h2>

            <form className="space-y-6">

              {/* Row */}
              <div className="grid md:grid-cols-2 gap-6">

                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    required
                    className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-orange-700"
                    placeholder=" "
                  />
                  <label className="absolute left-0 top-2 text-gray-500 text-sm transition-all 
        peer-placeholder-shown:top-2 
        peer-placeholder-shown:text-gray-400 
        peer-focus:-top-3 
        peer-focus:text-sm 
        peer-focus:text-orange-700">
                    Full Name
                  </label>
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    required
                    className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-orange-700"
                    placeholder=" "
                  />
                  <label className="absolute left-0 top-2 text-gray-500 text-sm transition-all 
        peer-placeholder-shown:top-2 
        peer-placeholder-shown:text-gray-400 
        peer-focus:-top-3 
        peer-focus:text-sm 
        peer-focus:text-orange-700">
                    Email Address
                  </label>
                </div>

              </div>

              {/* Subject */}
              <div className="relative">
                <input
                  type="text"
                  required
                  className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-orange-700"
                  placeholder=" "
                />
                <label className="absolute left-0 top-2 text-gray-500 text-sm transition-all 
      peer-placeholder-shown:top-2 
      peer-placeholder-shown:text-gray-400 
      peer-focus:-top-3 
      peer-focus:text-sm 
      peer-focus:text-orange-700">
                  Subject
                </label>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  rows="4"
                  required
                  className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-orange-700 resize-none"
                  placeholder=" "
                ></textarea>
                <label className="absolute left-0 top-2 text-gray-500 text-sm transition-all 
      peer-placeholder-shown:top-2 
      peer-placeholder-shown:text-gray-400 
      peer-focus:-top-3 
      peer-focus:text-sm 
      peer-focus:text-orange-700">
                  Message
                </label>
              </div>

              {/* Button */}
              <button className="bg-orange-700 text-white px-8 py-3 rounded-full shadow-md 
    hover:bg-orange-800 hover:shadow-lg transition duration-300">
                Send Message →
              </button>

            </form>

          </div>

        </div>
      </div>

    </div>
  );
};

export default Contact;