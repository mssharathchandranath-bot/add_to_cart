import React from 'react'
import "./Nav.css"
import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <>
    
    <div className='header'>
      <Link className='link' to="/">
      <ul>Home</ul>
      </Link>
      <ul>Service</ul>
      <ul>Help</ul>

      <Link className='link' to="/Cart">
      <ul>Cart</ul>
      </Link>
    </div>
    
    </>
  )
}
