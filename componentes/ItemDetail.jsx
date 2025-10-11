import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import ItemCount from "./ItemCount";

const ItemDetail = ({ item }) => {
    const { addToCart } = useContext(CartContext);

const handleAdd = (quantity) => {
    addToCart({ ...item, quantity });
};

return (
    <div>
        <h2>{item.name}</h2>
        <p>Precio: ${item.price}</p>
        <ItemCount stock={10} initial={1} onAdd={handleAdd} />
    </div>
);
};

export default ItemDetail;
