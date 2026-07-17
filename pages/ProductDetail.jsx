import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, MessageCircle, Star, Truck, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const dummyProducts = [
  { 
    _id: "1", 
    name: "Classic Chocolate Truffle", 
    price: 850, 
    category: "Chocolate", 
    description: "Indulge in the rich, velvety taste of our Classic Chocolate Truffle. Made with premium Belgian chocolate and fresh cream, this cake is a chocolate lover's dream. Perfect for any occasion that calls for a touch of decadence.",
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=800"
    ],
    flavors: ["Standard Chocolate", "Dark Chocolate", "Milk Chocolate"],
    weights: ["0.5kg", "1kg", "2kg"]
  },
  // Add more if needed, but for now we'll match by ID
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = dummyProducts.find(p => p._id === id) || dummyProducts[0]; // Fallback to first for demo

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedWeight, setSelectedWeight] = useState(product.weights[0]);
  const [selectedFlavor, setSelectedFlavor] = useState(product.flavors[0]);
  const [cakeMessage, setCakeMessage] = useState("");

  const handleWhatsAppOrder = () => {
    const phoneNumber = "911234567890"; // Replace with your number
    const message = `Hi, I want to order:
Cake: ${product.name}
Weight: ${selectedWeight}
Flavor: ${selectedFlavor}
Message: ${cakeMessage || "None"}
Price: ₹${product.price}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen py-10 px-4 max-w-7xl mx-auto">
      <Link to="/products" className="inline-flex items-center text-primary-dark hover:underline mb-8 gap-2 font-medium">
        <ChevronLeft size={20} />
        Back to Cakes
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery Section */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-3xl overflow-hidden glass shadow-2xl"
          >
            <img 
              src={selectedImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`aspect-square rounded-xl overflow-hidden glass border-2 transition-all ${
                  selectedImage === img ? "border-primary" : "border-transparent opacity-70"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-primary/10 text-primary-dark px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center text-yellow-500 gap-1 ml-auto">
                <Star size={18} fill="currentColor" />
                <span className="font-bold text-gray-800">4.9</span>
                <span className="text-gray-400 text-sm font-normal">(120+ reviews)</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-primary-dark">₹{product.price}</p>
          </div>

          <p className="text-gray-600 leading-relaxed text-lg">
            {product.description}
          </p>

          <div className="space-y-6 pt-4">
            {/* Weight Selection */}
            <div>
              <label className="block text-gray-800 font-bold mb-3">Select Weight</label>
              <div className="flex gap-3">
                {product.weights.map(w => (
                  <button 
                    key={w}
                    onClick={() => setSelectedWeight(w)}
                    className={`px-6 py-3 rounded-xl font-medium glass transition-all ${
                      selectedWeight === w ? "bg-primary text-white" : "hover:bg-primary-light text-gray-700"
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* Flavor Selection */}
            <div>
              <label className="block text-gray-800 font-bold mb-3">Choose Flavor</label>
              <select 
                value={selectedFlavor}
                onChange={(e) => setSelectedFlavor(e.target.value)}
                className="w-full p-4 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium"
              >
                {product.flavors.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            {/* Message on Cake */}
            <div>
              <label className="block text-gray-800 font-bold mb-3">Message on Cake (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g., Happy Birthday John"
                value={cakeMessage}
                onChange={(e) => setCakeMessage(e.target.value)}
                className="w-full p-4 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={handleWhatsAppOrder}
                className="flex-1 bg-green-500 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-green-600 transition-all shadow-xl shadow-green-500/20 active:scale-95"
              >
                <MessageCircle size={24} />
                ORDER ON WHATSAPP
              </button>
              <button className="px-8 py-5 glass border-2 border-primary/20 text-primary-dark font-bold rounded-2xl hover:bg-primary hover:text-white transition-all active:scale-95">
                ADD TO CART
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-3 text-gray-600">
              <Truck size={24} className="text-primary" />
              <span className="text-sm font-medium">Fast Delivery</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <ShieldCheck size={24} className="text-primary" />
              <span className="text-sm font-medium">100% Hygienic</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Clock size={24} className="text-primary" />
              <span className="text-sm font-medium">Fresh Baked</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
