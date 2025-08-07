import React, { useState } from 'react';
import Title from '../components/Title';
import { userBookingsDummyData, assets } from '../assets/assets';

const MyBookings = () => {
  const [bookings, setBookings] = useState(userBookingsDummyData);

  return (
    <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>
      <Title
        title='My Bookings'
        subTitle='Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks.'
        align='left'
      />

      <div>
        <div className='hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3'>
          <div>Hotels</div>
          <div>Date & Timing</div>
          <div>Payment</div>
        </div>

        {bookings.map((booking) => (
          <div key={booking._id} className='grid md:grid-cols-[3fr_2fr_1fr] gap-4 py-4 border-b'>
            {/* Hotel Details */}
            <div className='flex flex-col md:flex-row'>
              <img
                src={booking.room.images[0]}
                alt='hotel-img'
                className='w-24 h-24 object-cover rounded shadow'
              />
              <div>
                <p className='font-semibold'>
                  {booking.hotel.name}{' '}
                  <span className='text-sm text-gray-500'>({booking.room.roomType})</span>
                </p>
                <div className='flex items-center gap-1 text-gray-500 text-sm'>
                  <img src={assets.locationIcon} alt='location-icon' className='w-4 h-4' />
                  <span>{booking.hotel.address}</span>
                </div>
                <div className='flex items-center gap-1 text-gray-500 text-sm'>
                  <img src={assets.guestsIconIcon} alt='guests-icon' className='w-4 h-4' />
                  <span>Guests: {booking.guests}</span>
                </div>
                <p>Total: ${booking.totalPrice}</p>
              </div>
            </div>

            {/* Date & Time */}
            <div className='text-sm text-gray-600'>
              <p>
                <strong>Check-in:</strong>{' '}
                {new Date(booking.checkInDate).toLocaleDateString()}
              </p>
              <p>
                <strong>Check-out:</strong>{' '}
                {new Date(booking.checkOutDate).toLocaleDateString()}
              </p>
            </div>

            {/* Payment */}
           <div className='flex flex-col items-start justify-center pt-3'>
            <div className='flex items-center gap-2'>
                <div className={'h-3 w-3 rounded-full ${booking.isPaid ? "bg-green-500 :" bg-red-500"}'}>
                  <p className={`text-sm ${booking.isPaid ? "text-green-500" : "text-red-500"}`}>
                    {booking.isPaid ? "Paid" : "Unpaid"}
                  </p>
                </div>
            </div>
           {!booking.isPaid && (<button>
            Pay Now
           </button>)}
           </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
