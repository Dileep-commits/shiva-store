export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center justify-between gap-20">

        {/* Left Side */}
        <div className="max-w-2xl">

          <span className="inline-block px-5 py-2 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500 mb-8">
            🚀 Premium Custom Apparel Printing
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Design Your Own
            <span className="block text-blue-500">
              T-Shirts & Hoodies
            </span>
          </h1>

          <p className="mt-8 text-lg text-gray-400 leading-8 max-w-xl">
            Create premium custom T-Shirts, Hoodies, Caps, Mugs and more.
            Upload your own artwork, logo, photos or text and we'll print
            them with professional quality and fast delivery.
          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold shadow-lg">
              Start Designing
            </button>

            <button className="px-8 py-4 rounded-full border border-gray-700 hover:bg-white hover:text-black transition font-semibold">
              Shop Collection
            </button>

          </div>

          {/* Statistics */}

          <div className="mt-14 grid grid-cols-3 gap-8">

            <div>
              <h2 className="text-3xl font-bold text-blue-500">
                10K+
              </h2>

              <p className="mt-2 text-gray-400">
                Happy Customers
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-500">
                25K+
              </h2>

              <p className="mt-2 text-gray-400">
                Products Printed
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-500">
                24 Hrs
              </h2>

              <p className="mt-2 text-gray-400">
                Fast Dispatch
              </p>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="relative flex justify-center items-center">

          {/* Glow Effect */}

          <div className="absolute w-96 h-96 rounded-full bg-blue-600 blur-[120px] opacity-25"></div>

          {/* Mockup Card */}

          <div className="relative w-[380px] h-[460px] rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-gray-700 shadow-2xl flex flex-col items-center justify-center">

            <div className="text-center">

              <div className="text-8xl mb-6">
                👕
              </div>

              <h2 className="text-4xl font-bold">
                Custom T-Shirt
              </h2>

              <p className="mt-4 text-gray-400">
                Live Product Preview
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}