import React, { useEffect, useState } from "react";
import galleryBg from "../assets/gallary-bg.png";
// IMPORT IMAGES (same as yours)
import bed1 from "../assets/products/beds-1.png";
import bed2 from "../assets/products/beds-2.png";
import bed3 from "../assets/products/beds-3.png";
import bed4 from "../assets/products/beds-4.png";
import bed5 from "../assets/products/beds-5.png";

import chair1 from "../assets/products/chair-1.png";
import chair2 from "../assets/products/chair-2.png";
import chair3 from "../assets/products/chair-3.png";
import chair4 from "../assets/products/chair-4.png";
import chair5 from "../assets/products/chair-5.png";

import lamp1 from "../assets/products/lamp-1.png";
import lamp2 from "../assets/products/lamp-2.png";
import lamp3 from "../assets/products/lamp-3.png";
import lamp4 from "../assets/products/lamp-4.png";
import lamp5 from "../assets/products/lamp-5.png";
import lamp6 from "../assets/products/lamp-6.png";

import sofa1 from "../assets/products/sofa-1.png";
import sofa2 from "../assets/products/sofa-2.png";
import sofa3 from "../assets/products/sofa-3.png";
import sofa4 from "../assets/products/sofa-4.png";
import sofa5 from "../assets/products/sofa-5.png";

const images = [
  bed1, bed2, bed3, bed4, bed5,
  chair1, chair2, chair3, chair4, chair5,
  lamp1, lamp2, lamp3, lamp4, lamp5, lamp6,
  sofa1, sofa2, sofa3, sofa4, sofa5
];

const Gallery = () => {
  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-container px-4 my-16">

      {/* HEADING */}
      <div
  className={`relative w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-xl overflow-hidden mb-12 flex items-center justify-center transition-all duration-700
  ${animate ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
  style={{
    backgroundImage: `url(${galleryBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center"
  }}
>

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Text */}
  <h1 className="relative text-white text-3xl sm:text-4xl md:text-5xl font-bold drop-shadow-lg tracking-wide">
    Gallery 🖼️
  </h1>

</div>

      {/* ✅ FIXED SLIDER (FULL IMAGE VISIBLE) */}
      <div className="relative w-full h-[280px] sm:h-[400px] md:h-[500px] bg-gray-100 rounded-xl overflow-hidden mb-12 shadow-lg flex items-center justify-center">

        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            className={`absolute max-h-full max-w-full object-contain transition-all duration-1000
            ${index === current ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          />
        ))}
      </div>

      {/* ✅ PREMIUM MASONRY GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[160px]">

        {images.map((img, index) => (
          <div
            key={index}
            className={`relative bg-gray-100 rounded-xl overflow-hidden shadow-md transition-all duration-700 hover:scale-[1.03]
            ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: `${index * 80}ms` }}
          >

            <img
              src={img}
              className="w-full h-full object-contain p-2"
            />

            {/* Different sizes like photo frame */}
            <div
              className={`
                absolute inset-0
                ${index % 6 === 0 ? "row-span-2" : ""}
                ${index % 8 === 0 ? "col-span-2" : ""}
              `}
            />
          </div>
        ))}

      </div>

    </section>
  );
};

export default Gallery;