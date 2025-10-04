import React, { useState, useEffect } from "react";
import { GoPlus } from "react-icons/go";
import Title from "./components/Title";
import { FiGlobe } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { getDomains, addDomain, deleteDomain } from './utils/api';
import "./css/Step2.css";

function Step2(props) {
    const [domain, setDomain] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [domainsLoading, setDomainsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const domainsPerPage = 4;

    useEffect(() => {
        loadDomains();
    }, []);

    const loadDomains = async () => {
        setDomainsLoading(true);
        try {
            const response = await getDomains();
            const domains = response.domains.map(d => ({
                id: d.id,
                domain: d.domain,
                verified: d.verified,
                verificationMethod: d.verificationMethod,
                verificationStatus: d.verificationStatus,
                serviceCount: d.serviceCount || 0,
                services: d.services || [],
                createdAt: d.createdAt
            }));
            props.setListOfDomains(domains);
        } catch (error) {
            console.error('Failed to load domains:', error);
        } finally {
            setDomainsLoading(false);
        }
    };

    const handleOnChange = (e) => setDomain(e.target.value);

    const handleOnSubmit = async (e) => {
        e.preventDefault();
        if (!domain.trim()) {
            setError("Domain is required");
            return;
        }
        if (props.listOfDomains.some(d => d.domain === domain)) {
            setError("Domain already exists");
            return;
        }

        setLoading(true);
        try {
            const response = await addDomain(domain);
            props.setListOfDomains([
                ...props.listOfDomains,
                { id: response.domain.id, domain, verified: false },
            ]);
            setDomain("");
            setError("");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (domainObj, idx) => {
        try {
            if (domainObj.id) {
                await deleteDomain(domainObj.id);
            }
            props.setListOfDomains(props.listOfDomains.filter((_, i) => i !== idx));
        } catch (error) {
            console.error('Failed to delete domain:', error);
        }
    };

    const getCurrentPageDomains = () => {
        const startIndex = (currentPage - 1) * domainsPerPage;
        const endIndex = startIndex + domainsPerPage;
        return props.listOfDomains.slice(startIndex, endIndex);
    };

    const getOriginalIndex = (domObj) => {
        return props.listOfDomains.findIndex(d => d.id === domObj.id);
    };

    const nextStep = (domObj) => {
        props.setSelectedDomain(domObj);
        props.incCompIndex();
    };

    return (
        <div className="step2">
            <div className="body2">
                <Title title="Manage Your Sites" desc="Add and configure multiple websites for cybersecurity monitoring" />

                <div className="card-form">
                    <div className="add-site">
                        <GoPlus className="icon-plus" size={40} />
                        <h2>Add New Site</h2>
                    </div>

                    <div className="input-field">
                        <label htmlFor="domain">Domain</label>
                        <form onSubmit={handleOnSubmit}>
                            <div className="ip-box">
                                <input
                                    type="text"
                                    name="domain"
                                    placeholder="example.com"
                                    value={domain}
                                    onChange={handleOnChange}
                                    className={error ? "error-input" : "correct-input"}
                                />
                                <button className="add-site-btn" type="submit" disabled={loading}>
                                    {loading ? 'Adding...' : 'Add Site'}
                                </button>
                            </div>
                        </form>
                        {error && <p className="error-text">{error}</p>}
                    </div>
                </div>

                {domainsLoading ? (
                    // Loading skeleton
                    Array.from({ length: 3 }).map((_, idx) => (
                        <div className="card-list skeleton" key={idx}>
                            <div className="card-list-left-item">
                                <div className="skeleton-icon"></div>
                                <div className="domain-info">
                                    <div className="skeleton-text skeleton-title"></div>
                                    <div className="skeleton-text skeleton-status"></div>
                                </div>
                            </div>
                            <div className="card-list-right-item">
                                <div className="skeleton-button"></div>
                                <div className="skeleton-cross"></div>
                            </div>
                        </div>
                    ))
                ) : props.listOfDomains.length === 0 ? (
                    <div className="no-card-list">
                        <FiGlobe className="icon-globe" size={60} />
                        <h1>No Sites Added</h1>
                        <p>Add your first domain to get started with cybersecurity monitoring</p>
                    </div>
                ) : (
                    <>
                        {getCurrentPageDomains().map((dom, idx) => (
                            <div className="card-list" key={dom.id}>
                                <div className="card-list-left-item">
                                    <FiGlobe className="icon-globe-list" color="#c462f5" style={{ backgroundColor: "#352247" }} size={50} />
                                    <div className="domain-info">
                                        <h1>{dom.domain}</h1>
                                        <div className="domain-status">{dom.verified ?<IoMdCheckmarkCircleOutline color="#2d5fb0" size={25}/>:<AiOutlineExclamationCircle color="#edbd31" size={25}/>}<p>{dom.verified ? "Domain Verified" : "Pending Setup"}</p></div>
                                        {dom.serviceCount > 0 && (
                                            <p style={{fontSize: '0.8rem', color: '#6a7686', marginTop: '5px'}}>
                                                {dom.serviceCount} service{dom.serviceCount > 1 ? 's' : ''} configured
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="card-list-right-item">
                                    <button className="btn-configure" onClick={() => nextStep(dom)}><IoMdSettings size={20}/>{dom.verified?"Edit":"Configure"}</button>
                                    <RxCross2 onClick={() => handleDelete(dom, getOriginalIndex(dom))} size={30} color="#ff0909ff" />
                                </div>
                            </div>
                        ))}
                        
                        {/* Pagination */}
                        {props.listOfDomains.length > domainsPerPage && (
                            <div className="pagination">
                                <button 
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="pagination-btn"
                                >
                                    Previous
                                </button>
                                
                                <span className="pagination-info">
                                    Page {currentPage} of {Math.ceil(props.listOfDomains.length / domainsPerPage)}
                                </span>
                                
                                <button 
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(props.listOfDomains.length / domainsPerPage)))}
                                    disabled={currentPage === Math.ceil(props.listOfDomains.length / domainsPerPage)}
                                    className="pagination-btn"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}

                <div className="btn-action">
                    <button onClick={props.decCompIndex}>Previous</button>
                </div>
            </div>
        </div>
    );
}

export default Step2;
