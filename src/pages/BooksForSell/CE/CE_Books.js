import React, { useState } from "react";
import CE_Header from "./CE_Header";

import Navbar from "../../../components/Navbar";
import Products from "../Product";
import CartList from "../CartList";

export default function CE_Books() {
    // Full Course app logic preserved
    const [product, setProduct] = useState([
        {
            url: "https://retailmaharaj.com/cdn/shop/files/142_ATextBookofAdvancedSurveying-350x350_350x.jpg?v=1756391619",
            name: "Advanced Surveying",
            category: "CIVIL",
            seller: "R. Agor",
            price: 339,
        },
        {
            url: "https://www.madrasshoppe.com/22873-large_default/concrete-technology-theory-and-practice-ml-gambhir.jpg",
            name: "Concrete Technology: Theory and Practice",
            category: "CIVIL",
            seller: "M.L. Gambhir",
            price: 870,
        },
        {
            url: "https://m.media-amazon.com/images/I/61v-EPlc1-L.jpg",
            name: "Ground Improvement Techniques",
            category: "CIVIL",
            seller: "Raj Purushothama & Dr. P. Purushothama Raj",
            price: 299,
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
            <CE_Header count={cart.length} handleShow={handleShow} />
            {showCart ? (
                <CartList cart={cart} onCartUpdate={setCart} />
            ) : (
                <Products product={product} addToCart={addToCart} />
            )}
        </div>
    );
}
