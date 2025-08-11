import React from 'react'
import Discount from '../ui/Discount'
import Review from '../ui/Review'
import useCart from '../../store/useCart';
import toast, { Toaster } from 'react-hot-toast';
const BoxItems = ({details}) => {
   const { addToCart } = useCart();
  const{
    id,
    brand,
    category,
    availabilityStatus,
    thumbnail,
    title,
    rating,
    description,
    price
  }=details

    const handleAddToCart = () => {
    addToCart({
      id,
      title,
      price,
      thumbnail,
    });
    toast.success(" Product  Added to Cart!")
  };
 
  return (
 <>
      <Toaster position='top-center' reverseOrder={false}/>
    <div  className='flex flex-col items-start w-full justify-start gap-8  bg-white rounded-xl border border-[#e5e5e5] cursor-pointer'>
      <div className='bg-[#f8f8f8] w-[100%] flex items-center justify-center'>
        <img src={thumbnail} />
      </div>

      <div className='flex flex-col items-start justify-start gap-4 px-5  w-full'>
        <span className='bg-[#f1f5f9] text-[#475569] rounded-[20px] p-4 text-xs'>{category}</span>
          <h1 className='text-[#1a1a1a] font-semibold'>{title}</h1>
          <h4 className='text-[#666] text-xs'>{brand}</h4>
          <p className='text-[15px] text-[#666] max-w-80'>{description}</p>
           <h1 className='text-[22px] text-[#059669] font-semibold'>${price}</h1>
          <Discount/>
          <Review rating={parseInt(rating)}/>
            
          <div className='flex items-center justify-between w-full  border-t-2 pt-4 pb-4'>
            <p className='text-[#059669] font-bold'>{availabilityStatus}</p>
            <button className='bg-[#1a1a1a] text-white rounded-[10px] px-[22.4px] py-[11.2px]' onClick={handleAddToCart}>Add to Cart</button>
          </div>
      </div>
    </div>
 </>
    
  )
}

export default BoxItems