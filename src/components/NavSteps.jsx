import React from 'react'
import '../ScannerPage.css'
function NavSteps(props) {
  let isLast = ()=>{
    return props.idx!=6;
  }
  return (
    <>
      <div className='step'>
        <p className={props.idx>props.componentIdx?'stp-cnt':'on-step'}>{props.idx}</p>
        <p className='stp-title'>{props.title}</p>
      </div>
      {
        isLast()?<hr className='step-line'/>:""
      }
    </>
  )
}

export default NavSteps