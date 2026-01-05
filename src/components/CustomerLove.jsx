const CustomerLove = () => {
  return (
    <section className="bg-[#FDF4F8] py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm uppercase tracking-widest text-pink-600 font-semibold">
          Customer Love
        </p>

        <h2 className="mt-4 text-4xl font-bold text-gray-900">
          Loved by Real Skin, Real Stories
        </h2>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Aarushi",
              review: "My skin has never felt this hydrated and calm!",
            },
            {
              name: "Riya",
              review: "YUVANA products give me a natural glow without irritation.",
            },
            {
              name: "Neha",
              review: "Finally skincare that suits Indian weather!",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-lg transition"
            >
              <p className="text-gray-600 italic">“{item.review}”</p>
              <p className="mt-6 font-semibold text-gray-900">
                — {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerLove;
