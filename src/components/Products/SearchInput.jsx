import { SearchOutlined } from '@ant-design/icons'
import { Form, Input  } from 'antd'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDebounce } from 'use-debounce'


const SearchInput = () => {
const [searchParams , setSearchParams] = useSearchParams()
const [text,setText] = useState(searchParams.get("query") || "")
const [debouncedText] = useDebounce(text,1000)

  const onFinish=(values) =>{
    searchParams.set("query",values.search);
    setSearchParams(searchParams)
  }

  useEffect(()=>{
      if(debouncedText){
        searchParams.set("query", debouncedText)
      }else{
        searchParams.delete("query")
      }
      setSearchParams(searchParams)
  },[debouncedText , searchParams , setSearchParams])



  return (

   <div className='max-w-96 mx-auto mt-8' >
        <Form name="basic"  autoComplete="off" onFinish={onFinish}>
              <Form.Item  name="search">
                   <Input 
                   placeholder='Search products...' 
                   suffix={<SearchOutlined/>} 
                   size='large'
                   defaultValue={searchParams.get("query")}
                   onChange={(e) => setText(e.target.value)}
                   
                   />
              </Form.Item>
            </Form>
      </div>
      
  )
}

export default SearchInput