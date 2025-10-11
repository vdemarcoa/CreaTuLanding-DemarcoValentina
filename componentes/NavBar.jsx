import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
    const { cartItems } = useContext(CartContext);
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

return (
    <nav>
        <Link to="/">Inicio</Link>
        <Link to="/category/ropa">Ropa</Link>
        <Link to="/category/tecnologia">Tecnología</Link>
        <Link to="/cart">Carrito ({totalItems})</Link>
    </nav>
);
};

export default Navbar;