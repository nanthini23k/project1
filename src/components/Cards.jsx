import React from 'react'
function Cards(props) {
  return (
    <>
    <div style={{minHeight: "450px",
        width: "300px",
        background: "linear-gradient(135deg,   #E8F5E9, #A5D6A7)",
        color: "#1B5E20",
        borderRadius: "20px",
        padding: "25px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
        textAlign:"center"}}>
        <h1>{props.name}</h1>
        <img src={props.image} alt={props.name} width="220" height="200" style={{borderRadius: "15px",marginTop: "10px"}}/>
        <h3 style={{fontSize:'25px'}}>₹{props.price}</h3>
        <button style={{
            backgroundColor: "#1B5E20",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            marginTop: "20px",
            boxShadow: "0 5px 12px rgba(0,0,0,0.3)",
        }}>Buy Now</button>
    </div>
    </>
    
  )
}

export default Cards