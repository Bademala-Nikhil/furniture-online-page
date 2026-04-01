import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {
        const exists = cartItems.find(i => i.id === item.id);

        if (exists) {
            setCartItems(cartItems.map(i =>
                i.id === item.id ? { ...i, qty: i.qty + 1 } : i
            ));
        } else {
            setCartItems([...cartItems, { ...item, qty: 1 }]);
        }
    };

    const removeFromCart = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const updateQty = (id, type) => {
        setCartItems(cartItems.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1)
                };
            }
            return item;
        }));
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQty,
            cartCount
        }}>
            {children}
        </CartContext.Provider>
    );
};