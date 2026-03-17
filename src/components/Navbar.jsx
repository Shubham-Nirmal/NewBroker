import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            Pune<span className="text-yellow-500">Broker</span>
          </h1>
          <p className="text-[10px] text-gray-500 tracking-widest">
            LUXURY REAL ESTATE
          </p>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/services">Services</Link>
          <Link to="/why-us">Why Us</Link>
          <Link to="/projects">Projects</Link>
        </div>

        {/* Contact Button (Desktop) */}
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition">
              📞 Contact Us
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col space-y-4 text-gray-700 font-medium">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/properties" onClick={() => setMenuOpen(false)}>Properties</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/why-us" onClick={() => setMenuOpen(false)}>Why Us</Link>
          <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            <button className="bg-black text-white px-5 py-2 rounded-lg w-full">
              📞 Contact Us
            </button>
          </Link>
        </div>
      )}

    </nav>
  );
}

export default Navbar;