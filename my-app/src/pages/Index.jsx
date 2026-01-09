import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, PlusCircle, PackageSearch, Shield, Users, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import ItemCard from '../components/ItemCard';
import itemService from '../services/itemService';
import React from 'react';
const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRecentItems();
  }, []);

  const fetchRecentItems = async () => {
    try {
      const response = await itemService.getItems();
      setRecentItems(response.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/browse?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-200 rounded-full blur-3xl opacity-30 animate-float"></div>
          <div className="absolute top-40 -left-40 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute -bottom-40 right-1/3 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight">
              Lost Something?
              <br />
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Find It Here
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The trusted lost and found platform connecting students across campus.
              Report, search, and reunite with your belongings.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-cyan-600 transition-colors" />
                <input
                  type="text"
                  placeholder="Search for lost or found items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 h-14 text-lg border-2 border-gray-300 rounded-xl focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 transition-all outline-none"
                />
              </div>
            </form>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/report">
                <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all text-lg flex items-center gap-2">
                  <PlusCircle className="w-5 h-5" />
                  Report Lost Item
                </button>
              </Link>
              <Link to="/browse">
                <button className="px-8 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-lg flex items-center gap-2 font-semibold">
                  <PackageSearch className="w-5 h-5" />
                  Browse Found Items
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6 rounded-2xl bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold">Secure & Trusted</h3>
              <p className="text-gray-600">
                Verified student community with secure contact system
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-2xl bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold">Fast & Easy</h3>
              <p className="text-gray-600">
                Report or find items in seconds with our simple interface
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-2xl bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-heading font-semibold">Community Driven</h3>
              <p className="text-gray-600">
                Join hundreds of students helping each other every day
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Items Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-heading font-bold">Recent Reports</h2>
            <p className="text-gray-600 text-lg">Check out the latest lost and found items</p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-gray-200 animate-pulse rounded-2xl"></div>
              ))}
            </div>
          ) : recentItems.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentItems.map((item) => (
                <ItemCard
                  key={item._id}
                  id={item._id}
                  title={item.title}
                  description={item.description}
                  status={item.status}
                  location={item.location}
                  dateLostFound={item.dateLostFound}
                  imageUrl={item.imageUrl}
                  category={item.categoryId?.name}
                  userName={item.userId?.fullName}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <PackageSearch className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 text-lg">No items reported yet. Be the first!</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/browse">
              <button className="px-8 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-lg font-semibold">
                View All Items
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-12 border-t">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-heading font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              CampusFind
            </span>
          </div>
          <p className="text-gray-600">
            © 2024 CampusFind. Helping students find what matters.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;