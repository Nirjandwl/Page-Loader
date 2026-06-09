import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { ChevronRight } from 'lucide-react';
import { ChevronLeft } from 'lucide-react';
import { Loader } from 'lucide-react';

const App = () => {
  const [userdata, setuserdata] = useState([])
  const [pageno, setpageno] = useState(1)
  const [input, setinput] = useState(1)
  const [loading, setloading] = useState(false)
  
  

  let getdata = async ()=>{
    setloading(true)
    const response = await axios.get(`https://picsum.photos/v2/list?page=${pageno}&limit=15`)
    setuserdata(response.data)
    console.log(response.data)
    setloading(false)
  }
  let right = ()=>{
    setpageno(prev=> prev+1)
  }
  let left = ()=>{
    console.log("clicked")
    setpageno(prev=> prev-1)
  }
  let keyPress = (e)=>{
    if (e.key === "Enter") {
      if(Number(input)<1){
        setinput(1)
        setpageno(1)
      }
      else 
      setpageno(Number(input))
      
    }
  }
  useEffect(() => {
    getdata()
    setinput(pageno)
  }, [pageno])

  
  return (
    <div className='bg-black min-h-screen p-4 text-white'>
      {loading? <div className="flex items-center justify-center min-h-screen bg-black">
              <Loader size={80} className="animate-spin text-white" />
                </div>: 
      <div className='main-div'>
          <h1 className='text-5xl text-center z-10 mb-10'>Images and Author</h1>
          <div className='flex flex-row gap-10 justify-center overflow-hidden flex-wrap  '>
          {userdata.map((ele,ind)=>{
            return (<div  key={ind}>
              <img className='w-50 h-50 object-cover' src={ele.download_url} alt="" />
              <h4 className='text-center'>{ele.author}</h4>
            </div>
            )
          })}
        </div>
        <div className='flex flex-row gap-5 justify-center m-10' >
          <ChevronLeft  onClick={pageno > 1 ? left : undefined} className={`cursor-pointer ${pageno ===1? "opacity-50" : ""}`} />
          <input value={input} onChange={(e) => setinput(e.target.value)}  onKeyDown={keyPress} type="number"   className='w-8 text-center bg-amber-700
    [appearance:textfield]
    [&::-webkit-outer-spin-button]:appearance-none
    [&::-webkit-inner-spin-button]:appearance-none'  />
          <ChevronRight onClick={right} className='cursor-pointer ' />
        </div>
        </div>}
    </div>
  )
}

export default App
