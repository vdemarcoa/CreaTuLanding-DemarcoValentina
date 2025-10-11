import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {
    const existingItem = cartItems.find((i) => i.id === item.id);
    if (existingItem) {
    setCartItems((prev) =>
        prev.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
    );
    } else {
    setCartItems((prev) => [...prev, { ...item, quantity: 1 }]);
    }
    };

const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
};

const clearCart = () => {
    setCartItems([]);
};

return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
        {children}
    </CartContext.Provider>
);
};