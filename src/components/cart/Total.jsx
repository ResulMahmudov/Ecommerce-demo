import React from 'react'
import Sum from './Sum';
import useCart from '../../store/useCart';
import { Button } from 'antd';

const Total = () => {
  const { totalItems, getTotalPrice, clearCart } = useCart();

  const totalPrice = getTotalPrice();

  return (
    <div className="border w-96 h-fit">
      <div className="p-4 border-b">
        <h1>Total</h1>
      </div>
      <div className="p-4 flex flex-col gap-6">
        <Sum title="Total products" count={totalItems} />
        <Sum title="Total price" count={totalPrice.toFixed(2)} />
      </div>
      <div className="p-4">
        <Button
          danger
          size="large"
          className="w-full"
          onClick={clearCart}
          disabled={totalItems === 0}
        >
          Clear Cart
        </Button>
      </div>
    </div>
  );
}

export default Total