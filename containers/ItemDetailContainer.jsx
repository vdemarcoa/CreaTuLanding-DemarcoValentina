import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ItemDetail = ({ item }) => {
    const { addToCart } = useContext(CartContext);

    const handleAdd = () => {
        addToCart(item);
    };

return (
    <div>
        <h2>{item.name}</h2>
        <p>Precio: ${item.price}</p>
        <button onClick={handleAdd}>Agregar al carrito</button>
    </div>
);
};

export default ItemDetail;