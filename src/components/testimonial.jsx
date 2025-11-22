// PremiumTestimonialSlider.jsx
export default function PremiumTestimonialSlider() {
  const testimonials = [
    {
      name: "Alice Johnson",
      role: "CEO, TechCorp",
      text: "This company transformed our business. The team is professional, creative, and reliable.",
      avatar: "https://i.pravatar.cc/100?img=32",
    },
    {
      name: "Mark Stevens",
      role: "Founder, StartupX",
      text: "Exceptional service and support! Highly recommend them for innovative solutions.",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
    {
      name: "Sarah Lee",
      role: "Product Manager, Innovatech",
      text: "Their attention to detail and dedication to quality is unmatched.",
      avatar: "https://i.pravatar.cc/100?img=54",
    },
    {
      name: "John Doe",
      role: "CTO, NextGen Solutions",
      text: "A wonderful experience from start to finish. Truly a top-notch team.",
      avatar: "https://i.pravatar.cc/100?img=8",
    },
    {
      name: "Emma Williams",
      role: "Designer, Creativa",
      text: "The creativity and professionalism blew us away. Highly recommended!",
      avatar: "https://i.pravatar.cc/100?img=65",
    },
  ];

  return (
    <section className="bg-gray-50 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
          What Our Clients Say
        </h2>
        <p className="text-gray-600 text-lg">
          Hear from some of the amazing people we've had the pleasure of working with.
        </p>
      </div>

      {/* Horizontal scrollable container with snap */}
      <div className="flex overflow-x-auto space-x-6 snap-x snap-mandatory scrollbar-hide">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="flex-none w-72 sm:w-80 md:w-96 bg-white rounded-2xl p-6 shadow-lg snap-center hover:scale-105 transform transition-transform duration-500"
          >
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{t.name}</h3>
                <p className="text-gray-500 text-sm">{t.role}</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">{t.text}</p>
          </div>
        ))}
      </div>

      {/* Optional: navigation hint */}
      <p className="mt-6 text-center text-gray-400 text-sm">
        Swipe horizontally to see more testimonials
      </p>
    </section>
  );
}
