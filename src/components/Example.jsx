import React from 'react'
import { useState,useEffect } from 'react'

function Example() {
  const [count,setCount] = useState(0)
  const[num,setNum] = useState(0)

  const handleClick = ()=>{
    setCount(prev => prev + 1)
  }
  const handleClickNum = ()=>{
    setNum(prev => prev + 1)
  }
   useEffect (() => {
    console.log("I am use Effect");
    
   },[num])
  return (
    <>
    <h1>{count}</h1>
    <button onClick={handleClick}>Increase</button>
    <h1>{num}</h1>
    <button onClick={handleClickNum}>Number</button>
    </>
  )
}

export default Example