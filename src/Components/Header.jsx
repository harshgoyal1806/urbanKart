import React, { useState } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";
import Login from "./Login";
import Signup from "./SignUp";
import Search from "./Search";

const Header = () => {
  const [toggle, setToggle] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between h-20 p-4 bg-emerald-700">
        {/* Logo */}
        <Link className="text-3xl font-bold text-white" to="/">
          UrbanCart
        </Link>

       
        <div className="hidden md:block">
          <Search />
        </div>

        
        <nav className="items-center hidden gap-6 md:flex">
          <h1
            className="font-semibold text-white cursor-pointer hover:text-amber-300"
            onClick={() => setLoginOpen(true)}
          >
            Login
          </h1>
          <Link
            className="font-semibold text-white hover:text-amber-300"
            to="/Cart"
          >
            Cart
          </Link>
          <h1
            className="px-3 py-2 font-bold text-white cursor-pointer bg-emerald-700 hover:bg-gray-900"
            onClick={() => setSignupOpen(true)}
          >
            Become a Seller
          </h1>
        </nav>
        <button
          className="text-3xl text-white md:hidden"
          onClick={() => setToggle(!toggle)}
        >
          ☰
        </button>
      </header>

      {/* Login Modal */}
      <Modal isOpen={loginOpen} onClose={() => setLoginOpen(false)}>
        <Login />
      </Modal>

      {/* Signup Modal */}
      <Modal isOpen={signupOpen} onClose={() => setSignupOpen(false)}>
        <Signup />
      </Modal>

      {/* Mobile Menu */}
      {toggle && (
        <div className="flex flex-col gap-4 p-4 cursor-pointer bg-emerald-700 md:hidden">
          <Search />

          <h1
            className="text-white"
            onClick={() => {
              setLoginOpen(true);
              setToggle(false);
            }}
          >
            Login
          </h1>
          <Link
            to="/Cart"
            className="text-white"
            onClick={() => setToggle(false)}
          >
            Cart
          </Link>
          <h1
            className="px-2 py-2 font-bold text-white cursor-pointer max-w-40 bg-emerald-800"
            onClick={() => {
              setSignupOpen(true);
              setToggle(false);
            }}
          >
            Become a Seller
          </h1>
        </div>
      )}
    </>
  );
};

export default Header;
