import React, { useState, useEffect, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import {
    FaBars,
    FaShoppingBag,
    FaTimes,
    FaHeart,
    FaUser
} from 'react-icons/fa';
import { CartContext } from '../context/CartContext';
import logo from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';

// Nav Items
const navItems = [
    { path: '/', label: 'Furniture' },
    { path: '/shop', label: 'Shop' },
     { path: '/gallery', label: 'Gallery' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
   
];


// Nav Items Component
const NavItems = ({ toggleMenu, startIndex = 0 }) => {
    return (
        <>
            {navItems.map((item, index) => (
                <li
                    key={index}
                    onClick={toggleMenu}
                    className="opacity-0 animate-slideIn"
                    style={{
                        animationDelay: `${(startIndex + index) * 0.15}s`,
                        animationFillMode: 'forwards'
                    }}
                >
                    <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                            isActive
                                ? 'text-primary font-semibold'
                                : 'hover:text-primary transition duration-300'
                        }
                    >
                        {item.label}
                    </NavLink>
                </li>
            ))}
        </>
    );
};

const Navbar = () => {
    const navigate = useNavigate();
    const { cartCount } = useContext(CartContext);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>
            <header className={`fixed top-0 left-0 w-full z-50 transition duration-300 ${
               isScrolled 
  ? 'bg-white shadow-md text-black' 
  : 'bg-transparent text-white drop-shadow-md'
            }`}>

                <nav className="max-w-screen-2xl mx-auto py-4 px-6 flex justify-between items-center">

                    {/* LOGO */}
                    <NavLink
                        to="/"
                        className="flex items-center gap-2 font-bold text-lg opacity-0 animate-slideIn"
                        style={{ animationDelay: '0s', animationFillMode: 'forwards' }}
                    >
                        <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
                        Furniture
                    </NavLink>

                    {/* Desktop */}
                    <ul className="hidden md:flex items-center gap-8">

                        {/* Nav Links */}
                        <NavItems startIndex={1} />

                        {/* Wishlist */}
                        <li
    onClick={() => navigate('/wishlist')}
    className="opacity-0 animate-slideIn cursor-pointer"
    style={{ animationDelay: `${(navItems.length + 1) * 0.15}s`, animationFillMode: 'forwards' }}
>
    <FaHeart className="text-xl hover:text-red-500 transition duration-300" />
</li>

                        {/* Cart */}
                        <li
    onClick={() => navigate('/cart')}
    className="relative opacity-0 animate-slideIn cursor-pointer"
>
    <FaShoppingBag className="text-xl hover:text-primary transition" />
    <sup className="absolute -top-2 -right-3 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
        {cartCount}
    </sup>
</li>

                        {/* Login */}
<li
    className="opacity-0 animate-slideIn"
    style={{
        animationDelay: `${(navItems.length + 3) * 0.15}s`,
        animationFillMode: 'forwards'
    }}
>
    <button
        onClick={() => navigate('/login')}
        className="flex items-center gap-2 border px-4 py-1.5 rounded-lg hover:bg-primary hover:text-white transition duration-300 hover:scale-105"
    >
        <FaUser />
        Login
    </button>
</li>

{/* Signup */}
<li
    className="opacity-0 animate-slideIn"
    style={{
        animationDelay: `${(navItems.length + 4) * 0.15}s`,
        animationFillMode: 'forwards'
    }}
>
    <button
        onClick={() => navigate('/signup')}
        className="bg-primary text-white px-4 py-1.5 rounded-lg hover:scale-105 transition duration-300 active:scale-95"
    >
        Sign Up
    </button>
</li>

</ul>

                    {/* Mobile Toggle */}
                    <div className="md:hidden text-xl cursor-pointer" onClick={toggleMenu}>
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </div>
                </nav>

                {/* Mobile Menu */}

<div
    className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-90 flex flex-col items-start justify-center gap-8 text-white transform transition-transform duration-500 ${
        isMenuOpen ? 'translate-x-0' : '-translate-x-full'
    }`}
>

    {/* CLOSE BUTTON */}
    <button
        onClick={toggleMenu}
        className="absolute top-6 right-6 text-2xl hover:rotate-90 transition duration-300"
    >
        <FaTimes />
    </button>

    <ul className="flex flex-col items-start gap-6 text-lg">
        <NavItems toggleMenu={toggleMenu} startIndex={0} />

        <li className="mt-4">
            <FaHeart className="text-xl hover:text-red-500 transition" />
        </li>

        <li className="relative">
            <FaShoppingBag className="text-xl" />
            <sup className="absolute -top-2 -right-3 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {cartCount}
            </sup>
        </li>

        <li>
          <button onClick={() => navigate('/login')} className="flex items-center gap-2 border px-4 py-1.5 rounded-lg hover:bg-primary hover:text-white transition">
  <FaUser />
  Login
</button>
</ li>
<li>
<button onClick={() => navigate('/signup')} className="bg-primary text-white px-4 py-1.5 rounded-lg hover:scale-105 transition">
  Sign Up
</button>
        </li>
    </ul>
</div>
            </header>

            {/* Animation */}
            <style>
                {`
                @keyframes slideIn {
                    0% {
                        opacity: 0;
                        transform: translateX(-60px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                .animate-slideIn {
                    animation: slideIn 0.5s ease forwards;
                }
                `}
            </style>
        </>
    );
};

export default Navbar;