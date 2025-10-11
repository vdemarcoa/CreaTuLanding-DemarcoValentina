import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ItemList from "../components/ItemList";

const ItemListContainer = () => {
    const { categoryId } = useParams();
    const [items, setItems] = useState([]);

useEffect(() => {
    const getProducts = new Promise((resolve) => {
        setTimeout(() => {
            resolve(categoryId ? products.filter(p => p.category === categoryId) : products);
        }, 1000);
    });

    getProducts.then((res) => setItems(res));
    }, [categoryId]);

    return <ItemList items={items} />;
};

export default ItemListContainer;
