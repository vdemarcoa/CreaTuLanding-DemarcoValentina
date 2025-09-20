import React from 'react';

const NavBar = () => {
return (
    <nav>
        <div>
            <h2>Mi Tienda</h2>
        </div>
        <div>
            <a>#Inicio</a>,
            <a>#Productos</a>,
            <a>#Contacto</a>,
        </div>
            <CartWidget />
    </nav>
);
};

export default NavBar;

