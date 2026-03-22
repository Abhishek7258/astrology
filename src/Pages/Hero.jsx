import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AboutHeading from "../components/AboutHeading";
import HeroScope from "../components/HeroScope";
import Kundli from "../components/Kundli";
import WhyToChoose from "../components/WhyToChoose";
import Testimonial from "../components/Testimonial";
import { Link } from "react-router-dom";

const AstrologyCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
  {
    title: "What's Your Sign?",
    heading: "Read Your Daily Horoscope",
    description:
      "Start your day with cosmic clarity. Discover what the stars have in store for you today with personalized daily horoscopes crafted by expert astrologers.",
    buttonText: "Read Now",
  },
  {
    title: "Discover Your Future",
    heading: "Unveil the Secrets of the Stars",
    description:
      "Delve into the mysteries of the universe and explore how celestial forces influence your life's path. Get customized predictions and insights for your future.",
    buttonText: "Explore Now",
  },
  {
    title: "Celestial Guidance",
    heading: "Navigate Life with Astrology",
    description:
      "Confused about love, career, or health? Let ancient astrological wisdom guide your decisions and bring balance, peace, and purpose to your journey.",
    buttonText: "Get Guidance",
  },
];


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <>
      {/* // part1  */}
      <div className="bg-[url(/Images/bg.png)] bg-cover bg-center bg-no-repeat">
        <div className="w-full lg:h-screen h-full overflow-hidden ">
          {/* Animated starry background */}
          <div className=" inset-0">
            <div className=" inset-0 bg-black opacity-50"></div>
            {[...Array(100)].map((_, i) => (
              <div
                key={i}
                className=" bg-white rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 3 + 1}px`,
                  height: `${Math.random() * 3 + 1}px`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${Math.random() * 3 + 2}s`,
                }}
              ></div>
            ))}
          </div>

          {/* Continuously rotating astrology wheel */}
          <div className=" lg:block hidden">
            <div className="overflow-hidden absolute lg:right-30 lg:top-1/4 top-130 lg:w-120 lg:h-120 h-90 w-90">
              <div
                className=" w-full h-full animate-spin"
                style={{ animationDuration: "20s" }}
              >
                {/* Outer zodiac ring */}
                <div className="relative">
                  <img src="./Images/gol.png" alt="" />
                </div>
              </div>
              <div className="absolute  top-0  left-10 z-0">
                <img src="./Images/hand.png" alt="" />
              </div>
            </div>
          </div>

          {/* mobile wheel */}

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-8 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-transparent lg:bg-[grey] bg-opacity-20 cursor-pointer hover:bg-yellow-500 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm z-10"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-transparent lg:bg-[grey] bg-opacity-20 cursor-pointer hover:bg-yellow-500 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm z-10"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Sliding text content */}
          <div className="lg:absolute left-35 top-1/2 transform -translate-y-1/2 max-w-xl overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 text-white text-center lg:text-left "
                >
                  <div className="mb-4">
                    <h3 className="text-lg font-light mb-2 opacity-90">
                      {slide.title}
                    </h3>
                    <h1 className="text-5xl font-bold leading-tight mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                      {slide.heading}
                    </h1>
                    <p className="text-lg opacity-80 leading-relaxed mb-8 max-w-lg">
                      {slide.description}
                    </p>
                    <Link to="/service">
                    <button className="bg-white text-purple-900 px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg">
                      {slide.buttonText}
                    </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* mobile circle rotation  */}
          <div className="lg:hidden ">
            <div className="overflow-hidden ">
              <div className=" w-full h-full relative">
                <div
                  className=" animate-spin"
                  style={{ animationDuration: "20s" }}
                >
                  <img src="./Images/gol.png" alt="" />
                </div>
                <div className="absolute top-0 animate-none">
                  <img src="./Images/hand.png" alt="" />
                </div>
              </div>
            </div>
          </div>
          <br />
          <br />
          {/* Slide indicators */}
          <div className="absolute bottom-8 left-16 flex space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-white scale-125"
                    : "bg-white bg-opacity-40 hover:bg-opacity-60"
                }`}
              />
            ))}
          </div>

          {/* Decorative elements */}
          <div className="absolute top-20 left-20 w-2 h-2 bg-purple-300 rounded-full animate-ping"></div>
          <div className="absolute top-40 right-1/3 w-1 h-1 bg-pink-300 rounded-full animate-pulse"></div>
          <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-blue-300 rounded-full animate-bounce"></div>
        </div>

        {/* part2 */}
        <div className="bg-[url(/Images/shape.svg)] h-20 w-full rotate-180 bg-cover bg-center bg-no-repeat"></div>
      </div>
      {/* part 3 */}
      <div>
        <AboutHeading/>
      </div>
      <div className=""
      >
        <HeroScope/>
      </div>
      <div className="">
        <Kundli/>
      </div>
      <div>
        <WhyToChoose/>
      </div>
      <div>
        <Testimonial/>
      </div>
    </>
  );
};

export default AstrologyCarousel;
