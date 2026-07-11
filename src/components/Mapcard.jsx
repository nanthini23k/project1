import React from 'react'

function Mapcard() {
    const arr = [
        {
            name:'Nandy',
            age:29
        },
        {
            name:'Mahi',
            age:20
        },
        {
            name:'Abi',
            age:21
        }
    ];
  return (
    <div>
        <h1>Cards</h1>
        <div style={{
            display:'flex',
            justifyContent:'center',
            gap:'20px'
    
        }}>
        {arr.map((detail,i)=>{
            return(
        <div className='card'key={i}>
        <h1>{detail.name}</h1>
        <h1>{detail.age}</h1>
        </div>
        )
        })}
        </div>
    </div>
  )
}

export default Mapcard