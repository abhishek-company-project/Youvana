const IngredientSpotlight = () => {
  return (
    <section className="bg-gradient-to-b from-[#FFF] to-[#FDF4F8] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <p className="text-sm uppercase tracking-widest text-purple-600 font-semibold">
            Ingredients
          </p>
          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            Powered by Nature & Science
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { name: "Niacinamide", benefit: "Brightens & smoothens skin" },
            { name: "Hyaluronic Acid", benefit: "Deep hydration & plumpness" },
            { name: "Vitamin C", benefit: "Boosts natural glow" },
            { name: "Aloe Vera", benefit: "Soothes & calms skin" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-6 text-center shadow-md hover:shadow-xl transition"
            >
              <div className="w-20 h-20 mx-auto bg-pink-100 rounded-full flex items-center justify-center text-3xl">
                🌿
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {item.name}
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                {item.benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IngredientSpotlight;
