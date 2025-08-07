import React, { useState } from 'react';
import { roomsDummyData, assets, facilityIcons } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import StarRating from '../components/StarRating';

const CheckBox = ({ label, selected = false, onChange = () => {} }) => (
  <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
    <input
      type="checkbox"
      checked={selected}
      onChange={(e) => onChange(e.target.checked)}
    />
    <span className="font-light select-none">{label}</span>
  </label>
);

const RadioButton = ({ label, selected = false, onChange = () => {} }) => (
  <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
    <input
      type="radio"
      name="sortOption"
      checked={selected}
      onChange={() => onChange(label)}
    />
    <span className="font-light select-none">{label}</span>
  </label>
);

const AllRooms = () => {
  const navigate = useNavigate();
  const [openFilters, setOpenFilters] = useState(false);

  const roomTypes = ['Single Bed', 'Double Bed', 'Luxury Room', 'Family Suite'];
  const priceRanges = ['0 to 500', '500 to 1000', '1000 to 2000', '2000 to 3000'];
  const sortOptions = ['Price Low to High', 'Price High to Low', 'Newest First'];

  return (
    <div className="pt-28 px-4 md:px-16 lg:px-24 xl:px-32">
      {/* Mobile Filter Toggle */}
      <div className="flex justify-between items-center mb-6 lg:hidden">
        <button
          onClick={() => setOpenFilters(!openFilters)}
          className="flex justify-between items-center px-5 py-2 rounded-md shadow-md border w-full bg-white"
        >
          <span className="font-medium">FILTERS</span>
          <span className="text-xs text-gray-500">{openFilters ? 'HIDE' : 'SHOW'}</span>
        </button>
      </div>

      {/* Main layout: Content + Filter Panel (Desktop) */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Rooms List */}
        <div className="w-full lg:max-w-[800px]">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-playfair text-2xl md:text-[28px]">Hotel Rooms</h1>
            <p className="text-xs md:text-sm text-gray-500/90 mt-1">
              Take advantage of our limited offers and special packages to enhance your stay and create unforgettable memories
            </p>
          </div>

          {/* Rooms */}
          <div className="flex flex-col gap-6">
            {roomsDummyData.map((room) => (
              <div
                key={room._id}
                className="flex flex-col md:flex-row items-start py-6 gap-6 border-b border-gray-300 last:border-0"
              >
                <img
                  src={room.images[0]}
                  alt={room.roomType}
                  className="w-full md:w-1/2 h-44 object-cover rounded-md"
                />

                <div className="w-full md:w-1/2 space-y-2">
                  <h2 className="text-lg font-semibold">{room.roomType}</h2>
                  <p className="text-gray-600 text-sm">${room.pricePerNight} per night</p>
                  <p className="text-sm text-gray-500">200+ reviews</p>

                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <img src={assets.locationIcon} alt="location-icon" className="w-4 h-4" />
                    <span>{room.hotel.address}</span>
                  </div>

                  <div className="flex flex-wrap items-center mt-3 gap-3">
                    {room.amenities.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70"
                      >
                        <img src={facilityIcons[item]} alt={item} className="w-5 h-5" />
                        <p className="text-xs">{item}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xl font-medium text-gray-700">
                    ${room.pricePerNight} /night
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Panel */}
        {(openFilters || window.innerWidth >= 1024) && (
          <div className="w-full lg:w-[250px] border border-gray-300 bg-white p-4 rounded-md shadow-sm self-start">
            <div className="flex items-center justify-between border-b border-gray-300 pb-2">
              <p className="text-base font-medium text-gray-800">FILTER</p>
              <div className="text-xs cursor-pointer hidden lg:block">CLEAR</div>
            </div>

            <div className="pt-4 space-y-6">
              {/* Room Types */}
              <div>
                <p className="font-medium text-gray-800 pb-2">Popular filters</p>
                {roomTypes.map((room, index) => (
                  <CheckBox key={index} label={room} />
                ))}
              </div>

              {/* Price Ranges */}
              <div>
                <p className="font-medium text-gray-800 pb-2">Price Range</p>
                {priceRanges.map((range, index) => (
                  <CheckBox key={index} label={`$ ${range}`} />
                ))}
              </div>

              {/* Sort Options */}
              <div>
                <p className="font-medium text-gray-800 pb-2">Sort By</p>
                {sortOptions.map((option, index) => (
                  <RadioButton key={index} label={option} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllRooms;
