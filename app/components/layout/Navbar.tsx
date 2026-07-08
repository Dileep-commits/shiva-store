import Logo from "./Logo";
import NavLinks from "./NavLinks";
import ActionIcons from "./ActionIcons";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Logo />

        <NavLinks />

        <div className="flex items-center gap-6">
          <ActionIcons />

          <button className="px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition font-medium">
            Login
          </button>
        </div>

      </div>
    </header>
  );
}