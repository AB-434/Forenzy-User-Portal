import React, { useState, useEffect } from 'react'
import { FiGlobe } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import './css/Reports.css'
import Title from './components/Title';
import { getReports, deleteReport, getDomainReport } from './utils/api';

const Reports = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedReport, setSelectedReport] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [vulnerabilities, setVulnerabilities] = useState([]);
    const [pagination, setPagination] = useState(null);

    useEffect(() => {
        loadReports();
        
        // Cleanup on unmount
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    const loadReports = async () => {
        try {
            setError(null);
            const response = await getReports();
            setReports(response.reports || []);
        } catch (error) {
            console.error('Failed to load reports:', error);
            setError('Failed to load reports. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (reportObj, idx) => {
        if (!confirm(`Are you sure you want to delete reports for ${reportObj.domain}?`)) {
            return;
        }
        
        try {
            await deleteReport(reportObj.id);
            setReports(reports.filter((_, i) => i !== idx));
        } catch (error) {
            console.error('Failed to delete report:', error);
            alert('Failed to delete report. Please try again.');
        }
    };
    
    const handleView = async (report) => {
        try {
            setCurrentPage(1);
            const response = await getDomainReport(report.id, 1, 4);
            setSelectedReport({ ...report, details: response });
            setVulnerabilities(response.results);
            setPagination(response.pagination);
            setShowModal(true);
        } catch (error) {
            console.error('Failed to get detailed report:', error);
            setSelectedReport({ ...report, error: 'Failed to load report details' });
            setShowModal(true);
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedReport(null);
        setVulnerabilities([]);
        setPagination(null);
        setCurrentPage(1);
        document.body.style.overflow = 'unset'; // Restore scrolling
    };

    // Handle scroll prevention when modal opens/closes
    useEffect(() => {
        if (showModal) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showModal]);

    const loadPage = async (page) => {
        if (!selectedReport) return;
        
        try {
            const response = await getDomainReport(selectedReport.id, page, 4);
            setVulnerabilities(response.results);
            setPagination(response.pagination);
            setCurrentPage(page);
        } catch (error) {
            console.error('Failed to load page:', error);
        }
    };

    const getPageNumbers = () => {
        if (!pagination) return [];
        
        const { totalPages } = pagination;
        const current = currentPage;
        const pages = [];
        
        if (totalPages <= 7) {
            // Show all pages if 7 or fewer
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Show optimized pagination for many pages
            if (current <= 4) {
                // Show: 1 2 3 4 5 ... last
                for (let i = 1; i <= 5; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (current >= totalPages - 3) {
                // Show: 1 ... last-4 last-3 last-2 last-1 last
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
            } else {
                // Show: 1 ... current-1 current current+1 ... last
                pages.push(1);
                pages.push('...');
                for (let i = current - 1; i <= current + 1; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            }
        }
        
        return pages;
    };
    if (loading) {
        return (
            <div className='reports'>
                <Title title={"Security Reports"}/>
                <div className='report-list'>
                    <p style={{color: 'white', textAlign: 'center', padding: '20px'}}>Loading reports...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className='reports'>
                <Title title={"Security Reports"}/>
                <div className='report-list'>
                    <div className='no-card-list'>
                        <FiGlobe className='icon-globe' size={60} />
                        <h1>Error Loading Reports</h1>
                        <p>{error}</p>
                        <button onClick={loadReports} style={{marginTop: '10px', padding: '8px 16px', background: '#13a3ff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}>
                            Retry
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className='reports'>
            <Title title={"Security Reports"} desc="View security scan results and vulnerability reports for your domains"/>
            <div className="demo-notice">
                <p>⚠️ Demo Mode: Security scanning services are currently unavailable. Sample data shown for demonstration.</p>
            </div>
            <div className='report-list'>
                {
                reports.length === 0 ?
                    <div className='no-card-list'>
                        <FiGlobe className='icon-globe' size={60} />
                        <h1>No Reports Found</h1>
                        <p>Complete domain setup and run security scans to generate reports</p>
                        <button 
                            onClick={loadReports} 
                            className="refresh-btn"
                            style={{
                                marginTop: '15px',
                                padding: '8px 16px',
                                background: 'linear-gradient(90deg, #13a3ff, #bb6bff)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            Refresh
                        </button>
                    </div>
                    :
                    reports.map((report, idx) => {
                        return (
                            <div className='card-list' key={idx}>
                                <div className='card-list-left-item'>
                                    <div><FiGlobe className='icon-globe-list' color='#c462f5' style={{ backgroundColor: '#352247' }} size={50} /></div>
                                    <div className='domain-info'>
                                        <h1>{report.domain}</h1>
                                        <p>{report.status}</p>
                                        {report.scanCount > 0 && (
                                            <p style={{fontSize: '0.8rem', color: '#6a7686'}}>
                                                {report.scanCount} scans • {report.vulnerabilities} vulnerabilities
                                                {report.isDemo && <span style={{color: '#f39c12'}}> (Demo)</span>}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className='card-list-right-item'>
                                    <button 
                                        className="btn-configure" 
                                        onClick={() => handleView(report)}
                                        disabled={report.scanCount === 0 && !report.isDemo}
                                    >
                                        {report.scanCount > 0 || report.isDemo ? 'View' : 'No Data'}
                                    </button>
                                    <RxCross2 onClick={() => handleDelete(report, idx)} size={30} color="#ff0909ff" style={{cursor: 'pointer'}} />
                                </div>
                            </div>
                        )
                    })
            }
            </div>
            
            {/* Report Details Modal */}
            {showModal && selectedReport && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Security Report - {selectedReport.domain}</h2>
                            <button className="close-btn" onClick={closeModal}>×</button>
                        </div>
                        <div className="modal-body">
                            {selectedReport.error ? (
                                <p className="error-text">{selectedReport.error}</p>
                            ) : selectedReport.details ? (
                                <>
                                    <div className="demo-banner">
                                        <p>🔍 This is demonstration data showing how security reports will appear once the scanning API is integrated.</p>
                                    </div>
                                    <div className="report-summary">
                                        <h3>Scan Summary</h3>
                                        <p>Domain: {selectedReport.details.domain}</p>
                                        <p>Findings: {selectedReport.details.results.length}</p>
                                        <p>Last Scan: {new Date().toLocaleDateString()}</p>
                                    </div>
                                    <div className="vulnerabilities">
                                        <h3>Security Findings ({pagination?.total || 0} total)</h3>
                                        {vulnerabilities.map((result, idx) => (
                                            <div key={idx} className="vulnerability-item">
                                                <div className={`severity ${result.severity}`}>
                                                    {result.severity.toUpperCase()}
                                                    {result.cvss_score && (
                                                        <div className="cvss-score">{result.cvss_score}</div>
                                                    )}
                                                </div>
                                                <div className="vuln-details">
                                                    <h4>{result.title || result.vulnerability_type}</h4>
                                                    <p>{result.description}</p>
                                                    <p><strong>Affected:</strong> {result.affected_url}</p>
                                                    <p><strong>Recommendation:</strong> {result.recommendation}</p>
                                                    {result.cve_id && <p><strong>CVE:</strong> {result.cve_id}</p>}
                                                </div>
                                            </div>
                                        ))}
                                        
                                        {/* Pagination */}
                                        {pagination && pagination.totalPages > 1 && (
                                            <div className="pagination">
                                                <button 
                                                    onClick={() => loadPage(currentPage - 1)}
                                                    disabled={currentPage === 1}
                                                    className="page-btn prev-btn"
                                                >
                                                    ← Prev
                                                </button>
                                                
                                                <div className="page-indicators">
                                                    {getPageNumbers().map((page, index) => (
                                                        page === '...' ? (
                                                            <span key={`ellipsis-${index}`} className="page-ellipsis">
                                                                ...
                                                            </span>
                                                        ) : (
                                                            <button
                                                                key={page}
                                                                onClick={() => loadPage(page)}
                                                                className={`page-number ${currentPage === page ? 'active' : ''}`}
                                                            >
                                                                {page}
                                                            </button>
                                                        )
                                                    ))}
                                                </div>
                                                
                                                <button 
                                                    onClick={() => loadPage(currentPage + 1)}
                                                    disabled={currentPage === pagination.totalPages}
                                                    className="page-btn next-btn"
                                                >
                                                    Next →
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    {selectedReport.details.note && (
                                        <div className="api-note">
                                            <p>{selectedReport.details.note}</p>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p>Loading report details...</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Reports