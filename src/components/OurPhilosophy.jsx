const OurPhilosophy = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm uppercase tracking-widest text-pink-600 font-semibold">
          Our Philosophy
        </p>

        <h2 className="mt-4 text-4xl font-bold text-gray-900">
          Gentle. Honest. Effective.
        </h2>

        <p className="mt-6 max-w-3xl mx-auto text-gray-600 leading-relaxed">
          We believe skincare should feel like self-care — simple, honest, and
          effective. Every YUVANA product is created with intention, blending
          modern science with nature’s wisdom to nurture your skin without
          compromise.
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Minimal Formulas",
              desc: "Only what your skin truly needs — nothing extra.",
              icon: "🧪",
            },
            {
              title: "Skin Respect",
              desc: "No harsh chemicals, ever.",
              icon: "🌸",
            },
            {
              title: "Visible Results",
              desc: "Glow you can see, feel, and trust.",
              icon: "✨",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#FDF4F8] rounded-3xl p-8 shadow-sm hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurPhilosophy;
