import React from 'react'


function Card(props) {

    return (
        <div className='card'style={{ backgroundColor:'#080e18b6'}}>
            <div className='icon' style={{backgroundColor:props.bgColor}}>{props.icon}</div>
            <h1>{props.title}</h1>
            <p>{props.desc}</p>
        </div>
    )
}

export default Card