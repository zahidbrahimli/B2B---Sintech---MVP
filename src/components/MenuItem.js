import React from 'react';

const MenuItem = ({ item, onViewDetails }) => {
  return (
    <div 
      className="relative overflow-hidden rounded-lg cursor-pointer group shadow-lg hover:shadow-2xl transition-shadow duration-300"
      onClick={() => onViewDetails(item)}
    >
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-2xl font-bold text-white tracking-tight">{item.name}</h3>
        <p className="text-lg font-semibold text-primary mt-1">{item.price.toFixed(2)} TL</p>
      </div>
    </div>
  );
};

export default MenuItem;

