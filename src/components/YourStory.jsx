const YourStory = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#FDF4F8] to-[#FFF] py-20 px-6 overflow-hidden">
      {/* Decorative Blurs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        
        {/* Left Content */}
        <div>
          <p className="text-sm tracking-widest text-pink-600 font-semibold uppercase">
            Your Story
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Where <span className="text-pink-600">Beauty</span> Meets <br />
            <span className="text-purple-600">Self-Care</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            At <span className="font-semibold text-gray-800">YUVANA</span>, we believe
            beauty is not about perfection — it’s about confidence, care, and glow
            that comes from within. Every product is crafted to celebrate your
            natural skin, your rituals, and your story.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Inspired by modern Indian beauty needs, YUVANA blends clean ingredients,
            gentle formulations, and science-backed skincare — designed to love your
            skin every single day.
          </p>

          <button className="mt-8 inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-7 py-3 rounded-full font-medium shadow-lg transition">
            Discover Our Journey
          </button>
        </div>

        {/* Right Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            {
              title: "Clean Beauty",
              desc: "Vegan, cruelty-free & thoughtfully sourced ingredients.",
              icon: "🌿",
            },
            {
              title: "Glow First",
              desc: "Formulated to enhance your natural radiance.",
              icon: "✨",
            },
            {
              title: "Skin-Loving",
              desc: "Gentle, dermatologically tested for daily care.",
              icon: "💧",
            },
            {
              title: "Made for You",
              desc: "Crafted for Indian skin tones & climates.",
              icon: "🤍",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default YourStory;
