import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import rustiek from '../assets/rustiek-logo.png';

const navItems = [
  { path: '/rooms', label: 'Rooms' },
  { path: '/book-now', label: 'Book Now' },
  { path: '/packages', label: 'Packages' },
  { path: '/bar', label: 'Bar' },
  { path: '/restaurant', label: 'Restaurant' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/activities', label: 'Activities' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-lg shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px:8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img src={rustiek} alt="Rustiek Logo" className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium tracking-wide transition-all duration-200 px-2 py-1 rounded-md ${
                  location.pathname === item.path
                    ? 'text-saddle-brown border-b-2 border-saddle-brown'
                    : 'text-sienna hover:text-saddle-brown hover:bg-saddle-brown/10'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-sienna hover:text-saddle-brown"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-inner">
          <div className="px-4 pt-4 pb-3 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded-md text-base font-medium transition-all duration-150 ${
                  location.pathname === item.path
                    ? 'bg-saddle-brown/10 text-saddle-brown'
                    : 'text-sienna hover:bg-saddle-brown/10 hover:text-saddle-brown'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}