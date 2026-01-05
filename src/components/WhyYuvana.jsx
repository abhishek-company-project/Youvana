const WhyYuvana = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        <div>
          <p className="text-sm uppercase tracking-widest text-pink-600 font-semibold">
            Why YUVANA
          </p>

          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            Skincare That Truly Understands You
          </h2>

          <ul className="mt-8 space-y-4 text-gray-600">
            <li>✔ Vegan & cruelty-free formulations</li>
            <li>✔ Designed for Indian skin & climate</li>
            <li>✔ Dermatologically tested</li>
            <li>✔ Clean, conscious, and effective</li>
          </ul>

          <button className="mt-10 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full shadow-lg transition">
            Explore Products
          </button>
        </div>

        <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl h-96 flex items-center justify-center text-6xl">
          🧴
        </div>

      </div>
    </section>
  );
};

export default WhyYuvana;
