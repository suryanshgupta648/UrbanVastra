import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomeSectionCard = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/product/${item.id || item._id || 5}`)}
      className='cursor-pointer flex flex-col bg-white rounded-lg shadow-sm hover:shadow-md overflow-hidden w-full max-w-[13rem] mx-auto border border-gray-100 transition-shadow'
    >
      
      <div className='h-40 w-full overflow-hidden bg-gray-50 flex items-center justify-center p-1'>
        <img
          className='w-full h-full object-contain object-top transition-transform duration-500 ease-in-out transform hover:scale-105'
          src={item.imageUrl}
          alt={item.title}
        />
      </div>

      <div className='p-2 md:p-3 flex flex-col'>
        <h3 className='line-clamp-1 text-xs md:text-sm font-semibold text-gray-800'>
          {item.title} 
        </h3>

        <p className='mt-0.5 text-[10px] md:text-xs text-gray-500 font-medium uppercase tracking-wide'>
          {item.brand}
        </p>
          
        <div className='mt-2 flex items-center gap-1.5'>
          <p className='text-sm md:text-base font-bold text-gray-900'>
            ₹{item.selling_price || item.price}
          </p>
          {item.discount && (
            <p className='text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded'>
              {item.discount}% OFF
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default HomeSectionCard