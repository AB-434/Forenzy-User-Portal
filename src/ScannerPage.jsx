import React, { useState, useEffect } from 'react';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import Step4 from './Step4';
import Step5 from './Step5';

function ScannerPage(props) {
  const [componentIdx, setComponentIdx] = useState(0);
  const [selectedDomain, setSelectedDomain] = useState(null);

  const [domainServicesMap, setDomainServicesMap] = useState({});
  const [selectedServices, setSelectedServices] = useState([]);

  const incCompIndex = () => setComponentIdx(componentIdx + 1);
  const decCompIndex = () => setComponentIdx(componentIdx - 1);


  useEffect(() => {
    if (!selectedDomain) return;
    const domainName = selectedDomain.domain;
    const savedServices = domainServicesMap[domainName] || [];

    const updatedCards = props.serviceCards.map(card => ({
      ...card,
      selected: savedServices.some(s => s.service === card.service)
    }));

    props.setServiceCards(updatedCards);
    setSelectedServices(savedServices);
  }, [selectedDomain]);

  
  const components = [
    <Step1 incCompIndex={incCompIndex} />,
    <Step2
      incCompIndex={incCompIndex}
      decCompIndex={decCompIndex}
      setSelectedDomain={setSelectedDomain}
      listOfDomains={props.listOfDomains}
      setListOfDomains={props.setListOfDomains}
    />,
    <Step3
      incCompIndex={incCompIndex}
      decCompIndex={decCompIndex}
      selectedDomain={selectedDomain}
      selectedServices={selectedServices}
      setSelectedServices={setSelectedServices}
      serviceCards={props.serviceCards}
      setServiceCards={props.setServiceCards}
      domainServicesMap={domainServicesMap}
      setDomainServicesMap={setDomainServicesMap}
    />,
    <Step4
      incCompIndex={incCompIndex}
      decCompIndex={decCompIndex}
      selectedDomain={selectedDomain}
      setSelectedDomain={setSelectedDomain}
      listOfDomains={props.listOfDomains}
      setListOfDomains={props.setListOfDomains}
    />,
    <Step5
      incCompIndex={incCompIndex}
      decCompIndex={decCompIndex}
      selectedDomain={selectedDomain}
      selectedServices={selectedServices}
    />
  ];

  return (
    <div className='scanner-page'>
      {components[componentIdx]}
    </div>
  );
}

export default ScannerPage;
