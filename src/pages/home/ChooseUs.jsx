import React, { useEffect, useState } from 'react';
import Button from '../../components/Button';

const ChooseUs = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 200);
    }, []);

    const items = [
        {
            title: "Luxury facilities",
            desc: "The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities."
        },
        {
            title: "Affordable Price",
            desc: "We provide the best furniture solutions at affordable prices without compromising quality."
        },
        {
            title: "Many Choices",
            desc: "We offer a wide variety of furniture styles to match your needs and preferences."
        }
    ];

    return (
        <section className="section-container px-4 sm:px-6 lg:px-10">
            <div className="my-16 sm:my-20 lg:my-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-8 md:gap-12">

                {/* LEFT TITLE */}
                <div
                    className={`text-3xl sm:text-4xl font-bold leading-snug transition-all duration-700
                    ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                >
                    Why <br /> Choosing Us
                </div>

                {/* CARDS */}
                {items.map((item, index) => (
                    <div
                        key={index}
                        className={`bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2
                        ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                        style={{
                            transitionDelay: `${index * 200}ms`
                        }}
                    >
                        <h3 className="text-xl sm:text-2xl font-semibold mb-3">
                            {item.title}
                        </h3>

                        <p className="text-sm sm:text-base mb-4 text-gray-600">
                            {item.desc}
                        </p>

                        <div className="transform hover:scale-105 transition duration-300">
                            <Button text="More Info" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ChooseUs;