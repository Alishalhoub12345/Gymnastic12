import React, { useState } from 'react'
import { Link } from 'react-scroll'
import { FaCommentDots, FaEnvelope, FaHome, FaUserTie } from "react-icons/fa"
import { GiHamburger } from "react-icons/gi"
import { IoMdClose } from "react-icons/io"

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-black via-gray-900 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3 relative">

        {/* Logo */}
        <div className="cursor-pointer text-2xl font-bold text-white font-[Caveat]">
          Fitlife Gym
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:flex gap-8 items-center text-white font-semibold">
          <Link to="home" smooth duration={500} offset={-70}
            className="flex items-center gap-2 hover:text-blue-500 transition-colors cursor-pointer">
            <FaHome /> Home
          </Link>

          <Link to="trainer" smooth duration={500} offset={-70}
            className="flex items-center gap-2 hover:text-green-500 transition-colors cursor-pointer">
            <FaUserTie /> Trainer
          </Link>

          <Link to="opinions" smooth duration={500} offset={-70}
            className="flex items-center gap-2 hover:text-pink-500 transition-colors cursor-pointer">
            <FaCommentDots /> Opinions
          </Link>

          <Link to="Contact" smooth duration={500} offset={-70}
            className="flex items-center gap-2 hover:text-purple-500 transition-colors cursor-pointer">
            <FaEnvelope /> Contact
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <IoMdClose size={26} /> : <GiHamburger size={26} />}
        </button>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-gradient-to-r from-black via-gray-900 text-white flex flex-col items-center gap-6 py-6 md:hidden">
            
            <Link to="home" smooth duration={500} offset={-70}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 hover:text-blue-500 cursor-pointer">
              <FaHome /> Home
            </Link>

            <Link to="trainer" smooth duration={500} offset={-70}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 hover:text-green-500 cursor-pointer">
              <FaUserTie /> Trainer
            </Link>

            <Link to="opinions" smooth duration={500} offset={-70}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 hover:text-pink-500 cursor-pointer">
              <FaCommentDots /> Opinions
            </Link>

            <Link to="Contact" smooth duration={500} offset={-70}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 hover:text-purple-500 cursor-pointer">
              <FaEnvelope /> Contact
            </Link>

          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar
