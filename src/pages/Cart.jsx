import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cartItems, removeFromCart, updateQty } = useContext(CartContext);
    const navigate = useNavigate();

    const total = cartItems.reduce(
        (acc, item) => acc + item.qty * parseInt(item.price.replace("$", "")),
        0
    );

    return (
        <section className="section-container px-4 my-16">

            <h1 className="text-3xl font-bold mb-8">Your Cart 🛒</h1>

            {cartItems.length === 0 ? (
                <p className="text-gray-500">Cart is empty</p>
            ) : (
                <div className="grid md:grid-cols-3 gap-8">

                    {/* ITEMS */}
                    <div className="md:col-span-2 space-y-6">

                        {cartItems.map(item => (
                            <div key={item.id} className="flex gap-4 items-center bg-white p-4 rounded-xl shadow">

                                <img src={item.image} className="w-24 h-24 object-cover rounded" />

                                <div className="flex-1">
                                    <h3 className="font-semibold">{item.name}</h3>
                                    <p className="text-gray-500">{item.price}</p>

                                    {/* QTY */}
                                    <div className="flex items-center gap-3 mt-2">
                                        <button onClick={() => updateQty(item.id, "dec")} className="px-2 border">-</button>
                                        <span>{item.qty}</span>
                                        <button onClick={() => updateQty(item.id, "inc")} className="px-2 border">+</button>
                                    </div>
                                </div>

                                <button onClick={() => removeFromCart(item.id)} className="text-red-500">
                                    <FaTrash />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* SUMMARY */}
                    <div className="bg-white p-6 rounded-xl shadow h-fit">
                        <h2 className="text-xl font-semibold mb-4">Summary</h2>

                        <p className="flex justify-between mb-2">
                            <span>Total:</span>
                            <span>${total}</span>
                        </p>

                        <button
    onClick={() => navigate('/checkout')}
    className="w-full bg-primary text-white py-2 rounded mt-4 hover:scale-105 transition"
>
    Checkout
</button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Cart;