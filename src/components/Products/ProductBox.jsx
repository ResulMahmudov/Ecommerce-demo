import React from 'react'
import BoxItems from './BoxItems';
import useFetch from '../../hook/useFetch';
import SkeletonCard from '../ui/SkeletonCard';
import toast, { Toaster } from 'react-hot-toast';
import { Link, useSearchParams } from 'react-router-dom';



const ProductBox = () => {

const [searchParams] = useSearchParams()

console.log(searchParams.get("query"))

  
  const{data,loading,error}=useFetch(`/products${searchParams.get("query") ? `/search?q=${searchParams.get("query")}`: ""}` )
if(error){
  toast.error(error)
}
   
  return (
   
    <>
     <Toaster/>
    <div>
      <div className='w-[90%] max-w-[1280px] mx-auto my-0'>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>

         { loading ?   (
            [1,2,3,4,5].map((i)=><SkeletonCard key={i}/>)
        ) : (
          data.map((p)=> <BoxItems key={p.id} details={p}/>)
            )}
           
        </div>
            
       </div>
    </div>
 
    </>
   
  )
}

export default ProductBox