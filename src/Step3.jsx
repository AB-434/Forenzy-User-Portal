import React, { useEffect, useState } from 'react';
import ServiceCard from './components/ServiceCard';
import Title from './components/Title';
import { getServices, updateDomainServices } from './utils/api';
import { getCurrentUser } from './utils/auth';
import { LuShield } from "react-icons/lu";
import { SlEnergy } from "react-icons/sl";
import { FiLock, FiGlobe } from "react-icons/fi";
import { IoEyeOutline } from "react-icons/io5";
import { TbWaveSawTool } from "react-icons/tb";
import './css/Step3.css';

function Step3(props) {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = getCurrentUser();
    const plan = user?.subscriptionPlan || 'Free';

    useEffect(() => {
        loadServices();
    }, []);

    const loadServices = async () => {
        try {
            const response = await getServices();
            const servicesWithIcons = response.services.map(service => ({
                ...service,
                icon: getServiceIcon(service.icon || service.testing),
                features: service.features || [`${service.testing} capabilities`, 'Real-time monitoring', 'Detailed reporting']
            }));
            setServices(servicesWithIcons);
            props.setServiceCards(servicesWithIcons);
        } catch (error) {
            console.error('Failed to load services:', error);
        } finally {
            setLoading(false);
        }
    };

    const getServiceIcon = (iconName) => {
        // Map icon names to actual React icons
        const iconMap = {
            'Security Testing': <LuShield size={30} style={{ backgroundColor: '#1d1e25c8' }} />,
            'Penetration Testing': <SlEnergy size={30} style={{ backgroundColor: '#1d1e25c8' }} />,
            'Certificate Management': <FiLock size={30} style={{ backgroundColor: '#1d1e25c8' }} />,
            'Threat Intelligence': <IoEyeOutline size={30} style={{ backgroundColor: '#1d1e25c8' }} />,
            'Asset Discovery': <FiGlobe size={30} style={{ backgroundColor: '#1d1e25c8' }} />,
            'Performance': <TbWaveSawTool size={30} style={{ backgroundColor: '#1d1e25c8' }} />,
            'Brand Security': <FiGlobe size={30} style={{ backgroundColor: '#1d1e25c8' }} />
        };
        return iconMap[iconName] || <LuShield size={30} style={{ backgroundColor: '#1d1e25c8' }} />;
    };

    const locked = services.map(service => !service.hasAccess);

    const handleCardClick = async (index) => {
        if (locked[index]) return;
        
        const updatedCards = [...services];
        updatedCards[index] = {
            ...updatedCards[index],
            selected: !updatedCards[index].selected
        };
        setServices(updatedCards);
        props.setServiceCards(updatedCards);

        const newlySelectedServices = updatedCards.filter(card => card.selected);
        props.setSelectedServices(newlySelectedServices);

        // Update backend with configuration
        if (props.selectedDomain?.id) {
            try {
                const serviceIds = newlySelectedServices.map(s => s.id);
                const configuration = {};
                newlySelectedServices.forEach(service => {
                    configuration[service.id] = {
                        serviceName: service.service,
                        serviceType: service.testing,
                        features: service.features,
                        configuredAt: new Date().toISOString()
                    };
                });
                await updateDomainServices(props.selectedDomain.id, serviceIds, configuration);
            } catch (error) {
                console.error('Failed to update domain services:', error);
            }
        }
    };

    

    return (
        <div className='main'>
            <Title title="Choose Your Security Services" desc="Select the cybersecurity services that best fit your organization's needs" />
            <div className='service-cards'>
                {loading ? (
                    // Loading skeleton for services
                    Array.from({ length: 7 }).map((_, idx) => (
                        <div key={idx} className='service-card skeleton-card'>
                            <div className='skeleton-icon'></div>
                            <div className='skeleton-content'>
                                <div className='skeleton-text skeleton-title'></div>
                                <div className='skeleton-text skeleton-subtitle'></div>
                                <div className='skeleton-text skeleton-description'></div>
                                <div className='skeleton-features'>
                                    <div className='skeleton-text skeleton-feature'></div>
                                    <div className='skeleton-text skeleton-feature'></div>
                                    <div className='skeleton-text skeleton-feature'></div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    services.map((servicecard, idx) => (
                        <ServiceCard
                            key={idx}
                            icon={servicecard.icon}
                            selected={servicecard.selected}
                            testing={servicecard.testing}
                            service={servicecard.service}
                            desc={servicecard.desc}
                            features={servicecard.features}
                            locked={locked[idx]}
                            onClick={() => handleCardClick(idx)}
                        />
                    ))
                )}
            </div>
            <div className='action-btns'>
                <button onClick={props.decCompIndex}>Previous</button>
                <div className='service-info'>
                    <p className='service-count'>
                        {props.selectedServices.length} {props.selectedServices.length > 1 ? "services selected" : "service selected"}
                    </p>
                    <p className='services-name'>
                        {props.selectedServices.length === 0
                            ? "No service selected"
                            : props.selectedServices.map((srv, idx) => (
                                <span key={idx}>{srv.service}{idx < props.selectedServices.length - 1 ? ", " : ""}</span>
                            ))
                        }
                    </p>
                </div>
                <button onClick={props.incCompIndex}>Continue</button>
            </div>
        </div>
    );
}

export default Step3;
