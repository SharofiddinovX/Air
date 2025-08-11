import React from 'react'
import './Fotr.css'
export const Fotr = () => {
  return (
    <div>
        <div className="fotr">
            <div className="fotr-img">
                <img src="./img/Frame 2.png" alt="" />
            </div>

           <div className='fotr-line'>
            <hr  className='hr'/>
           </div>

           <div className="fotr-text">
            <div className="news">
                <a className='linkd' href="">SERVICES </a>
                <a className='linkd' href="">ABOUT US</a>
                <a className='linkd' href="">NEWS </a>
                <a className='linkd' href="">CONTACT</a>
            </div>
            <div className="air">
                <p>© 2021 Air. All rights reserved.</p>
            </div>
           </div>
        </div>
    </div>
  )
}
