import React, { useEffect } from 'react'
import { useState } from 'react'

function ScoreBoard() {
    const [score,setScore] = useState(0)
    const [ball,setBall] = useState(0)
    const [over,setOver] = useState(0)
    const [wicket,setWicket] = useState(0)

    const handleWicket = ()=>{
        if(wicket < 9){
        setWicket(prev => prev + 1)
        // setBall(prev=>prev+1)
        handleOver()
    }else{
        alert("All out! Innings over")
        handleReset()
    }
    }
    const handleRun = (run)=>{
        setScore(prev=> prev + run)
        // setBall(prev => prev + 1)
        handleOver()
     }
    const handleOver = ()=>{
        if(ball<5){
            setBall(prev => prev+1)
        }else{
            setBall(0)
            setOver(prev => prev+1)
        }
    }
    const handleReset = ()=>{
        setScore(0)
        setBall(0)
        setOver(0)
        setWicket(0)
    }
        
  return (
    <div className='board'>
        <h1>Cricket Score Board</h1>
        <div className='details'>
        <label htmlFor="">Score   </label>
        <input type="text"  value={score}/><br />
        <label htmlFor="">Ball    </label>
        <input type="text"value={ball} /><br />
        <label htmlFor="">Over    </label>
        <input type="text" value={over} /><br />
        <label htmlFor="">Wicket  </label>
        <input type="text" value={wicket} /><br />
        </div>
        <div className='runbutton'>
        <button onClick={()=>handleRun(0)} >0</button>
        <button onClick={()=>handleRun(1)}>1</button>
        <button onClick={()=>handleRun(2)}>2</button>
        <button onClick={()=>handleRun(3)}>3</button>
        <button onClick={()=>handleRun(4)}>4</button>
        <button onClick={()=>handleRun(6)}>6</button><br />
        </div>
        <div className='otherbutton'>
        <button onClick={handleWicket}>Wicket</button>
        <button onClick={handleReset}>Reset</button>
        </div>

        
    </div>
  )
}

export default ScoreBoard