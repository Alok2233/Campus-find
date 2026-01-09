import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ItemCard from '../components/ItemCard';
import { useAuth } from '../contexts/AuthContext';
import { PackageSearch, PackagePlus, CheckCircle2, PlusCircle } from 'lucide-react';
import itemService from '../services/itemService';
import React from 'react';
const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [myLostItems, setMyLostItems] = useState([]);
  const [myFoundItems, setMyFoundItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('lost');

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetchMyItems();
  }, [user, navigate]);

  const fetchMyItems = async () => {
    try {
      const response = await itemService.getItems({ userId: user.id });
      const lost = response.data.filter((item) => item.status === 'lost');
      const found = response.data.filter((item) => item.status === 'found');
      
      setMyLostItems(lost);
      setMyFoundItems(found);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalItems = myLostItems.length + myFoundItems.length;
  const resolvedItems = [...myLostItems, ...myFoundItems].filter(
    (item) => item.isResolved
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-heading font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600">Manage your lost and found reports</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <PackageSearch className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold">{totalItems}</div>
                <div className="text-sm text-gray-600">Total Reports</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <PackagePlus className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold">{myFoundItems.length}</div>
                <div className="text-sm text-gray-600">Found Items</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold">{resolvedItems}</div>
                <div className="text-sm text-gray-600">Resolved</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('lost')}
                className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'lost'
                    ? 'bg-cyan-50 text-cyan-600 border-b-2 border-cyan-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Lost Items ({myLostItems.length})
              </button>
              <button
                onClick={() => setActiveTab('found')}
                className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'found'
                    ? 'bg-cyan-50 text-cyan-600 border-b-2 border-cyan-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Found Items ({myFoundItems.length})
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-80 bg-gray-200 animate-pulse rounded-2xl"></div>
                ))}
              </div>
            ) : activeTab === 'lost' ? (
              myLostItems.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myLostItems.map((item) => (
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
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <PackageSearch className="w-20 h-20 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-2xl font-heading font-semibold mb-2">
                    No lost items reported
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Start by reporting a lost item to get help from the community
                  </p>
                  <Link to="/report">
                    <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all flex items-center gap-2 mx-auto">
                      <PlusCircle className="w-5 h-5" />
                      Report Lost Item
                    </button>
                  </Link>
                </div>
              )
            ) : myFoundItems.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myFoundItems.map((item) => (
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
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <PackagePlus className="w-20 h-20 mx-auto text-gray-400 mb-4" />
                <h3 className="text-2xl font-heading font-semibold mb-2">
                  No found items reported
                </h3>
                <p className="text-gray-600 mb-6">
                  Help others by reporting items you've found
                </p>
                <Link to="/report">
                  <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all flex items-center gap-2 mx-auto">
                    <PlusCircle className="w-5 h-5" />
                    Report Found Item
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;