import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

import '../components/navBar.css'

function NavBar() {

    const location = useLocation();

    return (
        <nav>
            <Link className='home-btn' to="/"><img src='src\assets\logo.svg' /></Link>
            <div className="page-link-container">
                <Link className='page-link' to='/revle'>
                    <span className={location.pathname === "/revle" || location.pathname === "/" ? "link-text-content-active" : "link-text-content"}>
                        Revle
                    </span>
                </Link >
            </div>
            <div className="page-link-container">
                <Link className='page-link' to='/five-rounds'>
                    <span className={location.pathname === "/five-rounds" ? "link-text-content-active" : "link-text-content"}>Five rounds</span>
                </Link >
            </div>
        </nav >
    )
}

export default NavBar