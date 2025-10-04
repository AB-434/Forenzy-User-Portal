import React from 'react'
import './Title.css';
function Title({title,desc}) {
  return (
    <div className='title'>
        <h1 className='heading'>{title}</h1>
        <p className='description'>{desc}</p>
    </div>
  )
}

export default Title