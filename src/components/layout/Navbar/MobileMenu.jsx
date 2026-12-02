
import React from "react";
import { HiOutlineX } from "react-icons/hi";
import NavLinks from "./NavLinks";

const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        menuOpen
          ? "visible opacity-100"
          : "invisible opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setMenuOpen(false)}
      />

      {/* Menu */}
      <div
        className={`absolute top-0 right-0 h-screen w-[85%] max-w-sm bg-secondary border border-white/10 shadow-2xl transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">

          {/* MBV Logo */}
          <a href="/" onClick={() => setMenuOpen(false)}>
            <img
              src="/MBV-LOGO.png"
              alt="MadeByVenkatesh Logo"
              className="w-12 h-12 object-contain"
            />
          </a>

          <button
            onClick={() => setMenuOpen(false)}
            className="text-white text-3xl"
          >
            <HiOutlineX />
          </button>
        </div>

        {/* Navigation Links */}
        <div
          className="px-6 mt-10"
          onClick={() => setMenuOpen(false)}
        >
          <NavLinks mobile />
        </div>

        {/* CTA */}
        <div className="px-6 mt-10">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="block w-full py-3 text-center rounded-full bg-accent text-secondary font-medium"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
