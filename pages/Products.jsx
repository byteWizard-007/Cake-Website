import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal } from 'lucide-react';

const dummyProducts = [
  { _id: "1", name: "Classic Chocolate Truffle", price: 850, category: "Chocolate", images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800"] },
  { _id: "2", name: "Pink Pastel Delight", price: 1200, category: "Birthday", images: ["https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&q=80&w=800"] },
  { _id: "3", name: "Elegant White Wedding", price: 4500, category: "Wedding", images: ["https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=800"] },
  { _id: "4", name: "Strawberry Dream", price: 950, category: "Custom", images: ["https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&q=80&w=800"] },
  { _id: "5", name: "Velvet Red Heart", price: 1100, category: "Birthday", images: ["https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&q=80&w=800"] },
  { _id: "6", name: "Mango Mania", price: 750, category: "Custom", images: ["https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800"] },
  { _id: "7", name: "Blueberry Bliss", price: 900, category: "Chocolate", images: ["https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&q=80&w=800"] },
  { _id: "8", name: "Rainbow Fun", price: 1500, category: "Kids", images: ["https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800"] },
];

const categories = ["All", "Birthday", "Wedding", "Chocolate", "Kids", "Custom"];

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(5000);

  const filteredProducts = dummyProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesPrice = product.price <= priceRange;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen py-10 px-4 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-4">Our Cake Collection</h1>
        <p className="text-gray-600">Browse through our premium selection of handcrafted cakes.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 glass p-6 rounded-2xl h-fit sticky top-24">
          <div className="flex items-center gap-2 mb-6 font-bold text-gray-800">
            <SlidersHorizontal size={20} />
            <span>Filters</span>
          </div>

          <div className="mb-8">
            <h4 className="font-semibold text-gray-700 mb-4">Category</h4>
            <div className="space-y-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === cat 
                    ? "bg-primary text-white" 
                    : "hover:bg-primary-light text-gray-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-4">Max Price: ₹{priceRange}</h4>
            <input 
              type="range" 
              min="500" 
              max="5000" 
              step="100"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for cakes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 glass rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg"
            />
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass rounded-3xl">
              <p className="text-xl text-gray-500">No cakes found matching your criteria.</p>
              <button 
                onClick={() => {setSearchTerm(""); setSelectedCategory("All"); setPriceRange(5000);}}
                className="mt-4 text-primary-dark font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
