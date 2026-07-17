import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';

const dummyProducts = [
  {
    _id: "1",
    name: "Classic Chocolate Truffle",
    price: 850,
    category: "Chocolate",
    images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800"]
  },
  {
    _id: "2",
    name: "Pink Pastel Delight",
    price: 1200,
    category: "Birthday",
    images: ["https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&q=80&w=800"]
  },
  {
    _id: "3",
    name: "Elegant White Wedding",
    price: 4500,
    category: "Wedding",
    images: ["https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=800"]
  },
  {
    _id: "4",
    name: "Strawberry Dream",
    price: 950,
    category: "Custom",
    images: ["https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&q=80&w=800"]
  }
];

const categories = [
  { name: "Birthday", icon: "🎈" },
  { name: "Wedding", icon: "💍" },
  { name: "Chocolate", icon: "🍫" },
  { name: "Kids", icon: "🧸" },
  { name: "Custom", icon: "✨" }
];

const Home = () => {
  return (
    <div className="min-h-screen pb-20">
      <HeroSlider />

      {/* Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-gray-800 mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((cat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center p-6 glass rounded-2xl cursor-pointer hover:bg-primary-light transition-colors group">
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</span>
                <span className="font-medium text-gray-700">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cakes Section */}
      <section className="py-20 px-4 bg-primary-light/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-800 mb-4">
                Featured Creations
              </h2>
              <p className="text-gray-600 max-w-xl">
                Discover our meticulously handcrafted cakes that promise not just a treat for the taste buds, but a feast for the eyes.
              </p>
            </div>
            <button className="hidden md:block text-primary-dark font-medium hover:underline">
              View All Cakes →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {dummyProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          
          <button className="md:hidden mt-8 w-full py-4 glass text-primary-dark font-medium rounded-xl">
            View All Cakes
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-6">
              The Art of Baking with Passion
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              At CAKEORA, we believe that every celebration deserves a centerpiece that is as unique as the moment itself. Our master chefs combine traditional techniques with modern aesthetics to create premium, unforgettable experiences.
            </p>
            <ul className="space-y-4 mb-10 text-gray-700 font-medium">
              <li className="flex items-center">✨ Premium Quality Ingredients</li>
              <li className="flex items-center">✨ Handcrafted Cinematic Designs</li>
              <li className="flex items-center">✨ Reliable Custom Delivery</li>
            </ul>
            <button className="px-8 py-4 bg-gray-900 text-white rounded-full font-semibold hover:bg-gray-800 transition shadow-lg">
              Meet Our Chefs
            </button>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl transform -translate-x-10 translate-y-10" />
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745a8027?auto=format&fit=crop&q=80&w=800" 
              alt="Chef working" 
              className="rounded-t-full rounded-b-3xl shadow-2xl relative z-10 object-cover h-[600px] w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
