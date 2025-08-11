import { StarFilled } from '@ant-design/icons'
import React from 'react'

const Review = ({rating}) => {

  const stars= Array.from({length:5},(_,i)=>{
    return(
      <StarFilled key={i}
      style={{color:i<rating ? "#fbbf24" : "#d1d5db"}} />
    )
  })
  return (

    
    <div className='flex items-center justify-center gap-2'>
            <div className='flex items-start justify-start gap-2'>{stars}</div>
            <span className='text-[#666] font-semibold'>{rating} (89 reviews)</span>
          </div>
  )
}

export default Review