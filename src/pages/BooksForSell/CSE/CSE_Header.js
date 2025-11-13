import React from 'react'

function CSE_Header(props) {
	return (
		<div className="course-header">
			<div onClick={() => props.handleShow(false)}>
				<h1>Computer Science & Engg Books</h1>
			</div>
			<div onClick={() => props.handleShow(true)} style={{ cursor: 'pointer' }}>
				Cart <span className="cart-badge">{props.count}</span>
			</div>
		</div>
	)
}

export default CSE_Header;