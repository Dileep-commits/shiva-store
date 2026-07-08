const products = [
  {
    name: "Classic Black T-Shirt",
    price: "₹499",
    image: "👕",
  },
  {
    name: "Premium Hoodie",
    price: "₹999",
    image: "🧥",
  },
  {
    name: "Custom Coffee Mug",
    price: "₹299",
    image: "☕",
  },
  {
    name: "Baseball Cap",
    price: "₹399",
    image: "🧢",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-slate-950 text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Featured Products
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-16">
          Explore our best-selling custom printed products.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (
            <div
              key={product.name}
              className="rounded-3xl bg-slate-900 border border-gray-800 overflow-hidden hover:-translate-y-2 hover:border-blue-500 transition duration-300"
            >

              <div className="h-60 flex items-center justify-center text-8xl bg-slate-800">
                {product.image}
              </div>

              <div className="p-6">

                <h3 className="text-xl font-semibold">
                  {product.name}
                </h3>

                <p className="text-blue-500 text-2xl font-bold mt-3">
                  {product.price}
                </p>

                <button className="w-full mt-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 transition">
                  View Product
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}