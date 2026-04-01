import React, { useEffect, useState } from 'react';
import expriencesImg from "../../assets/expricences.png";
import Button from '../../components/Button';

const Expricences = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 200);
    }, []);

    return (
        <section className="my-16 sm:my-20 lg:my-24 section-container px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between md:gap-16 gap-10">

            {/* IMAGE */}
            <div
                className={`w-full md:w-1/2 md:h-[500px] lg:h-[550px] transition-all duration-1000 ease-out
                ${animate ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-10 scale-95'}`}
            >
                <img
                    src={expriencesImg}
                    alt="experience"
                    className="h-full w-full object-cover rounded-xl shadow-md hover:scale-105 transition duration-500"
                />
            </div>

            {/* TEXT CONTENT */}
            <div
                className={`w-full md:w-1/2 transition-all duration-1000 delay-200 ease-out
                ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            >
                <h3 className="text-base sm:text-lg font-semibold text-primary mb-3">
                    Experiences
                </h3>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 capitalize leading-snug">
                    we provide you the best experience
                </h2>

                <p className="text-sm sm:text-base text-secondary dark:text-white mb-6 md:w-5/6">
                    You don’t have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and luxurious style and with premium quality materials
                </p>

                <div className="transform hover:scale-105 transition duration-300">
                    <Button text="More Info" />
                </div>
            </div>
        </section>
    );
};

export default Expricences;