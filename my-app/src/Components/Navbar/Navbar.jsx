import React from 'react'
import './Navbar.css'
export const Navbar = () => {
  return (
    <div className="container">
   <div className="nav">
    <div className="nav-logo"><img src="./img/Logo (12).png" alt="" /></div>
    <div className="nav-links">
        <ul className='links'>
            <a href=""><li className='linklar'>Home</li></a>
            <a href=""><li className='linklar'>Booking</li></a>
            <a href=""><li className='linklar'>Private Jet</li></a>
            <a href=""><li className='linklar'>Spefication</li></a>
            <a href=""><li className='linklar'>Luxury Chartes</li></a>
            <a href=""><li className='linklar'>Membership</li></a>
            <a href=""><li className='linklar'>Register</li></a>

        </ul>
     </div>
    <button className="but">Sign In</button>

   </div>
   <div className="text">
   <h1 className='h1'>
   Enjoy Reserved
   Overhead bin space
   </h1>
   <p className='p1'>Explore Now </p></div>
   </div>
  )
}
