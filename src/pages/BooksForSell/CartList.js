import React, { useState, useEffect } from 'react';

function CartList({ cart, onCartUpdate }) {
    const [CART, setCART] = useState([]);

    useEffect(() => {
        setCART(cart);
    }, [cart]);

    const handleBuyNow = () => {
        if (CART.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const totalAmount = CART.map(item => item.price * item.quantity).reduce((total, value) => total + value, 0);
        alert(`Order placed successfully!\nTotal Amount: Rs. ${totalAmount}\nThank you for your purchase!`);

        // Clear cart after purchase
        setCART([]);
        if (onCartUpdate) {
            onCartUpdate([]);
        }
    };

    const removeFromCart = (cartindex) => {
        const _CART = CART.filter((item, index) => index !== cartindex);
        setCART(_CART);
        if (onCartUpdate) {
            onCartUpdate(_CART);
        }
    };

    const updateQuantity = (cartindex, newQuantity) => {
        if (newQuantity < 0) return;

        const _CART = CART.map((item, index) => {
            if (cartindex === index) {
                return { ...item, quantity: newQuantity };
            }
            return item;
        }).filter(item => item.quantity > 0); // Remove items with quantity 0

        setCART(_CART);
        if (onCartUpdate) {
            onCartUpdate(_CART);
        }
    };

    return (
        <div className="container">
            <h2 className="text-center">Your Cart</h2>
            {CART.length === 0 ? (
                <div className="text-center">
                    <p>Your cart is empty</p>
                    <p className="text-gray-500">Add some books to get started!</p>
                </div>
            ) : (
                <>
                    {CART.map((cartitem, cartindex) => {
                        return (
                            <div key={cartindex} className="cart-item">
                                <img src={cartitem.url} alt={cartitem.name} width="80" height="80" />
                                <div style={{ flex: 1 }}>
                                    <h4>{cartitem.name}</h4>
                                    <p className="text-gray-600">{cartitem.category}</p>
                                    <p className="text-gray-600">By: {cartitem.seller}</p>
                                    <p className="price">Rs. {cartitem.price} each</p>
                                </div>
                                <div className="quantity-controls">
                                    <button
                                        onClick={() => updateQuantity(cartindex, cartitem.quantity - 1)}
                                        className="quantity-btn"
                                    >-</button>
                                    <span className="quantity-display">{cartitem.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(cartindex, cartitem.quantity + 1)}
                                        className="quantity-btn"
                                    >+</button>
                                </div>
                                <div className="item-total">
                                    <strong>Rs. {cartitem.price * cartitem.quantity}</strong>
                                </div>
                                <button
                                    onClick={() => removeFromCart(cartindex)}
                                    className="btn btn-danger btn-sm remove-btn"
                                >
                                    Remove
                                </button>
                            </div>
                        )
                    })}

                    <div className="cart-summary">
                        <div className="total-section">
                            <h3>Total: Rs. {CART.map(item => item.price * item.quantity).reduce((total, value) => total + value, 0)}</h3>
                        </div>
                        <div className="action-buttons">
                            <button
                                onClick={() => {
                                    setCART([]);
                                    if (onCartUpdate) onCartUpdate([]);
                                }}
                                className="btn btn-secondary"
                            >
                                Clear Cart
                            </button>
                            <button
                                onClick={handleBuyNow}
                                className="btn btn-success buy-btn"
                            >
                                🛒 Buy Now
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default CartList;