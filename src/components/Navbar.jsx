import React from 'react'
import { useState } from 'react';
import logo from '../assets/forenzy.png'
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { logout, getCurrentUser, isAuthenticated } from '../utils/auth';

import './Navbar.css'
function Navbar() {
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    const user = getCurrentUser();
    const plan = user?.subscriptionPlan;
    const name = user?.firstName;

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };


    return (
        <>
            {
                isAuthenticated() ?
                    <>
                        <nav className="navbar">
                            <div className="navbar-container">
                                <div className="nav-left">
                                    <img src={logo} alt="" />
                                </div>


                                <ul className={`nav-center ${menuOpen ? 'active' : ''}`}>
                                    <li><NavLink to={'/dashboard'} className={({ isActive }) => (isActive ? 'active-link' : 'passive-link')}>Dashboard</NavLink></li>
                                    <li><NavLink to={'/scan'} className={({ isActive }) => (isActive ? 'active-link' : 'passive-link')}>Scan</NavLink></li>
                                    <li><NavLink to={'/report'} className={({ isActive }) => (isActive ? 'active-link' : 'passive-link')}>Reports</NavLink></li>
                                </ul>

                                <ul className={`nav-right ${menuOpen ? 'active' : ''}`}>
                                    <li><NavLink className='subscription' to={plan ? undefined : 'plans'}>{plan ? plan : 'Select'} Plan</NavLink></li>
                                    {name ?
                                        <li className='profile' onClick={() => setShowDropdown(!showDropdown)}>
                                            <p>{name.charAt(0).toUpperCase()}</p>
                                            {showDropdown && (
                                                <div className="dropdown" id="profileDropdown">
                                                    <a href="#">{name ? name : 'Unknown'}</a>
                                                    <a href="#" onClick={handleLogout}>Logout</a>
                                                </div>
                                            )}

                                        </li>
                                        : ''}
                                </ul>
                            </div>
                        </nav>
                        <hr />
                    </> : null
            }
        </>
    )
}

export default Navbar