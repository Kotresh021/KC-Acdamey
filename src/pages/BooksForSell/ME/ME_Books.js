import React, { useState } from "react";
import Navbar from "../../../components/Navbar";
import ME_Header from "./ME_Header";
import Products from "../Product";
import CartList from "../CartList";
export default function ME_Books() {
    // Full Course app logic preserved
    const [product, setProduct] = useState([
        {
            url: "https://m.media-amazon.com/images/I/81iGG9tkTbL.jpg",
            name: "A Textbook of Fluid Mechanics and Hydraulic Machines",
            category: "MECHANICAL ",
            seller: "Bansal R.K.",
            price: 500,
        },
        {
            url: "https://m.media-amazon.com/images/I/61siQY8lvYL.jpg",
            name: "A Textbook of Machine Design ",
            category: "MECHANICAL ",
            seller: "R S Khurmi",
            price: 899,
        },
        {
            url: "https://m.media-amazon.com/images/I/91T-OCWsf+L.jpg",
            name: "A Textbook of Material Science & Engineering",
            category: "MECHANICAL ",
            seller: "R.K.Rajput",
            price: 1986,
        }
    ]);

    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);

    const addToCart = (data) => {
        setCart([...cart, { ...data, quantity: 1 }]);
    };

    const handleShow = (value) => {
        setShowCart(value);
    };

    return (
        <div>
            {/* Your app’s navbar */}
            <Navbar />
            {/* Original shopping cart app header */}
            <ME_Header count={cart.length} handleShow={handleShow} />
            {showCart ? (
                <CartList cart={cart} onCartUpdate={setCart} />
            ) : (
                <Products product={product} addToCart={addToCart} />
            )}
        </div>
    );
}
