import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Company */}

          <div>

            <h2 className="text-2xl font-bold text-blue-500">
              SHIVA PRINT
            </h2>

            <p className="mt-5 text-gray-400 leading-7">
              Premium custom apparel printing for T-Shirts,
              Hoodies, Caps, Mugs and much more.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Home</li>
              <li>Shop</li>
              <li>Customize</li>
              <li>Portfolio</li>
              <li>Contact</li>

            </ul>

          </div>

          {/* Customer Support */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Support
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Help Center</li>
              <li>Shipping</li>
              <li>Returns</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Follow Us
            </h3>

            <div className="flex gap-5 text-3xl text-blue-500">

              <FaFacebook className="cursor-pointer hover:scale-110 transition" />
              <FaInstagram className="cursor-pointer hover:scale-110 transition" />
              <FaLinkedin className="cursor-pointer hover:scale-110 transition" />
              <FaWhatsapp className="cursor-pointer hover:scale-110 transition" />

            </div>

          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">

          © 2026 SHIVA PRINT. All Rights Reserved.

        </div>

      </div>
    </footer>
  );
}