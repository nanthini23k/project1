import React from 'react'
import { useState } from 'react'

function Header() {
   const [name,setName] = useState('')
   const [age,setAge] = useState(0)
   
   const handleName = (event)=>{
      setName(event.target.value)
   }
   const handleInput =(event)=>{
      setAge(event.target.value)
   }

  return (
   <>
   <label htmlFor="">Enter Name:</label>
   <input type="text" value={name} onChange={handleName}/>
   <h1>Your Name is:{name}</h1>

   <label htmlFor="">Enter age:</label>
   <input type="text" value={age} onChange={handleInput}/>
   <h1>Your age is:{age}</h1>
   </>

  )
}
export default Header