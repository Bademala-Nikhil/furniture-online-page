import React, { useEffect, useState } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 200);
    }, []);

    return (
        <footer className="bg-secondary-bg text-black dark:bg-gray-800 dark:text-white pt-16 sm:pt-20 pb-6 mt-10 overflow-hidden">

            {/* TOP GRID */}
            <div className="section-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 px-4 sm:px-6 lg:px-10">

                {/* LOGO */}
                <div
                    className={`md:col-span-2 transition-all duration-700
                    ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: '0ms' }}
                >
                    <h2 className="text-xl sm:text-2xl font-bold mb-4">Furniture</h2>
                    <p className="text-sm sm:text-base md:mr-12 text-gray-600 dark:text-gray-300">
                        YourCompany is dedicated to providing the best quality products to enhance your home and lifestyle. We combine style and comfort to transform your living spaces into modern sanctuaries.
                    </p>
                </div>

                {/* QUICK LINKS */}
                <div
                    className={`transition-all duration-700
                    ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: '200ms' }}
                >
                    <h3 className="text-lg sm:text-xl font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm sm:text-base">
                        <li>
                            <a href="#" className="hover:text-primary transition">About Us</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary transition">Services</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary transition">Contact</a>
                        </li>
                    </ul>
                </div>

                {/* CUSTOMER CARE */}
                <div
                    className={`transition-all duration-700
                    ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: '400ms' }}
                >
                    <h3 className="text-lg sm:text-xl font-semibold mb-4">Customer Care</h3>
                    <ul className="space-y-2 text-sm sm:text-base">
                        <li>
                            <a href="#" className="hover:text-primary transition">FAQ</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary transition">Returns</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary transition">Support</a>
                        </li>
                    </ul>
                </div>

                {/* SOCIAL */}
                <div
                    className={`transition-all duration-700
                    ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    style={{ transitionDelay: '600ms' }}
                >
                    <h3 className="text-lg sm:text-xl font-semibold mb-4">Follow Us</h3>
                    <div className="flex flex-col space-y-3 text-sm sm:text-base">
                        <a href="#" className="flex items-center gap-2 hover:text-primary transition">
                            <FaFacebookF /> <span>Facebook</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:text-primary transition">
                            <FaTwitter /> <span>Twitter</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:text-primary transition">
                            <FaInstagram /> <span>Instagram</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* BOTTOM */}
            <div
                className={`mt-10 section-container flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 px-4 sm:px-6 lg:px-10 border-t border-gray-300 pt-4 transition-all duration-700
                ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: '800ms' }}
            >
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                    © {new Date().getFullYear()} Furniture. All rights reserved.
                </p>

                <div className="flex gap-4 text-sm sm:text-base">
                    <Link to="/" className="hover:text-primary transition">
                        Terms & Conditions
                    </Link>
                    <Link to="/" className="hover:text-primary transition">
                        Privacy Policy
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;