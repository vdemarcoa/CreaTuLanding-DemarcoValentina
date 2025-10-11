import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ItemListContainer from "./containers/ItemListContainer";
import ItemDetailContainer from "./containers/ItemDetailContainer";
import Cart from "./components/Cart";

function App() {
    return (
        <Router>
            <Navbar />
        <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:categoryId" element={<ItemListContainer />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<Cart />} />
        </Routes>
        </Router>
);
}

import NotFound from "./components/NotFound";

<Routes>
    <Route path="/" element={<ItemListContainer />} />
    <Route path="/category/:categoryId" element={<ItemListContainer />} />
    <Route path="/item/:itemId" element={<ItemDetailContainer />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="*" element={<NotFound />} /> {/* ✅ Ruta 404 */}
</Routes>

export default App;