import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
    const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

return (
    <div>
        <h2>Tu carrito</h2>
        {cartItems.length === 0 ? (
        <p>El carrito está vacío.</p>
        ) : (
        <ul>
        {cartItems.map((item) => (
            <li key={item.id}>
                {item.name} - ${item.price} x {item.quantity}
                <button onClick={() => removeFromCart(item.id)}>Eliminar</button>
            </li>
        ))}
        </ul>
    )}
    {cartItems.length > 0 && (
        <button onClick={clearCart}>Vaciar carrito</button>
    )}
    </div>
);
};

export default Cart;