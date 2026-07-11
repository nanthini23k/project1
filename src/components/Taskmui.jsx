import React from 'react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'

function Taskmui() {
    const cards = [ 
        {
            name:'First'
        },
        {
            name:'Second'
        },
        {
            name:'Third'
        },
        {
            name:'Fourth'
        }
        
    ]
  return (
    <div>
        <h1 style={{textAlign:"center"}}>Taskmui</h1>
        <div style={{display:"flex",padding:"100px",gap:"40px"}}>
            {cards.map((info,i)=>(
            <Card variant="outlined" style={{width:"250px",
                                            height:"200px",
                                            padding:"20px",
                                            display:"flex",
                                            flexDirection:"column",
                                            alignItems:"center",
                                            border:"3px solid blue"}} key={i}>
                <h1>{info.name}</h1>
                <Button variant="contained">Contained</Button>
            </Card>
           ) )}
        </div>
        
    </div>
    
  )
}

export default Taskmui