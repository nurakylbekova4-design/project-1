import React from 'react'
import "./Header.css"
 import { Link } from 'react-router-dom'
function Header() {
  return (
    <div>
      Header
      <Link to="/service">Service</Link>
    </div>
  )
}

export default Header
