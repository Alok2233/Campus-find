import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { MapPin, Calendar, User, MessageSquare, Loader2, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import itemService from '../services/itemService';
import conversationService from '../services/conversationService';

const ItemDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startingChat, setStartingChat] = useState(false);

  useEffect(() => {
    if (id) {
      fetchItem();
    }
  }, [id]);

  const fetchItem = async () => {
    try {
      const data = await itemService.getItem(id);
      setItem(data);
    } catch (error) {
      console.error('Error fetching item:', error);
      toast.error('Failed to load item details');
      navigate('/browse');
    } finally {
      setLoading(false);
    }
  };

  const handleStartChat = async () => {
    if (!user) {
      toast.error('Please sign in to chat with the owner');
      navigate('/auth');
      return;
    }

    if (item.userId._id === user.id) {
      toast.error('You cannot chat with yourself');
      return;
    }

    setStartingChat(true);

    try {
      await conversationService.createConversation(item._id, item.userId._id);
      toast.success('Chat started! Redirecting...');
      setTimeout(() => {
        navigate('/messages');
      }, 500);
    } catch (error) {
      console.error('Error starting chat:', error);
      toast.error(error.response?.data?.error || 'Failed to start chat');
    } finally {
      setStartingChat(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto text-cyan-600" />
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-heading font-semibold mb-4">Item not found</h2>
          <button
            onClick={() => navigate('/browse')}
            className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all"
          >
            Browse Items
          </button>
        </div>
      </div>
    );
  }

  const isOwner = user?.id === item.userId._id;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-cyan-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-200 shadow-lg">
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600">
                  <span className="text-white text-9xl font-bold opacity-20">
                    {item.title.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {item.categoryId && (
              <div className="inline-block">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">
                  {item.categoryId.name}
                </span>
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-4xl font-heading font-bold">{item.title}</h1>
                <span
                  className={`px-4 py-2 rounded-full text-base font-semibold ${
                    item.status === 'lost'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {item.status === 'lost' ? '❌ Lost' : '✅ Found'}
                </span>
              </div>

              {item.description && (
                <p className="text-lg text-gray-600">{item.description}</p>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 space-y-4 shadow-md">
              <h3 className="font-heading font-semibold text-lg">Item Details</h3>

              <div className="space-y-3">
                {item.location && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-gray-600">{item.location}</div>
                    </div>
                  </div>
                )}

                {item.dateLostFound && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium">
                        Date {item.status === 'lost' ? 'Lost' : 'Found'}
                      </div>
                      <div className="text-gray-600">
                        {format(new Date(item.dateLostFound), 'MMMM dd, yyyy')}
                      </div>
                    </div>
                  </div>
                )}

                {item.userId?.fullName && (
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium">Reported By</div>
                      <div className="text-gray-600">{item.userId.fullName}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {!isOwner ? (
              <button
                onClick={handleStartChat}
                disabled={startingChat}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {startingChat ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <MessageSquare className="w-5 h-5" />
                )}
                Chat with Owner
              </button>
            ) : (
              <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-xl">
                <p className="text-sm text-gray-700">
                  This is your item. You'll be notified when someone contacts you
                  about it.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;