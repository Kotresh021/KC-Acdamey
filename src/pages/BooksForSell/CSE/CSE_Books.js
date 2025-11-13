import React, { useState } from "react";
import Navbar from "../../../components/Navbar";
import Header from "./CSE_Header";
import Products from "../Product";
import CartList from "../CartList";

export default function CSE_Books() {
    // Full Course app logic preserved
    const [product, setProduct] = useState([
        {
            url: "https://m.media-amazon.com/images/I/41rSo3xYDiL._SL160_.jpg",
            name: "Computer Organization ",
            category: "Computer Science & Engg.",
            seller: "Zvonko Vranesic Et Al",
            price: 289,
        },
        {
            url: "https://m.media-amazon.com/images/I/51auoM94UFL._SL160_.jpg",
            name: "Core Python Applications Programming ",
            category: "Computer Science & Engg",
            seller: "Wesley J. Chun",
            price: 728,
        },
        {
            url: "https://m.media-amazon.com/images/I/51EQLjYhCVL._SL160_.jpg",
            name: "Data Structure Using C & C++, 2nd Ed ",
            category: "Computer Science & Engg",
            seller: "Langsam, Augenstein & Tenenbaum",
            price: 370,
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
            <Header count={cart.length} handleShow={handleShow} />
            {showCart ? (
                <CartList cart={cart} onCartUpdate={setCart} />
            ) : (
                <Products product={product} addToCart={addToCart} />
            )}
        </div>
    );
}
