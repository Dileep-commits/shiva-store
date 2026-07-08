import { FiSearch, FiHeart, FiShoppingCart } from "react-icons/fi";

export default function ActionIcons() {
  return (
    <div className="flex items-center gap-5 text-xl text-white">
      <FiSearch className="cursor-pointer hover:text-blue-500 transition" />
      <FiHeart className="cursor-pointer hover:text-blue-500 transition" />
      <FiShoppingCart className="cursor-pointer hover:text-blue-500 transition" />
    </div>
  );
}