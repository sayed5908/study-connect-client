import React from 'react';
import { FaArrowRight, FaPlayCircle } from 'react-icons/fa';
import { Link } from 'react-router';
import animationData from '../../assets/learning.json'
import Lottie, { useLottie } from 'lottie-react';

const Banner = () => {

  const options = {
    animationData: animationData,
    loop: true,
    autoplay: true,
  };
  const { View } = useLottie(options);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 ">
      <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-3xl overflow-hidden">

        <div className="grid lg:grid-cols-2 items-center gap-10 px-8 lg:px-16 py-16 bg-gradient-to-br from-blue-100 to-teal-100">

          {/* Left Side */}
          <div>
            <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-medium mb-6">
              Welcome to StudyConnect
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Learn Together.
              <br />
              <span className="text-teal-500">
                Grow Together.
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-lg">
              Create assignments, submit your work, review your
              friends' submissions and improve together through
              collaborative learning.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/assignments"
                className="btn bg-blue-600 hover:bg-blue-700 border-none text-white px-8"
              >
                Explore Assignments
                <FaArrowRight />
              </Link>

              <button className="btn btn-outline px-8">
                <FaPlayCircle />
                How It Works
              </button>
            </div>

            {/* Users */}
            
          </div>

          {/* Right Side */}
          <div className="relative">
           
            {/* Main Image */}
            <div style={{ width: 600 }} className="w-80 h-120">
              {View}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;