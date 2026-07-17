import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, User } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 glass top-0">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="text-3xl font-display font-bold text-primary-dark">
            CAKEORA
          </Link>

          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-gray-700 hover:text-primary-dark transition">Home</Link>
            <Link to="/products" className="text-gray-700 hover:text-primary-dark transition">Cakes</Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-dark transition">About</Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/cart" className="relative text-gray-700 hover:text-primary-dark transition">
              <ShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 bg-primary-dark text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Link>
            <Link to="/login" className="text-gray-700 hover:text-primary-dark transition">
              <User size={24} />
            </Link>
            <button className="md:hidden text-gray-700">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
