import React, { useEffect, useState } from 'react';

import material3 from "../../assets/material3.png";
import material1 from "../../assets/material1.png";
import material2 from "../../assets/material2.png";
import Button from '../../components/Button';

const Materials = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 200);
    }, []);

    return (
        <section className="my-16 sm:my-20 lg:my-24 section-container px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between md:gap-16 gap-10">

            {/* TEXT */}
            <div
                className={`w-full md:w-1/2 transition-all duration-1000 ease-out
                ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            >
                <h3 className="text-base sm:text-lg font-semibold text-primary mb-3">
                    Materials
                </h3>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 capitalize leading-snug md:w-4/5">
                    Very serious materials for making furniture
                </h2>

                <p className="text-sm sm:text-base text-secondary dark:text-white mb-6 md:w-5/6">
                    Because panto was very serious about designing furniture for our environment,
                    using a very expensive and famous capital but at a relatively low price
                </p>

                <div className="transform hover:scale-105 transition duration-300">
                    <Button text="More Info" />
                </div>
            </div>

            {/* IMAGES */}
            <div className="w-full md:w-1/2 grid grid-cols-2 md:grid-cols-3 gap-4 items-end">

                {/* LEFT STACK */}
                <div className="flex flex-col gap-4">

                    {/* IMG 1 */}
                    <img
                        src={material1}
                        alt="material1"
                        className={`rounded-xl shadow-md transition-all duration-700 hover:scale-105
                        ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        style={{ transitionDelay: '200ms' }}
                    />

                    {/* IMG 2 */}
                    <img
                        src={material2}
                        alt="material2"
                        className={`rounded-xl shadow-md transition-all duration-700 hover:scale-105
                        ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        style={{ transitionDelay: '400ms' }}
                    />
                </div>

                {/* BIG IMAGE */}
                <div className="col-span-1 md:col-span-2">
                    <img
                        src={material3}
                        alt="material3"
                        className={`w-full h-[250px] sm:h-[300px] md:h-[500px] object-cover rounded-xl shadow-lg transition-all duration-1000 hover:scale-105
                        ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                        style={{ transitionDelay: '600ms' }}
                    />
                </div>
            </div>
        </section>
    );
};

export default Materials;