import { DeleteOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import React from 'react'
import useCart from '../../store/useCart';

const Card = ({details}) => {
  const { removeFromCart,updateQuantity } = useCart();

  const {id, thumbnail, title, price, quantity}=details

   const handleRemove = () => {
    removeFromCart(id);
  };

  const handleIncrement = ()=>{
    updateQuantity(id,quantity+1)
  }

    const handleDecremenet = ()=>{
if(quantity>1){
      updateQuantity(id,quantity-1)
} else{
      removeFromCart(id);
}

  }
  return (
    <div className='flex items-center justify-between border py-4 px-8 w-full'>

      <div className='flex items-center gap-4'>
          <div className='w-[100px] h-[100px] overflow-hidden'>
            <img src={thumbnail} alt='' className='w-full h-full object-cover'/>
          </div>
          <h3>{title}</h3>
      </div>


    <div className='flex items-center gap-2'>
      <Button onClick={handleDecremenet}>-</Button>
      <p>{quantity}</p>
      <Button onClick={handleIncrement}>+</Button>
    </div>
    <p>{price}</p>
    <Button onClick={handleRemove}>
        <DeleteOutlined/>
    </Button>
  
    </div>
  )
}

export default Card