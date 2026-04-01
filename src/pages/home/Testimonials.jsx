import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import testimonialBG1 from '../../assets/testimonial1.png';
import testimonialBG2 from '../../assets/testimonial2.png';
import testimonialBG3 from '../../assets/testimonial3.png';

import reviewer1 from '../../assets/reviewer1.png';
import reviewer2 from '../../assets/reviewer2.png';
import reviewer3 from '../../assets/reviewer3.png';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import Rating from '../../components/Rating';

const Testimonials = () => {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 200);
    }, []);

    const reviews = [
        {
            name: 'John Doe',
            review: 'Panto made my room feel more alive and minimalist. Highly recommend!',
            image: reviewer1,
            coverImg: testimonialBG1,
            rating: 4,
        },
        {
            name: 'Jane Smith',
            review: 'Great designs and superb service! I love my new living space.',
            image: reviewer2,
            coverImg: testimonialBG2,
            rating: 5,
        },
        {
            name: 'Michael Brown',
            review: 'Very easy to work with. Turned my home into a cozy, modern sanctuary!',
            image: reviewer3,
            coverImg: testimonialBG3,
            rating: 4,
        },
        {
            name: 'Alex',
            review: 'Amazing quality and beautiful design!',
            image: reviewer1,
            coverImg: testimonialBG1,
            rating: 5,
        },
    ];

    return (
        <div className="section-container px-4 sm:px-6 lg:px-10 overflow-hidden">

            {/* HEADING */}
            <div
                className={`text-center mb-10 transition-all duration-1000
                ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
                <p className="text-primary uppercase tracking-wider text-sm sm:text-base">
                    Testimonials
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                    What Our Clients Say
                </h2>
            </div>

            {/* SWIPER */}
            <Swiper
                slidesPerView={1}
                spaceBetween={15}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
                breakpoints={{
                    640: { slidesPerView: 1, spaceBetween: 20 },
                    768: { slidesPerView: 2, spaceBetween: 25 },
                    1024: { slidesPerView: 3, spaceBetween: 20 },
                }}
                navigation={true}
                modules={[Pagination, Autoplay, Navigation]}
                className="max-w-7xl mx-auto"
            >
                {reviews.map((review, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className={`bg-cover bg-no-repeat rounded-xl overflow-hidden transition-all duration-700 transform hover:scale-105
                            ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            style={{
                                backgroundImage: `url(${review.coverImg})`,
                                transitionDelay: `${index * 200}ms`
                            }}
                        >
                            <div className="h-[400px] sm:h-[450px] md:h-[520px] flex justify-center items-center p-4">

                                <div className="bg-white rounded-xl w-full sm:w-4/5 p-5 relative shadow-lg hover:shadow-2xl transition">

                                    {/* PROFILE IMAGE */}
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="w-16 h-16 sm:w-20 sm:h-20 absolute -top-8 left-1/2 -translate-x-1/2 rounded-full ring-4 ring-primary object-cover"
                                    />

                                    <div className="mt-12 text-center">

                                        <h3 className="text-base sm:text-lg font-semibold text-black">
                                            {review.name}
                                        </h3>

                                        <p className="text-sm text-gray-500 mb-2">
                                            Verified Customer
                                        </p>

                                        <p className="text-sm sm:text-base text-gray-600 mb-4">
                                            "{review.review}"
                                        </p>

                                        <div className="flex justify-center">
                                            <Rating rating={review.rating} />
                                        </div>

                                    </div>
                                </div>

                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Testimonials;