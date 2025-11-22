// AboutWithFeaturesVideo.jsx
import videoBg from '../assets/image.png';
import vidBg from '../assets/hero2.mp4';

export default function AboutWithFeaturesVideo() {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden">
      {/* Video background */}
      <video
        src={vidBg} 
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/40 z-0" aria-hidden="true"></div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center z-10">
        {/* Image */}
        <div className="w-full">
          <video
            src={videoBg}
            autoPlay
            loop
            muted
            className="rounded-xl shadow-lg object-cover w-full h-full"
          />
        </div>
        {/* Text content */}
        <div className="space-y-6 md:space-y-8 text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Crafting Experiences That Matter
          </h2>
          <p className="text-lg md:text-xl leading-relaxed">
            At <span className="font-semibold text-blue-400">Our Company</span>, 
            we believe that every interaction counts. Our mission is to create 
            meaningful experiences that delight our customers while driving innovation.
          </p>
          <p className="text-lg md:text-xl leading-relaxed">
            Our team blends creativity and technology to deliver solutions that are 
            both elegant and practical. Transparency, quality, and excellence guide 
            every step of our journey.
          </p>
          <a
            href="#"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Discover More
          </a>
        </div>
      </div>

      {/* Features Grid */}
      <div className="mt-20 max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-4 relative z-10">
        {[
          {
            title: "Fast Performance",
            description: "Lightning-fast load times and optimized experience for your users.",
            icon: "⚡",
          },
          {
            title: "Secure Platform",
            description: "Built with modern security practices to protect your data.",
            icon: "🔒",
          },
          {
            title: "24/7 Support",
            description: "Always available support to assist you when you need it.",
            icon: "💬",
          },
          {
            title: "Scalable Solutions",
            description: "Our services grow with your business seamlessly.",
            icon: "📈",
          },
        ].map((feature, idx) => (
          <div
            key={idx}
            className="bg-white/80 backdrop-blur-md rounded-2xl p-6 text-center shadow-lg transform hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">{feature.title}</h3>
            <p className="text-gray-700">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
