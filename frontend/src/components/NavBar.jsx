import React from 'react'
import { Link } from 'react-router-dom'

function NavBar() {
    return (
        <nav>
            <Link className='home-btn' to="/">Home</Link>
            <Link className='page' to='/revle'>Revle</Link >
        </nav>
    )
}

export default NavBar