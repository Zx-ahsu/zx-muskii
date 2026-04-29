import { Link } from "react-router-dom";
import { ShoppingCart, Coffee, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-coffee-950 text-coffee-100 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Coffee className="w-8 h-8 text-coffee-400 group-hover:text-coffee-300 transition-colors" />
            <span className="text-xl font-serif font-bold tracking-wide">
              Bean & Brew
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-coffee-200 hover:text-white transition-colors font-medium"
            >
              Shop
            </Link>
            <a
              href="#about"
              className="text-coffee-200 hover:text-white transition-colors font-medium"
            >
              About
            </a>
            <Link to="/cart" className="relative group">
              <ShoppingCart className="w-6 h-6 text-coffee-200 group-hover:text-white transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-coffee-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile nav toggle */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-coffee-200" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-coffee-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? (
                <X className="w-6 h-6 text-coffee-200" />
              ) : (
                <Menu className="w-6 h-6 text-coffee-200" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 text-coffee-200 hover:text-white hover:bg-coffee-900 rounded-lg transition-colors"
            >
              Shop
            </Link>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 text-coffee-200 hover:text-white hover:bg-coffee-900 rounded-lg transition-colors"
            >
              About
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
