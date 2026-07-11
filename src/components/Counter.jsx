import React from 'react'
import { use } from 'react'
import { useState } from 'react'

function Counter() {
const [count,setCount]=useState(0)
const[name,setName]=useState('')
const[text,setText]=useState('')
const [bgColor,setBgcolor]=useState("white")

const charCount= text.replace(/\s/g,"").length;
const wordCount= text.split(/\s/g).filter(word => word !=="").length;
  return (
    <>
    {/* Counter app */}
    <h3>{count}</h3>
    <button onClick={()=>{setCount (count+1)}}> + </button>
    <button onClick={()=>{setCount (count-1)}}> - </button>
    <button onClick={()=>{setCount (0)}}>Reset</button><br /><br />

    {/* Name display */}
    <label htmlFor="">Enter Your Name:</label>
    <input type="text" value={name} onChange={(event)=>{setName(event.target.value)}}/>
    <h3>Your name is: {name}</h3>

    {/* Live charecter count */}
    <textarea name="" id="" placeholder='Enter Your Comment' onChange={(event)=>{setText(event.target.value)}}></textarea>
    <h3>No.of.Words:{wordCount}</h3>
    <h3>No.Of.Charecters:{charCount}</h3>
    {/* backround color */}
    <button style={{color:"red",margin:"5px"}} onClick={()=>setBgcolor("red")}>Red</button>
    <button style={{color:"Green",margin:"5px"}}onClick={()=>setBgcolor("green")}>Green</button>
    <button style={{color:"Blue",margin:"5px"}}onClick={()=>setBgcolor("blue")}>Blue</button>
    </>

    
  )
}
export default Counter
