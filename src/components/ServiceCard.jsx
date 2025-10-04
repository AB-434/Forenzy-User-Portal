import React from 'react'
import { MdOutlineDone } from "react-icons/md";
import { FiLock } from "react-icons/fi";
import './ServiceCard.css'

function ServiceCard({ icon, selected, testing, service, desc, features,onClick,locked}) {
  return (
    <div className={locked?'locked':selected?'selected-service-card' : 'service-card' } onClick={onClick} style={{ cursor: 'pointer' }}>
        <div className='service-card-main-header'>
            <div className='service-card-header'>
                <div className='service-card-icon'>{icon}</div>
                <div className='service-card-title'>
                    <p className='service-card-testing'>{testing}</p>
                    <h1 className='service-card-service'>{service}</h1>
                </div>
            </div>
            {locked?<FiLock size={20} />:selected?<MdOutlineDone className='tick-selected-service-card' size={25} style={{backgroundColor:'00aaff', borderRadius:'50%', padding:'2px'}}/>:""}
        </div>
        <div className='service-card-desc'>
            <p>{desc}</p>
        </div>
        <div className='service-card-features'>
            <ul>
                {features.map((feature,idx)=>(
                    <li key={idx} className='service-card-feature-item'>{feature}</li>
                ))}
            </ul>
        </div>
    </div>
  )
}

export default ServiceCard