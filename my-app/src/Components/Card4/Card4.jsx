import React from 'react'
import './Card4.css'
export const Card4 = ({img4, Card4p}) => {
  return (
    <div className="d">
      <img className='img4'   src={img4} alt="" />
      <p className='Card4p'>{Card4p}</p>
    </div>
  )
}
