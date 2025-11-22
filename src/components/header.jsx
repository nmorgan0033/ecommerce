import React from 'react';
import user from '../assets/user.png';

// HEADER WITH PURE TAILWIND HAMBURGER (NO JS, NO STATE)
export default function Header() {
  return (
    <header className="p-4 bg-white shadow-md relative z-50">
      {/* HIDDEN CHECKBOX — controls hamburger state */}
      <input id="menu_toggle" type="checkbox" className="peer sr-only" />

      <div className="flex justify-between items-center">
        {/* LOGO */}
        <h1 className="text-2xl font-bold text-gray-800">My E-commerce Site</h1>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="text-gray-600 hover:text-red-600">Home</a>
          <div className="relative group">
            <a href="#" className="text-gray-600 hover:text-red-600">Shop</a>
            {/* Dropdown Menu */}
            <div className="absolute">
                        {/* Mega Menu Modal */}
                        <div className="
                        absolute left-1/2 -translate-x-1/2 top-full 
                        w-[900px] 
                        bg-white shadow-xl rounded-xl border 
                        opacity-0 invisible 
                        group-hover:opacity-100 group-hover:visible 
                        transition duration-200
                        p-10 mt-3 z-50
                        ">
                        <div className="grid grid-cols-4 gap-10">

                            {/* Column 1 */}
                            <div>
                            <h3 className="font-semibold mb-4">Clothing</h3>
                            <ul className="space-y-3 text-gray-600">
                                <li className="hover:text-black cursor-pointer">Tops</li>
                                <li className="hover:text-black cursor-pointer">Pants</li>
                                <li className="hover:text-black cursor-pointer">Sweaters</li>
                                <li className="hover:text-black cursor-pointer">T-Shirts</li>
                                <li className="hover:text-black cursor-pointer">Jackets</li>
                                <li className="hover:text-black cursor-pointer">Activewear</li>
                                <li className="hover:text-black cursor-pointer">Browse All</li>
                            </ul>
                            </div>

                            {/* Column 2 */}
                            <div>
                            <h3 className="font-semibold mb-4">Accessories</h3>
                            <ul className="space-y-3 text-gray-600">
                                <li className="hover:text-black cursor-pointer">Watches</li>
                                <li className="hover:text-black cursor-pointer">Wallets</li>
                                <li className="hover:text-black cursor-pointer">Bags</li>
                                <li className="hover:text-black cursor-pointer">Sunglasses</li>
                                <li className="hover:text-black cursor-pointer">Hats</li>
                                <li className="hover:text-black cursor-pointer">Belts</li>
                            </ul>
                            </div>

                            {/* Column 3 */}
                            <div>
                            <h3 className="font-semibold mb-4">Brands</h3>
                            <ul className="space-y-3 text-gray-600">
                                <li className="hover:text-black cursor-pointer">Re-Arranged</li>
                                <li className="hover:text-black cursor-pointer">Counterfeit</li>
                                <li className="hover:text-black cursor-pointer">Full Nelson</li>
                                <li className="hover:text-black cursor-pointer">My Way</li>
                            </ul>
                            </div>

                            {/* Column 4 — IMAGES */}
                            <div className="flex flex-col gap-5">
                            <div className="rounded-xl overflow-hidden border">
                                <img
                                src="https://picsum.photos/400/300/?random=2"
                                alt="New Arrivals"
                                className="w-full h-40 object-cover"
                                />
                                <div className="p-3">
                                <p className="font-medium">New Arrivals</p>
                                <p className="text-sm text-gray-500 -mt-1">Shop now</p>
                                </div>
                            </div>

                            <div className="rounded-xl overflow-hidden border">
                                <img
                                src="https://picsum.photos/400/300/?random=1"
                                alt="Artwork Tees"
                                className="w-full h-40 object-cover"
                                />
                                <div className="p-3">
                                <p className="font-medium">Artwork Tees</p>
                                <p className="text-sm text-gray-500 -mt-1">Shop now</p>
                                </div>
                            </div>
                            </div>
                        </div>
                        </div>
            </div>

          </div>
          
          <a href="#" className="text-gray-600 hover:text-red-600">About</a>
          <a href="#" className="text-gray-600 hover:text-red-600">Contact</a>
        </nav>

        {/* SEARCH + USER (DESKTOP) */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex px-4 py-2 rounded-full border border-gray-500 overflow-hidden max-w-md">
            <input type="text" placeholder="Search Something..." className="w-full outline-none bg-transparent text-gray-600 text-sm" />
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.904 192.904" width="16px" className="fill-gray-600"><path d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z"/></svg>
          </div>

          {/* USER DROPDOWN */}
          <div className="relative group">
            <button className="py-2 px-4 rounded-full"><img src={user} alt="user" className="w-6 h-6" /></button>
            <div className="absolute right-0 scale-0 group-hover:scale-100 transition-transform duration-200 origin-top bg-white shadow-lg rounded-lg mt-2 w-48 border">
              <ul className="py-2">
                <li><a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Profile</a></li>
                <li><a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Orders</a></li>
                <li><a href="#" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Logout</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <label htmlFor="menu_toggle" className="md:hidden cursor-pointer flex flex-col gap-1">
          <span className="h-0.5 w-6 bg-black transition-all peer-checked:rotate-45 peer-checked:translate-y-1.5"></span>
          <span className="h-0.5 w-6 bg-black transition-all peer-checked:scale-0"></span>
          <span className="h-0.5 w-6 bg-black transition-all peer-checked:-rotate-45 peer-checked:-translate-y-1.5"></span>
        </label>
      </div>

      {/* MOBILE SLIDE-IN MENU */}
      <div className="fixed top-0 left-0 h-full w-64 bg-white shadow-xl transform -translate-x-full peer-checked:translate-x-0 transition-all z-40 p-6 md:hidden">
        <h2 className="text-xl font-semibold mb-6">Menu</h2>

        <nav className="flex flex-col space-y-4">
          <a href="#" className="text-gray-600 hover:text-red-600">Home</a>
          <a href="#" className="text-gray-600 hover:text-red-600">Shop</a>
          <a href="#" className="text-gray-600 hover:text-red-600">About</a>
          <a href="#" className="text-gray-600 hover:text-red-600">Contact</a>
        </nav>

        {/* SEARCH (MOBILE) */}
        <div className="mt-6">
          <div className="flex px-4 py-2 rounded-full border border-gray-500 overflow-hidden w-full">
            <input type="text" placeholder="Search Something..." className="w-full outline-none bg-transparent text-gray-600 text-sm" />
          </div>
        </div>

        {/* USER (MOBILE) */}
        <div className="mt-6">
          <a href="#" className="block py-2 text-gray-600 hover:bg-gray-100 rounded">Profile</a>
          <a href="#" className="block py-2 text-gray-600 hover:bg-gray-100 rounded">Orders</a>
          <a href="#" className="block py-2 text-gray-600 hover:bg-gray-100 rounded">Logout</a>
        </div>
      </div>

      {/* BACKDROP WHEN MENU OPEN */}
      <label
        htmlFor="menu_toggle"
        className="fixed inset-0 bg-black/40 opacity-0 peer-checked:opacity-100 pointer-events-none peer-checked:pointer-events-auto transition md:hidden"
      ></label>
    </header>
  );
}
