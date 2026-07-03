import React from "react";
import {
  FaUsers,
  FaClipboardCheck,
  FaFileAlt,
} from "react-icons/fa";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { BsArrowUpSquare } from "react-icons/bs";

const FeaturesSection = () => {
  const features = [
    {
      id: 1,
      icon: <FaUsers className="text-3xl text-blue-600" />,
      bg: "bg-blue-100",
      title: "Create Assignments",
      description:
        "Create assignments for everyone with ease and clarity.",
    },
    {
      id: 2,
      icon: <FaClipboardCheck className="text-3xl text-green-600" />,
      bg: "bg-green-100",
      title: "Submit & Review",
      description:
        "Submit your work and review your friends' submissions.",
    },
    {
      id: 3,
      icon: <FaFileAlt className="text-3xl text-purple-600" />,
      bg: "bg-purple-100",
      title: "Peer Grading",
      description:
        "Grade your friends fairly and improve together.",
    },
    {
      id: 4,
      icon: <BsArrowUpSquare className="text-3xl text-orange-500" />,
      bg: "bg-orange-100",
      title: "Track Progress",
      description:
        "Track your performance and never miss a deadline.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div
              className={`w-16 h-16 rounded-xl flex items-center justify-center ${feature.bg}`}
            >
              {feature.icon}
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mt-5">
              {feature.title}
            </h3>

            <p className="text-gray-500 mt-2 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;