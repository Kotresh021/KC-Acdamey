import React from 'react'

function ME_Header(props) {
	return (
		<div className="course-header">
			<div onClick={() => props.handleShow(false)}>
				<h1>MECHANICAL Books</h1>
			</div>
			<div onClick={() => props.handleShow(true)} style={{ cursor: 'pointer' }}>
				Cart <span className="cart-badge">{props.count}</span>
			</div>
		</div>
	)
}

export default ME_Header;