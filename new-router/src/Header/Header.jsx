import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <div>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/servis">Servis</Link>
            <Link to="/contact">Contact</Link>
        </div>
    )
}

export default Header
