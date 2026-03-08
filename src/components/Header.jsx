import React from 'react'
import logo from '../assets/sariq.logo.jpg'
import { NavLink } from 'react-router-dom'
import { FaUser } from 'react-icons/fa'


const Header = () => {
    return (
        <div>
            <header className='p-[80px]'>
                <div className="logo ">

                    <a href="/"><img className='w-[120px] h-[40px] rounded-[30px] object-cover cursor-pointer' src={logo} alt="" /></a>

                    <div className="navbar">
                        <nav>
                            <ul>
                                <li>
                                    <NavLink className={({ isActive }) => (isActive ? 'text-[#F54748] font-bold' : 'text-[#000000]')} to="/">Home</NavLink>
                                </li>
                                <li>
                                    <NavLink className={({ isActive }) => (isActive ? 'text-[#F54748] font-bold' : 'text-[#000000]')} to="/about">About</NavLink>
                                </li>
                                <li>
                                    <NavLink className={({ isActive }) => (isActive ? 'text-[#F54748] font-bold' : 'text-[#000000]')} to="/contact">Contact</NavLink>
                                </li>
                            </ul>
                        </nav>

                    </div>


                </div>
                <FaUser />
            </header>

        </div>
    )
}

export default Header
