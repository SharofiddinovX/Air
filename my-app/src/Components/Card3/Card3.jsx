import React from 'react'
import './Card3.css'
export const Card3 = ({img, text, Cardp}) => {
  return (
    <div className="card">
        <img className='img11' src={img} alt="" />
        <div className="ppp">
        <h4 className='text'>{text}</h4>
        <p className='Cardp'>{Cardp}</p>
        </div>
    </div>
  )
}
