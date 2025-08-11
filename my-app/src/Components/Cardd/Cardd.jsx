import React from 'react'
import './Cardd.css'
export const Cardd = ({name,ppp,ppp1,ppp2,ppp3,ppp4,ppp5,ppnarx,pptugma }) => {
  return (
   <div className="container3">
<h3 className="name">{name}</h3>
<p className="ppp">{ppp}</p>
<p className="ppp1">{ppp1}</p>
<p className="ppp2">{ppp2}</p>
<p className="ppp3">{ppp3}</p>
<p className="ppp4">{ppp4}</p>
<p className="ppp5">{ppp5}</p>
<h2 className='ppnarx' >{ppnarx}</h2>
<button className="pptugma">{pptugma}</button>
   </div>
  )
}
