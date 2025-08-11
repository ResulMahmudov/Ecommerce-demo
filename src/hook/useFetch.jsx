import React, { useEffect, useState } from 'react'

const BASE_URL=import.meta.env.VITE_APP_BASE_URL

const useFetch = (endpoint) => {
  const[data , setData] =useState([])
  const [loading , setLoading] =useState(false)
  const [error , setError] =useState(null)

   useEffect(()=>{
            const fetchData= async( ) => {
                try {
                      setLoading(true)
                      setError(null)
                    const response =await fetch(BASE_URL + endpoint)

                    if(!response.ok){
                      throw new Error(`HTTP error! status:${response.status}`)
                    }
                    const data = await response.json()
                    setData(data.products)
                } catch (err) {
                  setError(err.message)
                } finally{
                  setLoading(false)
                }
            }
            fetchData()

    },[endpoint])


  return{data,loading,error}
}

export default useFetch