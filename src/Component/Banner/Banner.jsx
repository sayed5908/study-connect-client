import React from "react";
import { FaArrowRight, FaPlayCircle } from "react-icons/fa";
import { Link } from "react-router";
import Lottie, { useLottie } from "lottie-react";
import animationData from "../../assets/learning.json";

const Banner = () => {
  const options = {
    animationData,
    loop: true,
    autoplay: true,
  };

  const { View } = useLottie(options);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100 to-teal-100">

        <div className="grid lg:grid-cols-2 gap-10 items-center px-6 md:px-10 lg:px-16 py-10 md:py-14">

          {/* Left Side */}
          <div className="text-center lg:text-left">

            <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-medium mb-6">
              Welcome to StudyConnect
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Learn Together.
              <br />
              <span className="text-teal-500">
                Grow Together.
              </span>
            </h1>

            <p className="mt-6 text-gray-600 text-base md:text-lg max-w-xl mx-auto lg:mx-0">
              Create assignments, submit your work, review your friends'
              submissions and improve together through collaborative learning.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-8">

              <Link
                to="/assignments"
                className="btn bg-blue-600 hover:bg-blue-700 border-none text-white"
              >
                Explore Assignments
                <FaArrowRight />
              </Link>

              <button className="btn btn-outline">
                <FaPlayCircle />
                How It Works
              </button>

            </div>

          </div>

          {/* Right Side */}
          <div className="flex justify-center">

            <div className="w-full max-w-md md:max-w-lg lg:max-w-xl">
              {View}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Banner;