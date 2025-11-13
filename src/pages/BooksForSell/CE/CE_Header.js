import React from 'react'

function CE_Header(props) {
	return (
		<div className="course-header">
			<div onClick={() => props.handleShow(false)}>
				<h1>Civil Books</h1>
			</div>
			<div onClick={() => props.handleShow(true)} style={{ cursor: 'pointer' }}>
				Cart <span className="cart-badge">{props.count}</span>
			</div>
		</div>
	)
}

export default CE_Header;