import React from 'react';
import MenuItem from './MenuItem';

const MenuList = ({ category, onViewDetails }) => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold border-b-2 border-primary pb-2 mb-6">{category.name}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {category.items.map(item => (
          <MenuItem key={item.id} item={item} onViewDetails={onViewDetails} />
        ))}
      </div>
    </div>
  );
};

export default MenuList;

