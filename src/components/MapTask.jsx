import React from 'react'


function MapTask() {
    const shop = [
        {
            image:"/customCakes.jpeg",
            name:"Custom Cakes",
            price:100
        },
        {
            image:"/cookies.jpeg",
            name:"Cookies",
            price:100
        },
        {
            image:"/croissant.jpeg",
            name:"Croissant",
            price:100
        },
        {
            image:"/cupcakes.jpeg",
            name:"Cup Cake",
            price:100
        },
        {
            image:"/donuts.jpeg",
            name:"Donuts",
            price:100
        },
        {
            image:"/macarons.jpeg",
            name:"Macarons",
            price:100
        },
        {
            image:"/fruitTart.jpeg",
            name:"Fruit Tarts",
            price:100
        },
        {
            image:"/brownies.jpeg",
            name:"Brownies",
            price:100
        }
    ]
  return (
    <div>
        <div className='navbar'>
            <h1>The Sweet Spot</h1>
            <ul className='list'>
                <li>Home</li>
                <li>About</li>
                <li>Products</li>
                <li>Contact</li>
            </ul>
        </div>
        <div className='banner'>
            <img src="/bannerpink.png" alt="Cake Banner" />
        </div>
        <div className='container'>
            {shop.map((cake,i)=>(
            <div className='card' key={i}>
                <img src={cake.image} alt={cake.name} />
                <h1>{cake.name}</h1>
                <h3>{cake.price}</h3>
                <button>Order Now</button>
            </div>
            ))}
        </div>
    </div>
  )
}

export default MapTask