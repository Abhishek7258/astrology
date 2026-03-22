import { Play, Users } from "lucide-react";
import Title from "../Utility/Title";
import ReadmoreBtn from "../Utility/ReadmoreBtn";
import { Link } from "react-router-dom";

export default function AboutHeading() {
  return (
    <div className="bg-[url(/Images/bg2.jpg)] bg-cover bg-center py-16 px-4 sm:px-6 lg:px-8">
      {/* About Astrology Section */}
      <Title
        heading="About Astrology"
        description="Astrology is the ancient science of interpreting celestial movements to gain insight into human life. From understanding your personality traits to predicting future events, astrology offers a powerful lens to navigate the journey of life with greater clarity and confidence."
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image and Video */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="./Images/own.jpg"
                alt="Professional woman working at desk"
                className="w-full h-96 object-cover"
              />
              {/* Play button overlay */}
              {/* <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-orange-500 hover:bg-orange-600 transition-colors duration-300 rounded-full p-4 shadow-lg">
                  <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                </button>
              </div> */}
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                What Do We Do?
              </h2>

              <div className="space-y-4 text-gray-600">
                <p className="leading-relaxed">
                  At our core, we help you connect with the universe through
                  personalized astrological insights, spiritual guidance, and
                  cosmic awareness. Whether you're seeking clarity in
                  relationships, career, or health, our experts are here to
                  illuminate your path.
                </p>

                <p className="leading-relaxed">
                  Combining ancient wisdom with modern interpretation, we offer
                  accurate horoscopes, birth chart readings, and life
                  consultations to help you navigate life’s challenges with
                  confidence and purpose.
                </p>
              </div>
            </div>

            {/* Experience Badge */}
            <div className="flex items-center space-x-4">
              <div className="bg-orange-100 rounded-full p-4">
                <img src="./Images/about.svg" alt="Experience Icon" />
              </div>
              <div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-bold text-orange-500">30</span>
                  <span className="text-gray-600">years of</span>
                </div>
                <p className="text-2xl font-semibold text-gray-900">
                  Experience
                </p>
              </div>
            </div>

            {/* Read More Button */}
            <Link to="/service">
            <ReadmoreBtn />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
