import React from 'react'
import logo from '../assets/sariq.logo.jpg'
import { NavLink } from 'react-router-dom'

const Header = () => {
    return (
        <div>
            <header className='p-[80px] flex items-center justify-between'>
                    <div className="flex items-center justify-between">
                        <div className="logo">
                            <a href="/"><img className='w-[200px] rounded-[30px] object-cover cursor-pointer' src={logo} alt="" /></a>
                        </div>
                        <nav>
                            <ul className='flex items-center gap-[30px] text-[18px] font-medium'>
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
            </header>

        </div>
    )
}

export default Header
