const links = [
  "Home",
  "Shop",
  "Customize",
  "Portfolio",
  "About",
  "Contact",
];

export default function NavLinks() {
  return (
    <div className="hidden lg:flex items-center gap-8">
      {links.map((link) => (
        <a
          key={link}
          href="#"
          className="font-medium text-gray-300 hover:text-blue-500 transition"
        >
          {link}
        </a>
      ))}
    </div>
  );
}