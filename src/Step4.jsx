import React, { useState, useEffect } from "react";
import { LuShield } from "react-icons/lu";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { FaFileAlt } from "react-icons/fa";
import { MdOutlineFileUpload } from "react-icons/md";
import { IoCode } from "react-icons/io5";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

import Title from "./components/Title";
import TXTRecordBox from "./components/TabComonents/TXTRecords";
import HTMLVerification from "./components/TabComonents/HTMLVerification";
import MetaTagBox from "./components/TabComonents/MetaTag";
import { getVerificationDetails, verifyDomain } from './utils/api';
import "./css/Step4.css";

function Step4(props) {
    const [active, setActive] = useState(0);
    const [verificationData, setVerificationData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (props.selectedDomain?.id) {
            loadVerificationDetails();
        }
    }, [props.selectedDomain]);

    const loadVerificationDetails = async () => {
        try {
            const response = await getVerificationDetails(props.selectedDomain.id);
            setVerificationData(response.verification);
        } catch (error) {
            console.error('Failed to load verification details:', error);
        }
    };

    const tabs = [
        { name: "TXT Record", icon: <FaFileAlt size={15} />, component: <TXTRecordBox data={verificationData?.txt} /> },
        { name: "HTML File", icon: <MdOutlineFileUpload size={20} />, component: <HTMLVerification domain={props.selectedDomain?.domain} data={verificationData?.html} /> },
        { name: "Meta Tag", icon: <IoCode size={20} />, component: <MetaTagBox data={verificationData?.meta} /> }
    ];

    const handleVerifyDomain = async () => {
        setLoading(true);
        try {
            const methods = ['TXT', 'HTML', 'META'];
            await verifyDomain(props.selectedDomain.id, methods[active]);
            
            const updatedDomain = { ...props.selectedDomain, verified: true };
            props.setSelectedDomain(updatedDomain);

            const updatedList = props.listOfDomains.map(d =>
                d.id === updatedDomain.id ? updatedDomain : d
            );
            props.setListOfDomains(updatedList);
        } catch (error) {
            console.error('Domain verification failed:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="step4">
            <div className="body2">
                <Title title="Domain Authorization" desc="Verify ownership of your domain to enable security services" />

                <div className="card-domain">
                    <LuShield className="icon-shield" size={40} color="#00aaff" style={{ backgroundColor: "#0c3047" }} />
                    <div className="card-info">
                        <h1>Domain to Verify</h1>
                        <p>Current site: {props.selectedDomain.domain}</p>
                    </div>
                </div>

                <div className="tab-group">
                    {tabs.map((tab, idx) => (
                        <div key={idx} onClick={() => setActive(idx)} className={`tab ${active === idx ? 'active-tab' : ''}`}>
                            {tab.icon} {tab.name}
                        </div>
                    ))}
                </div>

                <div className="tab-body">{tabs[active].component}</div>

                <div className="card-verify">
                    {props.selectedDomain.verified ? (
                        <div className="card-domain-left-content-verified">
                            <IoMdCheckmarkCircleOutline className="icon-shield" size={50} color="green" />
                            <div className="card-info">
                                <h1>Domain Verified</h1>
                                <p>Your domain ownership has been confirmed</p>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="card-domain-left-content">
                                <AiOutlineExclamationCircle className="icon-shield" size={50} color="#edbd31" />
                                <div className="card-info">
                                    <h1>Verification Pending</h1>
                                    <p>Complete the verification method above, then click verify</p>
                                </div>
                            </div>
                            <div className="card-domain-right-content">
                                <button className="btn-verify" onClick={handleVerifyDomain} disabled={loading}>
                                    {loading ? 'Verifying...' : 'Verify'}
                                </button>
                            </div>
                        </>
                    )}
                </div>

                <div className="btn-actions">
                    <button onClick={props.decCompIndex}>Previous</button>
                    <button
                        className={props.selectedDomain?.verified ? 'btn-enable' : 'btn-disable'}
                        disabled={!props.selectedDomain?.verified}
                        onClick={() => {
                            if (props.selectedDomain?.verified) {
                                props.incCompIndex();
                            }
                        }}
                    >
                        Complete Setup
                    </button>


                </div>
            </div>
        </div>
    );
}

export default Step4;
