import React from 'react';
import { Clock, Award, MapPin, Phone } from 'lucide-react';

function TechCard({ data }) {
  if (!data) return null;

  const {
    tech_id,
    name,
    eta_minutes,
    photo_url,
    skills,
    email,
    phone,
    rating,
    location,
    availability,
  } = data;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200 p-4 mt-2">
      {/* Header with Photo and Basic Info */}
      <div className="flex gap-4 mb-4">
        {photo_url && (
          <img
            src={photo_url}
            alt={name}
            className="w-16 h-16 rounded-full object-cover border-2 border-blue-300 flex-shrink-0"
            onError={(e) => {
              e.target.src =
                'https://ui-avatars.com/api/?name=' +
                encodeURIComponent(name) +
                '&background=0D8ABC&color=fff';
            }}
          />
        )}
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">{name || 'Technician'}</h3>
              <p className="text-xs text-gray-600 font-mono">{tech_id}</p>
            </div>
            {rating && (
              <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded">
                <span className="text-lg">⭐</span>
                <span className="font-semibold text-yellow-900">{rating}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ETA and Status */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {eta_minutes !== undefined && (
          <div className="bg-white rounded p-3 border border-blue-200">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-blue-600" />
              <p className="text-xs text-gray-600 font-medium">ETA</p>
            </div>
            <p className="text-lg font-bold text-gray-900">{eta_minutes} min</p>
          </div>
        )}
        {availability && (
          <div className="bg-white rounded p-3 border border-blue-200">
            <p className="text-xs text-gray-600 font-medium mb-1">Status</p>
            <p className="text-lg font-bold text-green-600 capitalize">{availability}</p>
          </div>
        )}
      </div>

      {/* Location */}
      {location && (
        <div className="flex items-center gap-2 mb-3 text-sm text-gray-700 bg-white rounded p-2 border border-blue-100">
          <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
          <span>{location}</span>
        </div>
      )}

      {/* Skills */}
      {skills && Array.isArray(skills) && skills.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-gray-600 font-medium mb-2 flex items-center gap-1">
            <Award className="w-4 h-4" />
            Certified Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-medium"
              >
                {skill.replace(/_/g, ' ').toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Contact Info */}
      <div className="border-t border-blue-200 pt-3 mt-3 space-y-2">
        {phone && (
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Phone className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <a href={`tel:${phone}`} className="text-blue-600 hover:underline">
              {phone}
            </a>
          </div>
        )}
        {email && (
          <div className="text-sm text-gray-700">
            <a href={`mailto:${email}`} className="text-blue-600 hover:underline">
              {email}
            </a>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-4">
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded transition">
          Confirm Assignment
        </button>
        <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 text-sm font-medium py-2 rounded transition">
          View Details
        </button>
      </div>
    </div>
  );
}

export default TechCard;
