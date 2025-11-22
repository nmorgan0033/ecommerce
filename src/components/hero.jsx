import React from 'react'
import hero1 from '../assets/hero1.jpg'
import hero2 from '../assets/ART1.jpg'
import hero3 from '../assets/ART2.jpg'
import hero4 from '../assets/hero3.jpg'
import hero5 from '../assets/bride.mp4'


const hero = () => {
  return (
    <div className="w-full overflow-x-auto snap-x snap-mandatory flex space-x-4 scrollbar-hide">
        <div className="snap-center shrink-0 w-full h-200 bg-red-400 rounded-xl relative">
            <img src={hero1} alt='hero1' className="w-full h-200 rounded-xl relative"></img>
            <h3 className="absolute top-20 left-10 text-3xl font-bold text-white">Welcome to Our Store</h3>
            <p className="absolute top-28 left-10 text-white text-lg">Discover amazing products and deals!</p>
            <button className="absolute top-44 left-10 bg-white text-red-600 font-bold py-2 px-4 rounded-full hover:bg-gray-200">Shop Now</button>
        </div>
        
        <div className="snap-center shrink-0 w-full h-200 bg-red-400 rounded-xl relative">
            <video autoPlay muted loop src={hero5} alt='hero1' className="w-full h-200 rounded-xl relative"></video>
            <h3 className="absolute top-20 left-10 text-3xl font-bold text-white">Welcome to Our <span className='text-cyan-400'>Store.</span></h3>
            <p className="absolute top-28 left-10 text-white text-lg">Discover amazing products and deals!</p>
            <button className="absolute top-44 left-10 bg-white text-red-600 font-bold py-2 px-4 rounded-full hover:bg-gray-200">Shop Now</button>
        </div>
        
        <div className="snap-center shrink-0 w-full h-200 bg-green-400 rounded-xl">
            <img src={hero2} alt='hero3' className="snap-center shrink-0 w-full h-200 rounded-xl"></img>
        </div>

        <div className="snap-center shrink-0 w-full h-200 bg-green-400 rounded-xl">
            <img src={hero3} alt='hero3' className="snap-center shrink-0 w-full h-200 rounded-xl"></img>
        </div>

        <div className="snap-center shrink-0 w-full h-200 bg-green-400 rounded-xl">
            <img src={hero4} alt='hero3' className="snap-center shrink-0 w-full h-200 rounded-xl"></img>
        </div>
    </div>

  )
}

export default hero