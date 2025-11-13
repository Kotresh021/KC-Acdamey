import React from 'react'

function Products({ product, addToCart }) {
	return (
		<div className="products-grid">
			{product.map((productitem, productIndex) => {
				return (
					<div key={productIndex} className="product-card">
						<img src={productitem.url} alt={productitem.name} />
						<h3>{productitem.name}</h3>
						<p>{productitem.category}</p>
						<p>Authors: {productitem.seller}</p>
						<p className="price">Rs. {productitem.price}</p>
						<button
							onClick={() => addToCart(productitem)}
							className="btn"
						>
							Add to Cart
						</button>
					</div>
				)
			})}
		</div>
	)
}

export default Products;