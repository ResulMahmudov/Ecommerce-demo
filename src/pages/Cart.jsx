import React from 'react'
import List from './../components/cart/List';
import Total from '../components/cart/Total';

const Cart = () => {

  return (
    <div className='w-9/12 mx-auto py-8 flex gap-10'>
        <List/>
        <Total/>
    </div>
  )
}

export default Cart