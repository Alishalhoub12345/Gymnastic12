import React from 'react'
import { FaMedal, FaUsers, FaDumbbell, FaHeartbeat } from 'react-icons/fa'

const wyc = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            Why <span className="text-yellow-400">Choose Us</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We don’t just train bodies — we build confidence, discipline, and a stronger lifestyle.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Card 1 */}
          <div className="bg-gray-900 p-8 rounded-2xl text-center group hover:bg-gray-800 transition-colors">
            <FaMedal className="text-yellow-400 text-4xl mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Award Winning</h3>
            <p className="text-gray-400 text-sm">
              Recognized as one of the top fitness centers with proven results.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-900 p-8 rounded-2xl text-center group hover:bg-gray-800 transition-colors">
            <FaUsers className="text-yellow-400 text-4xl mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Expert Trainers</h3>
            <p className="text-gray-400 text-sm">
              Certified professionals dedicated to your personal fitness journey.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-900 p-8 rounded-2xl text-center group hover:bg-gray-800 transition-colors">
            <FaDumbbell className="text-yellow-400 text-4xl mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Modern Equipment</h3>
            <p className="text-gray-400 text-sm">
              State-of-the-art machines designed for all fitness levels.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-gray-900 p-8 rounded-2xl text-center group hover:bg-gray-800 transition-colors">
            <FaHeartbeat className="text-yellow-400 text-4xl mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Health Focused</h3>
            <p className="text-gray-400 text-sm">
              Programs built around safety, recovery, and long-term wellness.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default wyc 

