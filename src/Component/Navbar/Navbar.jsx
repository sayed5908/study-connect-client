import React, { use, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import logo from '../../assets/logo.png'
import { AuthContext } from "../../Provider/AuthContext";
import axios from "axios";
import axiosSecure from "../../Api/axiosSecure";

const Navbar = () => {

  const {user, signOutUser} = use(AuthContext);
  const [dbUser, setDbUser] = useState(null);

  useEffect(() => {
  if (!user?.email) return;

  axiosSecure
    .get(`/users/${user.email}`)
    .then((res) => {
      setDbUser(res.data);
    })
    .catch((error) => console.log(error));

}, [user]);

  const handleLogOut = () => {

    axios.post(
    "http://localhost:3000/logout",
    {},
    {
      withCredentials: true,
    }
  );


    signOutUser()
    .then(() =>{
      console.log('signed out user');
    })
    .catch(error =>{
      console.log(error);
    })
  }

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>

      <li>
        <NavLink to="/assignments">Assignments</NavLink>
      </li>

      <li>
        <NavLink to="/pendingAssignment">Pending</NavLink>
      </li>

      <li>
        <NavLink to={`/myAttempts/${user?.email}`}>My Attempts</NavLink>
      </li>

      <li className="lg:ml-10 md:ml-10">
        <Link
            to="/createAssignment"
            className="btn bg-blue-600 hover:bg-blue-700 text-white border-none"
          >
            + Create Assignment
          </Link>
      </li>
    </>
  );

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="navbar max-w-7xl mx-auto px-4">

        {/* Logo */}
        <div className="navbar-start">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold"
          >
            <img
              src={logo}
              alt=""
              className="w-10 h-10"
            />
            <span>
              Study<span className="text-teal-500">Connect</span>
            </span>
          </Link>
        </div>

        {/* Center Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 px-1">
            {links}
          </ul>
        </div>

        {/* Right Side */}
        <div className="navbar-end gap-3">

          {/* Create Assignment */}
          

          {/* Theme Toggle */}
          <button className="btn btn-circle btn-ghost">
            🌙
          </button>

          {/* User */}

          {
            user ? (
              <>
              <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost"
            >
              <div className="avatar">
                <div className="w-10 rounded-full">
                 <img src= {dbUser?.photo} alt="" />
                </div>
              </div>

              <span className="hidden md:block">
               {dbUser?.name}
              </span>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-64 p-2 shadow"
            >
              <li>
                <Link to="/create-assignment">
                  Create Assignment
                </Link>
              </li>

              <li>
                <Link to="/my-attempts">
                  My Attempted Assignments
                </Link>
              </li>

              <li>
                <Link to="/pending">
                  Pending Assignments
                </Link>
              </li>

              <div className="divider my-1"></div>

              <li>
                <button onClick={handleLogOut} className="text-red-500">
                  Logout
                </button>
              </li>
            </ul>
          </div>
              </>
            ) : (
              <>
              <Link
          to="/login"
          className="btn btn-outline"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="btn bg-blue-600 text-white"
        >
          Register
        </Link>
              </>
            )
          }
         
          

          {/* Mobile Menu */}
          <div className="dropdown lg:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost"
            >
              ☰
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content right-0 mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              {links}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Navbar;