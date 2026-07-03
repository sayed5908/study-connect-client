import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion } from "framer-motion";
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../../Provider/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";
import axiosSecure from "../../Api/axiosSecure";

const Login = () => {
  const { signInUser, user, forgetPassword, signInWithGoogle } = use(AuthContext)
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();




  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then(async res => {
        const user = res.user;
        
        const userInfo = {
          name: user.displayName,
          email: user.email,
          photo: user.photoURL,
        }




        //send to db

        await axios.post('http://localhost:3000/users', userInfo)
          .then(res => console.log(res.data))
          .catch(error => console.log(error))

          await axiosSecure.post("/jwt", {
        email: user.email,
      });
      navigate(`${location.state ? location.state : '/'}`);
      })
      .catch(error => {
        console.log(error);
      })
  }

  const handleLogin = (e) => {
    e.preventDefault();

    const form = e.target;

    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then(async result => {

        const userInfo = {
  email: result.user.email,
};

  await axiosSecure.post('/jwt', userInfo,
  )

        navigate(`${location.state ? location.state : '/'}`)
      })
      .catch(error => {
        setError(error.message);
      })
  };

  const handleForgetPassword = () => {

    const email = document.getElementById("email").value;

    if (!email) {
      Swal.fire({
        icon: "warning",
        title: "Please enter your email first.",
      });
      return;
    }
    forgetPassword(email)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Password reset email sent!",
          text: "Please check your email.",
        });

      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: error.message,
        });
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="grid lg:grid-cols-2">
          {/* Left Side */}
          <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-blue-600 to-teal-500 text-white p-12">
            <h1 className="text-5xl font-bold mb-4">
              StudyConnect
            </h1>

            <h2 className="text-3xl font-semibold mb-4">
              Welcome Back
            </h2>

            <p className="text-lg opacity-90 mb-10">
              Continue your learning journey, complete assignments,
              and collaborate with your peers.
            </p>

            <motion.img
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
              alt="Study Illustration"
              className="w-80 mx-auto"
            />
          </div>

          {/* Right Side */}
          <div className="p-8 md:p-14 flex flex-col justify-center">
            <h2 className="text-4xl font-bold mb-2">
              Login
            </h2>

            <p className="text-gray-500 mb-8">
              Sign in to access your dashboard.
            </p>

            <form
              onSubmit={handleLogin}
              className="space-y-5"
            >
              {/* Email */}
              <div>
                <label className="label">
                  <span className="label-text">
                    Email
                  </span>
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="label">
                  <span className="label-text">
                    Password
                  </span>
                </label>

                <div className="relative">
                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    placeholder="Enter your password"
                    className="input input-bordered w-full"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-4"
                  >
                    {showPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </button>
                  {error && (
                    <p className="text-red-500 text-sm mt-2">
                      {error}
                    </p>
                  )}
                </div>
              </div>

              {/* Remember + Forgot */}
              <div className="flex justify-between items-center">

                <button
                  type="button"
                  onClick={() => {
                    Swal.fire({
                      title: "Reset Password?",
                      text: "A password reset email will be sent to your email address.",
                      icon: "question",
                      showCancelButton: true,
                      confirmButtonColor: "#2563eb",
                      cancelButtonColor: "#d33",
                      confirmButtonText: "Yes, send it",
                      cancelButtonText: "Cancel",
                    }).then((result) => {
                      if (result.isConfirmed) {
                        handleForgetPassword();
                      }
                    });
                  }}
                  className="text-blue-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="btn bg-blue-600 hover:bg-blue-700 text-white w-full border-none"
              >
                Login
              </button>
            </form>

            {/* Divider */}
            <div className="divider">
              OR
            </div>

            {/* Google Login */}
            <button onClick={handleGoogleSignIn} className="btn bg-white text-black border-[#e5e5e5]">
              <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
              Continue with Google
            </button>

            {/* Register */}
            <p className="text-center mt-6">
              Don't have an account?

              <Link
                to="/register"
                className="text-blue-600 font-semibold ml-2 hover:underline"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;