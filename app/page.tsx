import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import Categories from "./components/home/Categories";
import FeaturedProducts from "./components/home/FeaturedProducts";
import WhyChooseUs from "./components/home/WhyChooseUs";
import HowItWorks from "./components/home/HowItWorks";
import Footer from "./components/layout/Footer";


export default function Home() {
return (
  <>
    <Navbar />

    <main className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">
      <section className="max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center justify-between">

        {/* Left Side */}
        <div className="max-w-2xl">

          <span className="inline-block px-4 py-2 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500 mb-6">
            Premium Custom Apparel Printing
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Design Your Own
            <span className="block text-blue-500">
              T-Shirts & Hoodies
            </span>
          </h1>

          <p className="mt-8 text-lg text-gray-400 leading-8">
            Create unique custom apparel with your own logo, artwork,
            photos, or text. Premium quality printing with fast delivery
            across India.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 transition font-semibold">
              Start Designing
            </button>

            <button className="px-8 py-4 rounded-full border border-gray-700 hover:bg-white hover:text-black transition font-semibold">
              Shop Collection
            </button>

          </div>

        </div>

        {/* Right Side */}

        <div className="mt-20 lg:mt-0">

          <div className="w-[420px] h-[420px] rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 blur-3xl opacity-30 absolute"></div>

          <div className="relative w-[360px] h-[420px] rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 flex items-center justify-center shadow-2xl">

            <div className="text-center">

              <h2 className="text-3xl font-bold">
                T-Shirt Preview
              </h2>

              <p className="mt-4 text-gray-400">
                Product Mockup
              </p>

            </div>

          </div>

        </div>

      </section>
    </main>
  </>
);;
}