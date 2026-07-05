import React, { use, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import logo from '../../assets/logo.png'
import { AuthContext } from "../../Provider/AuthContext";
import axios from "axios";
import axiosSecure from "../../Api/axiosSecure";

const Navbar = () => {

  const { user, signOutUser } = use(AuthContext);
  const [dbUser, setDbUser] = useState(null);
  const [open, setOpen] = useState(false);

 

  useEffect(() => {
    if (!user?.email) return;

    axiosSecure
      .get(`/users/${user.email}`)
      .then((res) => {
        setDbUser(res.data);
      })
      .catch(console.error);

  }, [user]);

  const handleLogOut = () => {

    axios.post(
      "https://api-study-connect.onrender.com/logout",
      {},
      {
        withCredentials: true,
      }
    );


    signOutUser()
      .then(() => {

      })
      .catch(error => {

      })
  }

  const links = (
    <>
      <li>
        <NavLink to="/" onClick={() => setOpen(false)}>
          Home
        </NavLink>
      </li>

      <li>
        <NavLink to="/assignments" onClick={() => setOpen(false)}>
          Assignments
        </NavLink>
      </li>

      <li>
        <NavLink to="/pendingAssignment" onClick={() => setOpen(false)}>
          Pending
        </NavLink>
      </li>

      <li>
        <NavLink
          to={`/myAttempts/${user?.email}`}
          onClick={() => setOpen(false)}
        >
          My Attempts
        </NavLink>
      </li>

      <li className="btn btn-primary">
        <NavLink
          to="/createAssignment"
          onClick={() => setOpen(false)}
        >
          Create Assignment
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="sticky top-0 z-50 bg-white shadow">
      <div className="navbar max-w-7xl mx-auto px-4">

        {/* Left */}
        <div className="navbar-start">

          {/* Mobile Menu */}
          <div className="dropdown lg:hidden">
            <button
              className="btn btn-ghost"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>

            {open && (
              <ul className="menu menu-sm absolute mt-3 z-50 p-2 shadow bg-base-100 rounded-box w-60">
                {links}
              </ul>
            )}
          </div>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              className="w-10 h-10"
              alt=""
            />

            <span className="hidden lg:block text-2xl font-bold">
              Study
              <span className="text-teal-500">
                Connect
              </span>
            </span>
          </Link>

        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2">
            {links}
          </ul>
        </div>

        <div className="hidden lg:block ml-4">
  
</div>

        {/* Right */}
        <div className="navbar-end">

          {user ? (
            <div className="dropdown dropdown-end">

              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost gap-2"
              >
                <div className="avatar">
                  <div className="w-10 rounded-full">
                    <img
                      src={dbUser?.photo}
                      alt=""
                    />
                  </div>
                </div>

                <span className="hidden md:block">
                  {dbUser?.name}
                </span>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-56 z-50"
              >
                <li>
                  <button className="text-red-500" onClick={handleLogOut}>
                    Logout
                  </button>
                </li>
              </ul>

            </div>
          ) : (
            <div className="flex gap-2">

              <Link
                to="/login"
                className="btn btn-outline btn-sm md:btn-md"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="btn btn-primary btn-sm md:btn-md"
              >
                Register
              </Link>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default Navbar;