import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/servise">Servise</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/image">Image</Link>

    </div>
  )
}

export default Header
