import React from 'react'
import Card from './Card'
import useCart from '../../store/useCart';

const List = () => {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-500 mb-4">
            Your cart is empty
          </h2>
          <p className="text-gray-400">Add some products to them here!!!</p>
        </div>
      </div>
    );
  }

  return (
    <ul className="flex flex-1 flex-col gap-6">
      {items.map((item) => (
        <Card key={item.id} details={item} />
      ))}
    </ul>
  );
}

export default List