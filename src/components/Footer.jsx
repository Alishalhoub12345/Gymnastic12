import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope, FaPhoneAlt } from 'react-icons/fa'
import { Link } from 'react-scroll'

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">
              Fitlife Gym
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your journey to a healthier, stronger lifestyle starts here.
              Train smarter, live better.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link to="home" smooth duration={500} offset={-70}
                  className="cursor-pointer hover:text-yellow-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="why-us" smooth duration={500} offset={-70}
                  className="cursor-pointer hover:text-yellow-400">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link to="opinions" smooth duration={500} offset={-70}
                  className="cursor-pointer hover:text-yellow-400">
                  Opinions
                </Link>
              </li>
              <li>
                <Link to="contact" smooth duration={500} offset={-70}
                  className="cursor-pointer hover:text-yellow-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-yellow-400" />
                info@fitlifegym.com
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-yellow-400" />
                +1 234 567 890
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FaFacebookF className="text-xl hover:text-blue-600 transition-colors" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <FaTwitter className="text-xl hover:text-blue-400 transition-colors" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram className="text-xl hover:text-pink-500 transition-colors" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Fitlife Gym. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer
