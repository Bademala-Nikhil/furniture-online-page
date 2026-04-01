import React, { useContext, useEffect, useState } from 'react';
import { FiPlus } from "react-icons/fi";
import Rating from '../../components/Rating';
import { CartContext } from '../../context/CartContext';
import { getImgUrl } from '../../utils/getImgUrl';

const ProductCard = ({ product, index = 0 }) => {
    const { addToCart } = useContext(CartContext);
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 100);
    }, []);

    return (
        <div
            className={`transition-all duration-700 transform
            ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{ transitionDelay: `${index * 120}ms` }}
        >

            {/* IMAGE */}
            <div className='bg-[#FAFAFA] overflow-hidden rounded-lg'>
                <img
                    src={getImgUrl(`${product.imageUrl}`)}
                    alt={product.name}
                    className="w-full h-full object-cover px-8 py-2 rounded transition duration-500 hover:scale-110"
                />
            </div>

            {/* CONTENT */}
            <div className="p-5 dark:bg-black bg-white shadow-sm rounded-b-lg transition duration-300 hover:shadow-lg">

                <h4 className='text-sm text-gray-500 mb-1'>
                    {product.category}
                </h4>

                <h3 className="font-semibold text-lg sm:text-xl mb-2">
                    {product.name}
                </h3>

                <Rating rating={product.rating} />

                <div className='mt-4 flex justify-between items-center'>

                    <p className="text-secondary dark:text-white font-bold text-lg">
                        <sup>$</sup> {product.price}
                    </p>

                    {/* ADD BUTTON */}
                    <button
                        className='bg-secondary p-2 rounded-full text-white transition-all duration-300 hover:scale-110 active:scale-95 hover:bg-primary'
                        onClick={() =>
                            addToCart({
                                id: product.id,
                                name: product.name,
                                price: `$${product.price}`,
                                image: getImgUrl(product.imageUrl)
                            })
                        }
                    >
                        <FiPlus className="text-lg" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;