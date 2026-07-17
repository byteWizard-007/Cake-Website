import { useState } from 'react';
import { LayoutDashboard, ShoppingBag, Plus, Edit, Trash2, Image as ImageIcon, CheckCircle, Package, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  // Mock Data
  const stats = [
    { label: "Total Orders", value: "142", icon: CheckCircle, color: "text-green-500" },
    { label: "Total Products", value: "24", icon: Package, color: "text-blue-500" },
    { label: "Total Users", value: "892", icon: Users, color: "text-purple-500" },
  ];

  const products = [
    { id: 1, name: "Chocolate Truffle", price: 850, category: "Chocolate", images: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=200" },
    { id: 2, name: "Pastel Cake", price: 1200, category: "Birthday", images: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&q=80&w=200" },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-6 space-y-2">
        <h2 className="text-xl font-display font-bold text-gray-800 mb-8 px-2">Admin Center</h2>
        
        <button 
          onClick={() => setActiveTab("dashboard")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
            activeTab === "dashboard" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-gray-500 hover:bg-gray-100"
          }`}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </button>
        <button 
          onClick={() => setActiveTab("products")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
            activeTab === "products" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-gray-500 hover:bg-gray-100"
          }`}
        >
          <ShoppingBag size={20} />
          Manage Products
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" ? (
              <motion.div 
                key="dash"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <h1 className="text-3xl font-display font-bold text-gray-800">Overview</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {stats.map((s, i) => (
                    <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6">
                      <div className={`p-4 rounded-2xl bg-gray-50 ${s.color}`}>
                        <s.icon size={32} />
                      </div>
                      <div>
                        <p className="text-gray-500 font-medium">{s.label}</p>
                        <p className="text-3xl font-bold text-gray-800">{s.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Recent WhatsApp Orders</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-gray-400 text-sm border-b pb-4">
                          <th className="font-medium py-3">Customer</th>
                          <th className="font-medium py-3">Product</th>
                          <th className="font-medium py-3">Date</th>
                          <th className="font-medium py-3 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        <tr className="text-gray-700">
                          <td className="py-4 font-medium">Rahul Kumar</td>
                          <td className="py-4">Chocolate Truffle</td>
                          <td className="py-4 text-gray-400">12 Oct, 2023</td>
                          <td className="py-4 text-right font-bold">₹850</td>
                        </tr>
                        <tr className="text-gray-700">
                          <td className="py-4 font-medium">Anjali Singh</td>
                          <td className="py-4">Pastel Delight</td>
                          <td className="py-4 text-gray-400">11 Oct, 2023</td>
                          <td className="py-4 text-right font-bold">₹1200</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="prod"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="flex justify-between items-center">
                  <h1 className="text-3xl font-display font-bold text-gray-800">Manage Products</h1>
                  <button 
                    onClick={() => setIsAddingProduct(true)}
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
                  >
                    <Plus size={20} />
                    Add New Cake
                  </button>
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-gray-50 border-b">
                        <tr className="text-gray-500 text-sm">
                          <th className="px-6 py-4 font-semibold uppercase">Product</th>
                          <th className="px-6 py-4 font-semibold uppercase">Category</th>
                          <th className="px-6 py-4 font-semibold uppercase">Price</th>
                          <th className="px-6 py-4 font-semibold uppercase text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {products.map(p => (
                          <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-6 py-4 flex items-center gap-4">
                              <img src={p.images} className="w-12 h-12 rounded-xl object-cover" alt="" />
                              <span className="font-bold text-gray-800">{p.name}</span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium">
                                {p.category}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-bold text-primary-dark">₹{p.price}</td>
                            <td className="px-6 py-4 text-right space-x-2">
                              <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                                <Edit size={20} />
                              </button>
                              <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                <Trash2 size={20} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Add Product Modal Overlay */}
          {isAddingProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <div 
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={() => setIsAddingProduct(false)}
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-[2.5rem] p-8 md:p-12 w-full max-w-2xl relative z-10 shadow-2xl overflow-y-auto max-h-[90vh]"
              >
                <h2 className="text-3xl font-display font-bold text-gray-800 mb-8">Add New Product</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Cake Name</label>
                      <input type="text" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Vanilla Rose" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Price (₹)</label>
                      <input type="number" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="850" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Category</label>
                    <select className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20">
                      <option>Birthday</option>
                      <option>Wedding</option>
                      <option>Chocolate</option>
                      <option>Kids</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Description</label>
                    <textarea className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 h-32" placeholder="Describe the cake..."></textarea>
                  </div>

                  <div className="border-2 border-dashed border-gray-200 rounded-3xl p-10 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex flex-col items-center text-gray-400">
                      <ImageIcon size={48} className="mb-4" />
                      <p className="font-medium text-gray-600">Click to upload cake images</p>
                      <p className="text-sm">Max size 5MB (JPG/PNG)</p>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button"
                      onClick={() => setIsAddingProduct(false)}
                      className="flex-1 py-4 font-bold text-gray-500 hover:bg-gray-100 rounded-2xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:scale-102 transition-transform h-14"
                    >
                      SAVING CAKE...
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
