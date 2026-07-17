import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-light/50 pt-16 pb-8 border-t border-white/40 glass rounded-t-[3rem] mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-3xl font-display font-bold text-primary-dark mb-4">CAKEORA</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Crafting sweet memories with premium, handcrafted cakes for every special occasion.
            </p>
            <div className="flex space-x-4 text-primary-dark">
              <a href="#" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-gray-600 hover:text-primary transition-colors">All Cakes</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4 uppercase tracking-wider text-sm">Categories</h4>
            <ul className="space-y-3">
              <li><Link to="/products?cat=wedding" className="text-gray-600 hover:text-primary transition-colors">Wedding Cakes</Link></li>
              <li><Link to="/products?cat=birthday" className="text-gray-600 hover:text-primary transition-colors">Birthday Cakes</Link></li>
              <li><Link to="/products?cat=custom" className="text-gray-600 hover:text-primary transition-colors">Custom Designs</Link></li>
              <li><Link to="/products?cat=kids" className="text-gray-600 hover:text-primary transition-colors">Kids Special</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-4 uppercase tracking-wider text-sm">Order on WhatsApp</h4>
            <p className="text-gray-600 mb-4 text-sm">
              Skip the queue! Order directly via WhatsApp and discuss custom requirements with our chefs.
            </p>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-full font-medium hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30"
            >
              <MessageCircle size={20} />
              <span>Chat with Us</span>
            </a>
          </div>

        </div>
        
        <div className="pt-8 border-t border-gray-300/50 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} CAKEORA Premium Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
