import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const sections = ["home", "about", "menu", "shop", "review", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Detect active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (!el) return;

        const offsetTop = el.offsetTop - 120;
        const offsetHeight = el.offsetHeight;

        if (window.scrollY >= offsetTop && window.scrollY < offsetTop + offsetHeight) {
          current = section;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // bg-gradient-to-r from-[#030303] via-[#140700] to-[#a83200]
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-black to-orange-950 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">

    {/* Logo */}
<a href="#home" className="flex items-center">
  <img
    src="/images/logo.png"
    alt="MST Coffee Logo"
    className="h-[60px] w-auto object-contain" // Increased height
  />
</a>


        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 font-medium text-lg"> {/* Increased font size */}
          {sections.map(item => (
            <a
              key={item}
              href={`#${item}`}
              className={`
                transition
                ${active === item
                  ? "text-white border-b-2 border-orange-50 pb-1"
                  : "text-orange-600 hover:text-white"}
              `}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </nav>

        {/* Mobile Icon */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black px-6 pb-6">
          <nav className="flex flex-col gap-4 text-lg"> {/* Increased font size */}
            {sections.map(item => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => {
                  setActive(item);
                  setOpen(false);
                }}
                className={`
                  pb-2 border-b border-gray-800 transition
                  ${active === item
                    ? "text-white font-semibold"
                    : "text-orange-600 hover:text-white"}
                `}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
