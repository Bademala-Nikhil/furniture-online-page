import React, { useEffect, useState, useContext } from 'react';
import { FaHeart, FaTrash } from 'react-icons/fa';
import { CartContext } from "../context/CartContext";
import chair from "../assets/products/chair-3.png";
import tabel from "../assets/material3.png";
import sofa from "../assets/products/sofa-2.png";

const Wishlist = () => {

    const { addToCart } = useContext(CartContext); // ✅ FIXED

    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 200);
    }, []);

    const items = [
        {
            id: 1,
            name: "Modern Chair",
            price: "$120",
            image: chair
        },
        {
            id: 2,
            name: "Wooden Table",
            price: "$250",
            image: tabel
        },
        {
            id: 3,
            name: "Luxury Sofa",
            price: "$500",
            image: sofa
        }
    ];

    return (
        <section className="section-container px-4 sm:px-6 lg:px-10 my-16">

            {/* HEADING */}
            <div className={`text-center mb-10 transition-all duration-700
                ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                    Your Wishlist ❤️
                </h1>
                <p className="text-gray-500 mt-2">
                    Save your favorite furniture items
                </p>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {items.map((item, index) => (
                    <div
                        key={item.id}
                        className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2
                        ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        style={{ transitionDelay: `${index * 200}ms` }}
                    >
                        <div className="relative">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-60 object-cover rounded-t-xl"
                            />

                            <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:scale-110 transition">
                                <FaHeart className="text-red-500" />
                            </button>
                        </div>

                        <div className="p-4">
                            <h3 className="text-lg font-semibold mb-2">
                                {item.name}
                            </h3>

                            <p className="text-gray-500 mb-4">
                                {item.price}
                            </p>

                            <div className="flex justify-between items-center">
                                <button
                                    onClick={() => addToCart(item)}
                                    className="bg-primary text-white px-4 py-1.5 rounded-lg hover:scale-105 transition"
                                >
                                    Add to Cart
                                </button>

                                <button className="text-red-500 hover:scale-110 transition">
                                    <FaTrash />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
};

export default Wishlist;