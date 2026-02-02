import React from 'react'

function Card({ name, price, image }) {
  return (
    <div className="card">
      <img src={image} alt="" />
      <div className='content'>
        <h2>{name}</h2>
        <p>Цена: {price} сом</p>
        <button>Купить</button>
      </div>
    </div>
  )
}

export default Card
