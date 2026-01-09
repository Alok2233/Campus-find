import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ChatWindow from '../components/ChatWindow';
import { Loader2, MessageSquare } from 'lucide-react';
import conversationService from '../services/conversationService';
import { format } from 'date-fns';
import React from 'react';
const Messages = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchConversations();
    }
  }, [user]);

  const fetchConversations = async () => {
    try {
      const data = await conversationService.getConversations();
      setConversations(data);
      if (data.length > 0 && !selectedConversation) {
        setSelectedConversation(data[0]._id);
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto text-cyan-600" />
        </div>
      </div>
    );
  }

  const selectedConv = conversations.find((c) => c._id === selectedConversation);
  const otherUserName = selectedConv
    ? selectedConv.requesterId._id === user?.id
      ? selectedConv.ownerId?.fullName || 'Unknown'
      : selectedConv.requesterId?.fullName || 'Unknown'
    : '';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-heading font-bold mb-8 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
          Messages
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Conversations List */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-md h-[600px] overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h2 className="font-heading font-semibold flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-cyan-600" />
                Conversations
              </h2>
            </div>

            <div className="overflow-y-auto h-[calc(600px-64px)]">
              {conversations.length === 0 ? (
                <p className="text-gray-500 text-center py-8 px-4">
                  No conversations yet. Start chatting by contacting item owners!
                </p>
              ) : (
                <div className="space-y-1 p-2">
                  {conversations.map((conv) => {
                    const isRequester = conv.requesterId._id === user?.id;
                    const displayName = isRequester
                      ? conv.ownerId?.fullName
                      : conv.requesterId?.fullName;
                    const isSelected = selectedConversation === conv._id;

                    return (
                      <button
                        key={conv._id}
                        onClick={() => setSelectedConversation(conv._id)}
                        className={`w-full p-3 rounded-xl text-left transition-all ${
                          isSelected
                            ? 'bg-cyan-50 border-2 border-cyan-500'
                            : 'bg-white hover:bg-gray-50 border-2 border-transparent'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                            {displayName?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-gray-900 truncate">
                              {displayName || 'Unknown User'}
                            </div>
                            <div className="text-sm text-gray-600 truncate">
                              Re: {conv.itemId?.title || 'Item'}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {format(new Date(conv.updatedAt), 'MMM d, h:mm a')}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-2">
            {selectedConversation && selectedConv ? (
              <ChatWindow
                conversationId={selectedConversation}
                otherUserName={otherUserName}
              />
            ) : (
              <div className="bg-white rounded-2xl shadow-md flex items-center justify-center h-[600px]">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">
                    {conversations.length === 0
                      ? 'No conversations yet'
                      : 'Select a conversation to start chatting'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;