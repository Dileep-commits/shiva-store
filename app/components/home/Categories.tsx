const categories = [
  { name: "T-Shirts", icon: "👕" },
  { name: "Hoodies", icon: "🧥" },
  { name: "Caps", icon: "🧢" },
  { name: "Mugs", icon: "☕" },
  { name: "Bags", icon: "🎒" },
  { name: "More", icon: "✨" },
];

export default function Categories() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Shop By Category
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-16">
          Choose your favorite product and customize it with your own design.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {categories.map((category) => (
            <div
              key={category.name}
              className="bg-slate-900 border border-gray-800 rounded-3xl p-8 text-center hover:border-blue-500 hover:-translate-y-2 transition duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-5">
                {category.icon}
              </div>

              <h3 className="font-semibold text-lg">
                {category.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}