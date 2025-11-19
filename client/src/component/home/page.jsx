import React, { useState } from "react";
import { GrPrevious, GrNext } from "react-icons/gr";
import About from "../about/page";
import Contact from "../contact/page";
import Footer from "../footer/page";
import Event from "../event/page";

const images = [
  "https://thumbs.dreamstime.com/b/kainchi-placed-altitude-mt-nainital-kainchi-placed-altitude-mt-nainital-almora-road-247760121.jpg?w=992",
  "https://i.ytimg.com/vi/pSrQ2A1evvs/maxresdefault.jpg",
];

const Home = () => {
  const [current, setCurrent] = useState(0);
  const length = images.length;

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  return (
    <div className="w-full">
      <div className="relative">
        {/* Images */}
        <div className="overflow-hidden rounded-lg">
          {images.map((img, index) => (
            <div
              key={index}
              className={`transition-transform duration-500 ease-in-out ${
                index === current
                  ? "translate-x-0"
                  : "translate-x-full absolute"
              }`}
            >
              {index === current && (
                <img
                  src={img}
                  alt={`slide-${index}`}
                  className="w-full object-contain"
                />
              )}
            </div>
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-[rgba(255,255,255,.1)] text-gray-50 p-4 rounded-full text-5xl hover:bg-opacity-75"
        >
          <GrPrevious />
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-[rgba(255,255,255,.1)]  text-gray-50 p-4 rounded-full text-5xl hover:bg-opacity-75"
        >
          <GrNext />
        </button>
      </div>
      <Event />
      <About />
      <Contact />
    </div>
  );
};

export default Home;
