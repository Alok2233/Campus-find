import { Link } from 'react-router-dom';
import { MapPin, Calendar, User } from 'lucide-react';
import { format } from 'date-fns';
import React from 'react';
const ItemCard = ({
  id,
  title,
  description,
  status,
  location,
  dateLostFound,
  imageUrl,
  category,
  userName,
}) => {
  return (
    <Link to={`/item/${id}`}>
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-gray-200">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600">
              <span className="text-white text-6xl font-bold opacity-20">
                {title.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          {/* Status Badge */}
          <div className="absolute top-3 right-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                status === 'lost'
                  ? 'bg-red-500 text-white'
                  : 'bg-green-500 text-white'
              }`}
            >
              {status === 'lost' ? '❌ Lost' : '✅ Found'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-heading font-semibold text-lg line-clamp-1">
              {title}
            </h3>
            {description && (
              <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                {description}
              </p>
            )}
          </div>

          <div className="space-y-2 text-sm text-gray-600">
            {category && (
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-gray-100 rounded-md text-xs font-medium">
                  {category}
                </span>
              </div>
            )}

            {location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-600" />
                <span className="line-clamp-1">{location}</span>
              </div>
            )}

            {dateLostFound && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-600" />
                <span>{format(new Date(dateLostFound), 'MMM dd, yyyy')}</span>
              </div>
            )}

            {userName && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-cyan-600" />
                <span className="line-clamp-1">{userName}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;