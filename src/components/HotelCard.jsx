import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const Hotelcard = ({ room, index }) => {
  return (
    <Link
      to={`/rooms/${room._id}`}
      onClick={() => scrollTo(0, 0)}
      className="w-[240px] bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden relative"
    >
      <div className="relative">
        <img
          src={room.images[0]}
          alt="room"
          className="w-full h-[160px] object-cover"
        />
        {index % 2 === 0 && (
          <span className="absolute top-3 left-3 bg-white text-xs px-2 py-1 rounded shadow">
            Best Seller
          </span>
        )}
      </div>

      <div className="p-3">
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-playfair text-sm font-semibold text-gray-800">
            {room.hotel.name}
          </h3>
          <div className="flex items-center text-sm text-orange-500 gap-1">
            <img src={assets.starIconFilled} alt="star" className="w-3 h-3" />
            4.5
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <img src={assets.locationIcon} alt="location" className="w-3 h-3" />
          {room.hotel.address}
        </div>

        <div className="text-sm text-gray-700 mb-2">
          <span className="font-semibold">${room.pricePerNight}</span>
          <span className="text-gray-500"> /night</span>
        </div>

        <button className="w-full text-xs px-3 py-2 border border-gray-300 rounded hover:bg-gray-100 transition-all">
          Book Now
        </button>
      </div>
    </Link>
  );
};

export default Hotelcard;