import React from 'react';

const CartWidget = () => {
const handleClick = () => {
    alert('¡Carrito abierto! Aquí verás tus productos.');
};

return (
    <div className="cart-widget" onClick={handleClick}>
        <span className="cart-icon">🛒</span>
        <span className="cart-count">3</span>
    </div>
);
};

export default CartWidget;
