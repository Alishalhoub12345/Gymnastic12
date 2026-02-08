import React from 'react'
import { FaStar } from 'react-icons/fa'

const Opinions = () => {
  return (
    <section
      id="opinions"
      className="bg-black text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            What Our <span className="text-yellow-400">Members Say</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real results, real stories. Hear from people who transformed their lives with Fitlife Gym.
          </p>
        </div>

        {/* Opinions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Opinion Card */}
          <div className="bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <div className="flex gap-1 mb-4 text-yellow-400">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <p className="text-gray-300 mb-6">
              “Fitlife Gym completely changed my lifestyle. The trainers are amazing and the atmosphere is motivating.”
            </p>
            <div>
              <h4 className="font-bold text-lg">Sarah M.</h4>
              <span className="text-sm text-gray-400">Member</span>
            </div>
          </div>

          {/* Opinion Card */}
          <div className="bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <div className="flex gap-1 mb-4 text-yellow-400">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <p className="text-gray-300 mb-6">
              “The best gym experience I’ve ever had. Clean equipment, professional coaches, and real results.”
            </p>
            <div>
              <h4 className="font-bold text-lg">James K.</h4>
              <span className="text-sm text-gray-400">Athlete</span>
            </div>
          </div>

          {/* Opinion Card */}
          <div className="bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <div className="flex gap-1 mb-4 text-yellow-400">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <p className="text-gray-300 mb-6">
              “Amazing community and top-tier equipment. I finally enjoy going to the gym.”
            </p>
            <div>
              <h4 className="font-bold text-lg">Lina A.</h4>
              <span className="text-sm text-gray-400">Client</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Opinions
