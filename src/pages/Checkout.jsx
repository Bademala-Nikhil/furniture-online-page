import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
    const { cartItems } = useContext(CartContext);

    const [form, setForm] = useState({
        name: '',
        address: '',
        city: '',
        zip: '',
        payment: 'card',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const [showConfirm, setShowConfirm] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimate(true), 200);
    }, []);

    const total = cartItems.reduce(
        (acc, item) => acc + item.qty * parseInt(item.price.replace("$", "")),
        0
    );

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = () => {
        if (!form.name || !form.address || !form.city || !form.zip) {
            alert("Please fill all fields");
            return;
        }
        setShowConfirm(true);
    };

    const confirmOrder = () => {
        setOrderPlaced(true);
        setShowConfirm(false);
    };

    return (
        <section className="section-container px-4 my-16">

            <h1 className={`text-2xl sm:text-3xl font-bold mb-8 transition-all duration-700
            ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                Checkout 🧾
            </h1>

            <div className="grid md:grid-cols-2 gap-8">

                {/* FORM */}
                <div className={`bg-white p-6 rounded-xl shadow transition-all duration-700
                ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>

                    <h2 className="text-xl font-semibold mb-4">Shipping Details</h2>

                    <div className="space-y-4">
                        <input name="name" placeholder="Full Name" onChange={handleChange} className="w-full border p-2 rounded" />
                        <input name="address" placeholder="Address" onChange={handleChange} className="w-full border p-2 rounded" />
                        <input name="city" placeholder="City" onChange={handleChange} className="w-full border p-2 rounded" />
                        <input name="zip" placeholder="ZIP Code" onChange={handleChange} className="w-full border p-2 rounded" />
                    </div>

                    {/* PAYMENT */}
                    <h2 className="text-xl font-semibold mt-6 mb-3">Payment</h2>

                    <div className="space-y-2">
                        <label className="flex gap-2">
                            <input type="radio" name="payment" value="card" checked={form.payment === 'card'} onChange={handleChange} />
                            Card Payment
                        </label>

                        <label className="flex gap-2">
                            <input type="radio" name="payment" value="cod" checked={form.payment === 'cod'} onChange={handleChange} />
                            Cash on Delivery
                        </label>
                    </div>

                    {/* CARD UI */}
                    {form.payment === 'card' && (
                        <div className="mt-4 space-y-3">
                            <input name="cardNumber" placeholder="Card Number" onChange={handleChange} className="w-full border p-2 rounded" />
                            <div className="flex gap-3">
                                <input name="expiry" placeholder="MM/YY" onChange={handleChange} className="w-1/2 border p-2 rounded" />
                                <input name="cvv" placeholder="CVV" onChange={handleChange} className="w-1/2 border p-2 rounded" />
                            </div>
                        </div>
                    )}
                </div>

                {/* SUMMARY */}
                <div className={`bg-white p-6 rounded-xl shadow h-fit transition-all duration-700 delay-200
                ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>

                    <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                    <div className="space-y-3 mb-4">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span>{item.name} x{item.qty}</span>
                                <span>${parseInt(item.price.replace("$", "")) * item.qty}</span>
                            </div>
                        ))}
                    </div>

                    <hr className="mb-4" />

                    <p className="flex justify-between font-semibold text-lg">
                        <span>Total:</span>
                        <span>${total}</span>
                    </p>

                    <button
                        onClick={handlePlaceOrder}
                        className="w-full bg-primary text-white py-2 rounded mt-6 hover:scale-105 transition"
                    >
                        Place Order
                    </button>
                </div>
            </div>

            {/* CONFIRM MODAL */}
            {showConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl text-center w-[90%] max-w-md animate-scaleIn">
                        <h2 className="text-xl font-semibold mb-4">Confirm Order?</h2>
                        <p className="mb-4">Total: ${total}</p>

                        <div className="flex justify-center gap-4">
                            <button
                                onClick={confirmOrder}
                                className="bg-green-500 text-white px-4 py-2 rounded"
                            >
                                Confirm
                            </button>

                            <button
                                onClick={() => setShowConfirm(false)}
                                className="bg-gray-400 text-white px-4 py-2 rounded"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* SUCCESS */}
            {orderPlaced && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl text-center w-[90%] max-w-md animate-scaleIn">
                        <h2 className="text-2xl font-bold text-green-500 mb-3">
                            🎉 Order Placed!
                        </h2>
                        <p className="mb-4">Your order has been successfully placed.</p>

                        <button
                            onClick={() => setOrderPlaced(false)}
                            className="bg-primary text-white px-4 py-2 rounded"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* ANIMATION */}
            <style>
                {`
                @keyframes scaleIn {
                    0% { transform: scale(0.8); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                }
                .animate-scaleIn {
                    animation: scaleIn 0.3s ease;
                }
                `}
            </style>
        </section>
    );
};

export default Checkout;