import React from 'react'
import './Card.css'
export const Card = ({img , Cardh5 , text}) => {
  return (
    <div className='container2'>
        <img src={img} alt="" />
        <div className="pp">
                 <h1 className='h5'>{Cardh5}</h1>
       <p className='p11'>{text}</p>
       </div>

    </div>
  )
}
