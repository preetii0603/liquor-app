import React, { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Roger Scott",
    role: "Marketing Manager",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    id: 2,
    name: "John Doe",
    role: "Designer",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    id: 3,
    name: "David Smith",
    role: "Developer",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    id: 4,
    name: "Chris Evans",
    role: "Manager",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    id: 5,
    name: "Tony Stark",
    role: "Engineer",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    id: 6,
    name: "Bruce Wayne",
    role: "CEO",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
    text: "Far far away, behind the word mountains...",
  },
];

const Testimonial = () => {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < testimonials.length - 3) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div
      className="relative py-16 bg-cover bg-center mt-16"
      style={{
        backgroundImage:
          "url('https://preview.colorlib.com/theme/liquorstore/images/bg_4.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative z-10 container">
        <h4 className="text-orange-600 italic text-center text-2xl mb-6">Testimonial</h4>
        <h2 className="text-white text-center text-4xl font-bold mb-16 mt-8">
          Happy Clients
        </h2>

        {/* Slider Row */}
        <div className="overflow-hidden">
          <div
            className="flex transition-all duration-500"
            style={{
              transform: `translateX(-${index * 33.33}%)`,
            }}
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="w-full md:w-1/3 px-3 flex-shrink-0 mt-5"
              >
                <div className="bg-white/6 -md text-white p-6 py-4 rounded-xl text-center border border-white/20 h-full">
                  
                  <div className="text-orange-500 text-3xl mb-4">
                    <i className="fa-solid fa-quote-left"></i>
                  </div>

                  <p className="mb-6 text-sm">{item.text}</p>

                  <div className="flex flex-col items-center">
                    <img
                      src={item.image}
                      alt=""
                      className="w-16 h-16 rounded-full mb-3 border-2 border-white"
                    />
                    <h5 className="font-semibold">{item.name}</h5>
                    <span className="text-gray-300 text-sm">
                      {item.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center mt-12 gap-4 mb-4">
          <button
            onClick={prev}
            className="bg-transparent border-1 border-white text-white px-4 py-1 rounded hover:text-red-500 transition"
          >
            Prev
          </button>
          <button
            onClick={next}
            className="bg-transparent border-1 border-white text-white px-4 py-2 rounded hover:text-red-500 transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;