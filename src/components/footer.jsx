import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-3">About Us</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem
              totam eveniet adipisci dolor distinctio eius harum, voluptates nam quos
              soluta labore ipsa obcaecati culpa sed vitae consequatur!
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-3">Services</h2>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-red-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-red-600">Help</a></li>
              <li><a href="#" className="hover:text-red-600">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-3">Follow Us</h2>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-red-600">Instagram</a></li>
              <li><a href="#" className="hover:text-red-600">Facebook</a></li>
              <li><a href="#" className="hover:text-red-600">Twitter</a></li>
              <li><a href="#" className="hover:text-red-600">Snapchat</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-3">Newsletter</h2>
            <p className="text-gray-300 text-sm mb-3">Get updates, offers and more.</p>
            <form className="flex items-center">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="px-3 py-2 rounded-l-full outline-none text-gray-800 bg-white text-sm w-full max-w-xs"
              />
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-r-full text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-6 border-t border-white/10 pt-4 text-center text-sm text-white/80">
          © {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  )
}