import { Sparkles, Heart, Droplet, Leaf } from "lucide-react";

export default function CosmeticLanding() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-50 via-purple-50 to-white px-6 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-pink-500 font-semibold mb-3">YOUR STORY</p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Where <span className="text-pink-500">Beauty</span> Meets <br />
              <span className="text-purple-600">Self-Care</span>
            </h1>
            <p className="mt-6 text-gray-600 max-w-xl">
              At YUVANA, beauty is about confidence, care, and glow from within.
              Our skincare is crafted to celebrate your natural skin and rituals.
            </p>
            <button className="mt-8 px-8 py-4 bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-lg transition">
              Discover Our Journey
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Feature icon={<Leaf />} title="Clean Beauty" desc="Vegan, cruelty-free & thoughtfully sourced." />
            <Feature icon={<Sparkles />} title="Glow First" desc="Enhances your natural radiance." />
            <Feature icon={<Droplet />} title="Skin-Loving" desc="Gentle & dermatologically tested." />
            <Feature icon={<Heart />} title="Made for You" desc="For Indian skin tones & climates." />
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Special Offers</h2>
          <p className="text-gray-500 mb-12">Glow more, spend less ✨</p>

          <div className="grid md:grid-cols-3 gap-8">
            <OfferCard title="Flat 20% Off" desc="On all skincare products" />
            <OfferCard title="Buy 1 Get 1" desc="On selected serums" />
            <OfferCard title="Free Shipping" desc="Orders above ₹999" />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Our Bestsellers</h2>
          <p className="text-gray-500 mb-12">Loved by thousands 💖</p>

          <div className="grid md:grid-cols-3 gap-8">
            <PriceCard name="Glow Serum" price="₹799" />
            <PriceCard name="Hydrating Cream" price="₹999" highlight />
            <PriceCard name="Gentle Cleanser" price="₹599" />
          </div>
        </div>
      </section>

      {/* Footer */}
     
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <div className="text-pink-500 mb-4">{icon}</div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  );
}

function OfferCard({ title, desc }) {
  return (
    <div className="bg-pink-50 rounded-2xl p-8 shadow-sm">
      <h3 className="text-xl font-bold text-pink-600 mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

function PriceCard({ name, price, highlight }) {
  return (
    <div className={`rounded-2xl p-8 shadow-lg ${highlight ? "bg-pink-500 text-white scale-105" : "bg-white"}`}>
      <h3 className="text-xl font-bold mb-4">{name}</h3>
      <p className="text-3xl font-extrabold mb-6">{price}</p>
      <button className={`px-6 py-3 rounded-full ${highlight ? "bg-white text-pink-500" : "bg-pink-500 text-white"}`}>
        Buy Now
      </button>
    </div>
  );
}
