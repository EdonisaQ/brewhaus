import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); 
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#f8f0e6]/80 backdrop-blur-md border-b border-[#e5d8c9]"
          : "bg-[#f8f0e6] border-b border-[#e5d8c9]"
      }`}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto px-8 py-4">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[#4b2a1a] rounded-full flex items-center justify-center text-[#f8f0e6] font-serif text-lg">
            b
          </div>
          <span className="text-[#4b2a1a] font-serif text-xl font-semibold">
            brewhaus
          </span>
        </Link>
        <ul className="flex space-x-10 text-[#4b2a1a] font-medium">
          <li>
            <Link
              to="/menu"
              className="hover:text-[#7b4a2a] transition-colors"
            >
              Menu
            </Link>
          </li>
          <li>
            <Link
              to="/beans"
              className="hover:text-[#7b4a2a] transition-colors"
            >
              Beans
            </Link>
          </li>
          <li>
            <Link
              to="/our-story"
              className="hover:text-[#7b4a2a] transition-colors"
            >
              Our Story
            </Link>
          </li>
          <li>
            <Link
              to="/visit"
              className="hover:text-[#7b4a2a] transition-colors"
            >
              Visit
            </Link>
          </li>
                 <li>
            <Link
              to="/login"
              className="hover:text-[#7b4a2a] transition-colors"
            >
             Log In
            </Link>
          </li>
        </ul>
        <Link to="/order">
          <button className="bg-[#4b2a1a] text-[#f8f0e6] font-semibold px-6 py-2 rounded-full hover:bg-[#3a2115] transition-colors">
            Order ahead
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

