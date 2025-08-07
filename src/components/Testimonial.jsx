import React from 'react';
import Title from './Title';
import { testimonials } from '../assets/assets'; 
import StarRating from './StarRating';

const Testimonial = () => {
  return (
    <div className='flex flex-col items-center px-6 lg:px-24 bg-slate-50 pt-20 pb-30'> 
      <Title 
        title="What Our Guests Say" 
        subTitle="Discover why discerning travelers consistently choose QuickStay for their exclusive and luxurious accommodations around the world."
      />

      <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center p-8 text-center bg-white rounded-lg hover:shadow-lg transition-shadow duration-300 w-full max-w-[272px]"
          >
            <div className="mb-4 text-gray-500">
              <h3 className="text-lg font-semibold text-gray-900">{testimonial.message}</h3>
              <p className="text-sm text-gray-500 mt-2">"{testimonial.review}"</p>
            </div>

            <div className="flex items-center justify-center mt-4">
              <img 
                className="rounded-full w-10 h-10 object-cover"
                src={testimonial.image}
                alt={`${testimonial.name} profile`}
              />
              <div className="text-left ml-3">
                <p className="text-gray-900 font-medium">{testimonial.name}</p>
                <p className="text-xs text-gray-500">{testimonial.address}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 mt-4">
              <StarRating />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
