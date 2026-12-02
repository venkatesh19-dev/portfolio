
import React, { useState } from 'react';
import NavLinks from './NavLinks';
import { HiOutlineMenuAlt3 } from 'react-icons/hi';
import MobileMenu from './MobileMenu';

const Navbar = () => {
  const [menuOpen, setmenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3 pt-3">
      <nav className="relative mx-auto max-w-[1800px] h-20
        bg-secondary/95 backdrop-blur-xl
        border border-white/10
        rounded-2xl shadow-lg shadow-black/10
        text-white px-5 sm:px-8
        flex items-center
        transition-all duration-300">

        {/* Logo */}
        <div className="flex-1 flex items-center">
          <a
            href="/"
            aria-label="MadeByVenkatesh Home"
            className="inline-flex items-center group"
          >
            <img
              src="/MBV-LOGO.png"
              alt="MadeByVenkatesh Logo"
              className="w-14 h-14 object-contain
                transition-transform duration-300
                group-hover:scale-105"
            />
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex flex-1 justify-center">
          <NavLinks />
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex flex-1 justify-end">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2
              px-7 py-3 rounded-full
              bg-accent text-gray-800
              font-medium text-sm
              border border-transparent
              hover:bg-white
              hover:border-white/20
              transition-all duration-300
              hover:-translate-y-0.5"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex flex-1 justify-end lg:hidden">
          <button
            onClick={() => setmenuOpen(true)}
            aria-label="Open navigation menu"
            className="text-white text-3xl p-2
              rounded-xl hover:bg-white/10
              transition-colors duration-300"
          >
            <HiOutlineMenuAlt3 />
          </button>
        </div>

      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        menuOpen={menuOpen}
        setMenuOpen={setmenuOpen}
      />
    </header>
  );
};

export default Navbar;
