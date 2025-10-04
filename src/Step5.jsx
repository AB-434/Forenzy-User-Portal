import React, { useState, useEffect } from 'react'
import Title from './components/Title'
import { FiGlobe } from "react-icons/fi";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { initiateScan, getServiceStatus } from './utils/api';
import './css/Step5.css'

function Step5(props) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [serviceStatus, setServiceStatus] = useState({ available: true, message: '' });
  const [scanLoading, setScanLoading] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  
  useEffect(() => {
    checkServiceStatus();
  }, []);
  
  const checkServiceStatus = async () => {
    try {
      const status = await getServiceStatus();
      setServiceStatus(status);
    } catch (error) {
      console.error('Failed to check service status:', error);
      setServiceStatus({ 
        available: false, 
        message: 'Unable to verify service availability' 
      });
    }
  };
  
  const handleCompleteSetup = async () => {
    if (!serviceStatus.available) {
      return;
    }
    
    setScanLoading(true);
    try {
      const serviceIds = props.selectedServices.map(s => s.id);
      const result = await initiateScan(props.selectedDomain.id, serviceIds);
      setScanResult(result);
    } catch (error) {
      console.error('Failed to initiate scan:', error);
      setScanResult({ 
        error: true, 
        message: error.message || 'Failed to start security scan' 
      });
    } finally {
      setScanLoading(false);
    }
  };
  
  const selectItem = (idx) => {
    setSelectedIdx(idx);
  };
  
  const IconElement = props.selectedServices[selectedIdx]?.icon;
  
  const StyledIcon = React.cloneElement(IconElement, {
    className: "custom-icon",
    color: "#0297e2",
    size: 40,
    style: {
      backgroundColor: "#0a3c59",
      padding: "8px",
      borderRadius: "8px"
    }
  });

  return (
    <div className='step5'>
      <Title title={"Service Configuration"} desc={`Configure detailed settings for your selected security services`} />
      <div className='card-container'>
        <aside className='side-bar'>
          <h1>Services</h1>
            {
              props.selectedServices.map((service,idx)=>{
                const ListIcon = React.cloneElement(service.icon, {
                  className: "custom-icon",
                  color:"#0297e2",
                  size: 35,
                  style: {
                    backgroundColor: "#0a3c59",
                    padding: "10px",
                    borderRadius: "8px"
                  }
                });
                return(
                <div className={`service-list ${idx===selectedIdx?'selected-list-item':''}`} key={idx} onClick={()=>(selectItem(idx))}>
                  {ListIcon}
                  <div className='service-list-item'>
                    <h1>{service.service.length>13?service.service.substring(0,12)+"...":service.service}</h1>
                    <div className='service-list-item-footer'>
                      <IoMdCheckmarkCircleOutline   size={20} color="green" />
                      <p>Ready</p>
                    </div>
                  </div>
                </div>
              )})
            }
        </aside>
        <main className='service-details-card'>
          <div className='service-details-card-header'>
            {StyledIcon}
            <div>
                <h1>{props.selectedServices[selectedIdx].service}</h1>
                <p>Basic configuration completed</p>
            </div>
          </div>
          <div className='service-details-card-footer'>
              <p>This service will use default settings. You can modify these later in the dashboard.</p>
              <hr />
            </div>
        </main>
      </div>
      <div className="btn-action">
        <button onClick={props.decCompIndex}>Previous</button>
        
        {scanResult ? (
          <div className="scan-result">
            {scanResult.error ? (
              <div className="error-message">
                <AiOutlineExclamationCircle size={20} color="#e74c3c" />
                <span>{scanResult.message}</span>
              </div>
            ) : (
              <div className="success-message">
                <IoMdCheckmarkCircleOutline size={20} color="#2ecc71" />
                <span>Security scan initiated successfully!</span>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={handleCompleteSetup}
            disabled={!serviceStatus.available || scanLoading}
            className={`complete-setup-btn ${!serviceStatus.available ? 'disabled' : ''}`}
          >
            {scanLoading ? (
              'Initiating Scan...'
            ) : !serviceStatus.available ? (
              'Service Unavailable'
            ) : (
              'Complete Setup'
            )}
          </button>
        )}
        
        {!serviceStatus.available && (
          <div className="service-unavailable">
            <AiOutlineExclamationCircle size={16} color="#f39c12" />
            <span>{serviceStatus.message}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default Step5

