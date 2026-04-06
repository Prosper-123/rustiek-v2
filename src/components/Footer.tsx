import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/footer-logo.png';

export function Footer() {
  return (
    <footer className="bg-saddle-brown text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div>
            <img src={logo} alt="Rustiek Logo" className="h-14 mb-4" />
            <p className="text-sm leading-relaxed">
              Discover timeless elegance and exceptional comfort at Rustiek. A stay beyond expectations.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="hover:text-white transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/rooms" className="hover:text-white transition">Rooms & Suites</Link></li>
              <li><Link to="/restaurant" className="hover:text-white transition">Fine Dining</Link></li>
              <li><Link to="/bar" className="hover:text-white transition">Rustiek Bar</Link></li>
              <li><Link to="/activities" className="hover:text-white transition">Safari & Activities</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="text-sm space-y-2 leading-relaxed">
              <li>Rustiek Hotel</li>
              <li>PO Box 1106, Kasane, Botswana</li>
              <li>Tel: +267 6240168 / +267 71287788</li>
              <li><a href="mailto:reservations@rustiekhotel.com" className="hover:text-white transition">reservations@rustiekhotel.com</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay in Touch</h3>
            <p className="text-sm mb-4">Sign up for exclusive offers & seasonal promotions.</p>
            <form className="flex flex-col sm:flex-row items-stretch sm:items-center">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 mb-2 sm:mb-0 sm:mr-2 bg-sienna text-sm text-white placeholder-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-saddle-brown w-full sm:w-auto"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-saddle-brown hover:bg-sienna text-sm font-medium rounded-md transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white mt-12 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Rustiek Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
