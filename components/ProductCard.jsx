import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-2xl overflow-hidden group cursor-pointer"
    >
      <Link to={`/product/${product._id}`}>
        <div className="relative h-64 overflow-hidden">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-primary-dark">
            {product.category}
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-display font-semibold text-gray-800 mb-2 truncate">
            {product.name}
          </h3>
          <div className="flex justify-between items-center mt-4">
            <span className="text-2xl font-bold text-primary-dark">
              ₹{product.price}
            </span>
            <button className="bg-primary/10 text-primary-dark hover:bg-primary hover:text-white px-4 py-2 rounded-full font-medium transition-colors">
              View Details
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
