import React, { useContext, useEffect, useState } from 'react';
import bannerImg from '../../assets/banner.png';
import { FaSearch } from 'react-icons/fa';
import { ThemeContext } from '../../context/ThemeContext';
import { BsMoon, BsSun } from 'react-icons/bs';
import TooltipButton from '../../components/TooltipButton';

const Hero = () => {
    const { isDarkMode, toggleTheme } = useContext(ThemeContext);

    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setAnimate(true);
        }, 200);
    }, []);

    return (
        <section
            className="relative h-screen bg-cover bg-center text-white overflow-hidden"
            style={{ backgroundImage: `url(${bannerImg})` }}
        >

            {/* CONTENT */}
            <div className="relative md:pt-48 pt-28 px-4 text-center md:w-1/2 mx-auto space-y-6">

                {/* HEADING */}
                <h1
                    className={`text-3xl sm:text-4xl lg:text-6xl font-semibold leading-snug transition-all duration-1000 ease-out
                    ${animate
                            ? 'opacity-100 scale-100 tracking-normal translate-y-0'
                            : 'opacity-0 scale-75 tracking-widest translate-y-10'
                        }`}
                >
                    Make your interior more minimalistic & modern
                </h1>

                {/* SUBTEXT */}
                <p
                    className={`text-base sm:text-lg lg:text-xl md:w-3/4 mx-auto transition-all duration-1000 delay-200
                    ${animate
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-10'
                        }`}
                >
                    Turn your room with panto into a lot more minimalist and modern with ease and speed
                </p>

                {/* SEARCH */}
                <div
                    className={`relative inline-block z-30 transition-all duration-1000 delay-300
                    ${animate
                            ? 'opacity-100 scale-100 translate-y-0'
                            : 'opacity-0 scale-75 translate-y-10'
                        }`}
                >
                    <input
                        type="text"
                        placeholder="Search furniture"
                        className="w-full sm:w-80 px-6 py-2 bg-white/25 backdrop-blur-md rounded-full border border-gray-300 text-white placeholder-gray-200 focus:outline-none"
                    />

                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-primary rounded-full cursor-pointer hover:scale-110 transition">
                        <FaSearch />
                    </div>
                </div>
            </div>

            {/* OVERLAY */}
            <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-white via-transparent to-transparent blur-sm"></div>

            {/* TOOLTIP BUTTONS */}
            <div className="hidden xl:block absolute bottom-40 left-24">
                <TooltipButton position="bottom" />
            </div>
            <div className="hidden xl:block absolute bottom-52 left-96">
                <TooltipButton position="bottom" />
            </div>
            <div className="hidden xl:block absolute bottom-24 right-[820px]">
                <TooltipButton position="bottom" />
            </div>

            {/* DARK MODE BUTTON */}
            {/* DARK MODE BUTTON (SLIGHTLY DOWN) */}
<div className="absolute top-12 right-6 sm:top-16 sm:right-10 z-40">
    <button
        onClick={toggleTheme}
        className="bg-black/70 backdrop-blur-md p-4 sm:p-5 rounded-full hover:scale-110 transition duration-300 shadow-lg"
    >
        {isDarkMode ? (
            <BsSun className="text-yellow-300 text-2xl sm:text-3xl" />
        ) : (
            <BsMoon className="text-white text-2xl sm:text-3xl" />
        )}
    </button>
</div>
        </section>
    );
};

export default Hero;