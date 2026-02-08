import React from 'react'

const Contact = () => {
  return (
    <section
      id="Contact"
      className="bg-black text-white py-20"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            Contact <span className="text-yellow-400">Us</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Have questions? Ready to start your fitness journey?  
            Send us a message and we’ll get back to you.
          </p>
        </div>

        {/* Form */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            className="md:col-span-2 bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400"
          />

          <button
            type="submit"
            className="md:col-span-2 bg-yellow-500 text-black font-bold py-3 rounded-full hover:bg-yellow-600 transition-colors"
          >
            Send Message
          </button>

        </form>
      </div>
    </section>
  )
}

export default Contact
