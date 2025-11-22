
import React from "react";

const images = [
  "https://picsum.photos/500/300?1",
  "https://picsum.photos/500/300?2",
  "https://picsum.photos/500/300?3",
  "https://picsum.photos/500/300?4",
  "https://picsum.photos/500/300?5",
  "https://picsum.photos/500/300?6",
];

export default function CardCarousel() {
  return (
    <div className="w-full py-10">
      <h2 className="text-black text-2xl text-center font-semibold px-4 mb-4">
        Latest Product
      </h2>

      {/* Carousel */}
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-6 px-4 w-max">
          {images.map((img, i) => (
            <div
              key={i}
              className="bg-white border border-white/10 rounded-2xl w-[85vw] sm:w-[360px] flex-shrink-0 shadow-xl p-4"
            >
              {/* Top Image */}
              <img
                src={img}
                alt="Property"
                className="rounded-xl w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="mt-4">
                <p className="text-gray-400 text-sm">Entire house</p>
                <h3 className="text-black text-xl font-bold">
                  Beach House on Lake Huron
                </h3>

                <div className="flex items-center gap-2 mt-1 text-sm">
                  <span className="text-pink-500 text-lg">★</span>
                  <span className="text-black">2.66</span>
                  <span className="text-gray-400">(128 reviews)</span>
                  <span className="text-gray-500">·</span>
                  <span className="text-pink-400">Bayfield, ON</span>
                </div>

                <p className="text-gray-400 mt-3 text-sm">
                  This sunny and spacious room is for those traveling light and
                  looking for a comfy and cozy place to lay their head for a night...
                </p>

                <button className="mt-4 bg-pink-500 hover:bg-pink-600 text-white font-semibold px-4 py-2 rounded-xl">
                  Check availability
                </button>

                <p className="mt-3 text-pink-400 cursor-pointer text-sm">
                  Show more
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
