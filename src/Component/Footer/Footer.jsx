import React from "react";
import logo from "../../assets/logo.png"
import {
  FaFacebookF,
  FaTwitter,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2">
              <img
                src={logo}
                alt="StudyConnect"
                className="w-10 h-10 rounded-3xl"
              />
              <h2 className="text-2xl font-bold text-white">
                Study<span className="text-green-400">Connect</span>
              </h2>
            </div>

            <p className="mt-4 text-sm text-gray-400">
              Learn Together. Grow Together.
            </p>

            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 transition flex items-center justify-center"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-sky-500 transition flex items-center justify-center"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-gray-700 transition flex items-center justify-center"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-700 transition flex items-center justify-center"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Platform
            </h3>

            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/assignments" className="hover:text-white">
                  Assignments
                </Link>
              </li>

              <li>
                <Link to="/" className="hover:text-white">
                  How It Works
                </Link>
              </li>

              <li>
                <Link to="/" className="hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Resources
            </h3>

            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Guidelines
                </Link>
              </li>

              <li>
                <Link to="/" className="hover:text-white">
                  Help Center
                </Link>
              </li>

              <li>
                <Link to="/" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Company
            </h3>

            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="/" className="hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Subscribe to our Newsletter
            </h3>

            <p className="text-sm text-gray-400 mb-4">
              Get the latest updates and tips.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-l-lg bg-slate-800 border border-slate-700 text-white outline-none"
              />

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-r-lg transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} StudyConnect. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;