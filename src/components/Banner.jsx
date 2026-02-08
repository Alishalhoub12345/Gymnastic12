import React from 'react'
import { 
  FaDumbbell, 
  FaHeartbeat, 
  FaRunning, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram  
} from 'react-icons/fa'
import { FaMedal, FaUsers, FaTrophy, FaStar } from 'react-icons/fa'

import bgimage from '../assets/Image20.jpeg'

const Banner = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex flex-col lg:flex-row items-center justify-center lg:justify-between"
    >

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgimage}
          alt="Gym Background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center lg:items-start px-6 sm:px-10 lg:px-20 text-white bg-gradient-to-r from-black via-black/80 to-transparent h-full w-full lg:w-1/2">

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-center lg:text-left">
          Elevate YOUR <span className="text-yellow-400">Workout</span>
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-8 text-center lg:text-left max-w-xl">
          Discover the best exercises, nutrition plans, and fitness tips to help you achieve your goals.
          Join our community of fitness enthusiasts and start your journey today!
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-6 justify-center lg:justify-start mb-8">
          <div className="flex items-center gap-3 group">
            <FaDumbbell className="text-yellow-500 text-2xl sm:text-3xl transition-transform duration-300 group-hover:rotate-12" />
            <span className="text-lg sm:text-xl font-medium">Strength Training</span>
          </div>

          <div className="flex items-center gap-3 group">
            <FaHeartbeat className="text-yellow-500 text-2xl sm:text-3xl transition-transform duration-300 group-hover:rotate-12" />
            <span className="text-lg sm:text-xl font-medium">Cardio Fitness</span>
          </div>

          <div className="flex items-center gap-3 group">
            <FaRunning className="text-yellow-500 text-2xl sm:text-3xl transition-transform duration-300 group-hover:rotate-12" />
            <span className="text-lg sm:text-xl font-medium">Endurance</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-6">
          <button className="bg-yellow-500 text-black font-bold py-3 px-6 rounded-full shadow-lg hover:bg-yellow-600 transition-colors">
            Get Started
          </button>

          <button className="bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-white hover:text-black transition-colors">
            Learn More
          </button>
        </div>

        {/* Social media links */}
        <div className="flex gap-6 mt-4 justify-center lg:justify-start">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF className="text-white text-2xl hover:text-blue-600 transition-colors cursor-pointer" />
          </a>

          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter className="text-white text-2xl hover:text-blue-400 transition-colors cursor-pointer" />
          </a>

          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="text-white text-2xl hover:text-pink-500 transition-colors cursor-pointer" />
          </a>
        </div>
        {/* Special Highlights Section */}
<div className="relative z-10 w-full bg-black/80 border-t border-white/10 mt-12">
  <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-white">

    {/* Item 1 */}
    <div className="flex flex-col items-center gap-2 group">
      <FaMedal className="text-yellow-400 text-3xl transition-transform duration-300 group-hover:scale-110" />
      <span className="font-bold text-lg">Awarded Gym</span>
      <span className="text-sm text-gray-400">Top Fitness 2024</span>
    </div>

    {/* Item 2 */}
    <div className="flex flex-col items-center gap-2 group">
      <FaUsers className="text-yellow-400 text-3xl transition-transform duration-300 group-hover:scale-110" />
      <span className="font-bold text-lg">5K+ Members</span>
      <span className="text-sm text-gray-400">Active Community</span>
    </div>

    {/* Item 3 */}
    <div className="flex flex-col items-center gap-2 group">
      <FaTrophy className="text-yellow-400 text-3xl transition-transform duration-300 group-hover:scale-110" />
      <span className="font-bold text-lg">Certified</span>
      <span className="text-sm text-gray-400">Elite Trainers</span>
    </div>

    {/* Item 4 */}
    <div className="flex flex-col items-center gap-2 group">
      <FaStar className="text-yellow-400 text-3xl transition-transform duration-300 group-hover:scale-110" />
      <span className="font-bold text-lg">4.9 Rating</span>
      <span className="text-sm text-gray-400">Client Reviews</span>
    </div>

  </div>
</div>


      </div>
    </section>
  )
}

export default Banner
