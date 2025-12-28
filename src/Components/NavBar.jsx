import { NavLink } from "react-router-dom";
import   Wrapper from '../assets/wrappers/Navbar'
import React from 'react'

export const NavBar = () => {
  return (
      <nav>
          <Wrapper>
          <div className="nav-center">
              <span className="logo">MixMatcher</span>   
              <div className="nav-links">
                  <NavLink to='/' className='nav-link' >Home</NavLink>
                  <NavLink to='/about' className='nav-link' >About</NavLink>
                   <NavLink to='/newsletter' className='nav-link' >NewsLetter</NavLink>
             </div>
              </div>
              </Wrapper>
  
    </nav>
  )
}


