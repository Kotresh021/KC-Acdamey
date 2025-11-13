import React, { useState } from "react";
import Navbar from "../../../components/Navbar";
import EC_Header from "./EC_Header";
import Products from "../Product";
import CartList from "../CartList";

export default function EC_Books() {
    // Full Course app logic preserved
    const [product, setProduct] = useState([
        {
            url: "https://m.media-amazon.com/images/I/51KwqxblD5L._SL160_.jpg",
            name: "A Course in Electrical Engineering Materials ",
            category: "ELECTRONICS AND COMMUNICATION",
            seller: "Seth S.P.",
            price: 174,
        },
        {
            url: "https://m.media-amazon.com/images/I/51Tna9mPAWL._SL160_.jpg",
            name: "A TECTBOOK OF ELECTRICAL TECHNOLOGY VOL-IV (Pt. 4) ",
            category: "ELECTRONICS AND COMMUNICATION",
            seller: "S. Chand",
            price: 690,
        },
        {
            url: "https://m.media-amazon.com/images/I/81I5M1g2OtL.jpg",
            name: "Analog and digital communication ",
            category: "ELECTRONICS AND COMMUNICATION",
            seller: "S.K. Kataria & Sons",
            price: 640,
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
            <EC_Header count={cart.length} handleShow={handleShow} />
            {showCart ? (
                <CartList cart={cart} onCartUpdate={setCart} />
            ) : (
                <Products product={product} addToCart={addToCart} />
            )}
        </div>
    );
}
